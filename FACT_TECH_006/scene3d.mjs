import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function createBokehTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,255,1.0)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.65)');
  g.addColorStop(0.75, 'rgba(255,255,255,0.14)');
  g.addColorStop(1, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function create3DStage(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true
  });
  renderer.setSize(1080, 1920, false);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const scene = new THREE.Scene();

  // Studio environment reflections via RoomEnvironment + PMREMGenerator
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const roomEnv = new RoomEnvironment();
  const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.85;
  roomEnv.dispose();
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(42, 1080 / 1920, 0.1, 100);
  camera.position.set(0, 0, 7.5);

  // Studio 3-point lighting with FACT violet + orange rims
  const amb = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(amb);

  const keyLight = new THREE.DirectionalLight(0xfff5ec, 2.2);
  keyLight.position.set(3.5, 5.5, 6);
  scene.add(keyLight);

  const rimPurple = new THREE.PointLight(0xa579e3, 18, 22);
  rimPurple.position.set(-4.2, 2.5, 3.5);
  scene.add(rimPurple);

  const rimOrange = new THREE.PointLight(0xff7740, 16, 22);
  rimOrange.position.set(4.0, -2.5, 3.8);
  scene.add(rimOrange);

  // Shared PBR Materials tuned for RoomEnvironment studio highlights
  const darkObsidian = new THREE.MeshStandardMaterial({
    color: 0x16121e,
    roughness: 0.20,
    metalness: 0.52,
    envMapIntensity: 1.15
  });
  const matteCharcoal = new THREE.MeshStandardMaterial({
    color: 0x1e1928,
    roughness: 0.62,
    metalness: 0.12,
    envMapIntensity: 0.32
  });
  const lensGlass = new THREE.MeshPhysicalMaterial({
    color: 0x0b0812,
    roughness: 0.04,
    metalness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 1.0,
    ior: 1.52,
    envMapIntensity: 1.85
  });
  const purpleMetal = new THREE.MeshStandardMaterial({
    color: 0xa579e3,
    roughness: 0.18,
    metalness: 0.84,
    emissive: 0x3b1f66,
    emissiveIntensity: 0.35,
    envMapIntensity: 1.35
  });
  const orangeMetal = new THREE.MeshStandardMaterial({
    color: 0xff7740,
    roughness: 0.20,
    metalness: 0.72,
    emissive: 0x7a2308,
    emissiveIntensity: 0.42,
    envMapIntensity: 1.30
  });
  const frostedGlass = new THREE.MeshPhysicalMaterial({
    color: 0xe3daf2,
    roughness: 0.14,
    metalness: 0.05,
    transmission: 0.48,
    transparent: true,
    opacity: 0.86,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    ior: 1.46,
    envMapIntensity: 1.55
  });
  const creamSlab = new THREE.MeshStandardMaterial({
    color: 0xf2ece2,
    roughness: 0.36,
    metalness: 0.08,
    envMapIntensity: 0.65
  });

  // ==================== 0. AMBIENT BOKEH PARTICLES (CONTINUOUS LIFE) ====================
  const bokehCount = 42;
  const bokehPos = new Float32Array(bokehCount * 3);
  const bokehCol = new Float32Array(bokehCount * 3);
  const bokehMeta = [];
  const palette = [
    new THREE.Color(0xa579e3),
    new THREE.Color(0xff7740),
    new THREE.Color(0xfff1e0)
  ];
  // Deterministic seeded placement (no Math.random)
  for (let i = 0; i < bokehCount; i++) {
    const h1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const h2 = Math.sin(i * 39.3467 + 11.135) * 24634.6345;
    const h3 = Math.sin(i * 73.1560 + 52.891) * 19283.4712;
    const r1 = h1 - Math.floor(h1);
    const r2 = h2 - Math.floor(h2);
    const r3 = h3 - Math.floor(h3);
    const bx = (r1 - 0.5) * 4.6;
    const by = (r2 - 0.5) * 7.4;
    const bz = -3.8 + r3 * 5.2;
    bokehPos[i * 3] = bx;
    bokehPos[i * 3 + 1] = by;
    bokehPos[i * 3 + 2] = bz;

    const c = palette[i % 3];
    bokehCol[i * 3] = c.r;
    bokehCol[i * 3 + 1] = c.g;
    bokehCol[i * 3 + 2] = c.b;
    bokehMeta.push({
      bx, by, bz,
      speedX: 0.25 + (i % 5) * 0.08,
      speedY: 0.30 + (i % 7) * 0.07,
      phase: i * 1.37,
      amp: 0.14 + (i % 4) * 0.05
    });
  }
  const bokehGeo = new THREE.BufferGeometry();
  bokehGeo.setAttribute('position', new THREE.BufferAttribute(bokehPos, 3));
  bokehGeo.setAttribute('color', new THREE.BufferAttribute(bokehCol, 3));
  const bokehMat = new THREE.PointsMaterial({
    size: 0.42,
    map: createBokehTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const bokehPoints = new THREE.Points(bokehGeo, bokehMat);
  scene.add(bokehPoints);

  // ==================== 1. HOOK: 3D FEDORA HAT + REFLECTIVE GLASSES ====================
  const groupHook = new THREE.Group();
  scene.add(groupHook);

  const brimGeo = new THREE.CylinderGeometry(1.55, 1.62, 0.11, 64);
  brimGeo.scale(1.08, 1, 0.92);
  const brim = new THREE.Mesh(brimGeo, matteCharcoal);
  brim.position.set(0, 0.45, 0);
  groupHook.add(brim);

  const crownGeo = new THREE.CylinderGeometry(0.76, 0.96, 0.92, 64);
  const crown = new THREE.Mesh(crownGeo, matteCharcoal);
  crown.position.set(0, 0.94, 0);
  groupHook.add(crown);

  const crownTop = new THREE.Mesh(new THREE.SphereGeometry(0.76, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), matteCharcoal);
  crownTop.scale.set(1, 0.28, 1);
  crownTop.position.set(0, 1.38, 0);
  groupHook.add(crownTop);

  const bandGeo = new THREE.CylinderGeometry(0.92, 0.965, 0.17, 64);
  const band = new THREE.Mesh(bandGeo, orangeMetal);
  band.position.set(0, 0.58, 0);
  groupHook.add(band);

  const glassSheenMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.20 });
  const makeLens = x => {
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.068, 24, 64), purpleMetal);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.06, 48), lensGlass);
    lens.rotation.x = Math.PI / 2;
    const sheen = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.62), glassSheenMat);
    sheen.position.set(-0.10, 0.04, 0.04);
    sheen.rotation.z = 0.55;
    g.add(frame, lens, sheen);
    g.position.set(x, -0.34, 0.42);
    return g;
  };
  groupHook.add(makeLens(-0.56), makeLens(0.56));

  const bridge = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.045, 16, 32, Math.PI), orangeMetal);
  bridge.position.set(0, -0.32, 0.43);
  groupHook.add(bridge);

  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x1a1410, transparent: true, opacity: 0.14 });
  const hookShadow = new THREE.Mesh(new THREE.CircleGeometry(1.4, 48), shadowMat);
  hookShadow.rotation.x = -Math.PI / 2;
  hookShadow.position.set(0, -1.15, -0.3);
  groupHook.add(hookShadow);

  // ==================== 2. SCENE 3A: 3D GLASS BROWSER WINDOW ====================
  const groupBrowser = new THREE.Group();
  scene.add(groupBrowser);

  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(3.3, 2.35, 0.14), frostedGlass);
  groupBrowser.add(winFrame);

  const winHeader = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.38, 0.17), darkObsidian);
  winHeader.position.set(0, 1.0, 0.02);
  groupBrowser.add(winHeader);

  [[-1.36, orangeMetal], [-1.18, purpleMetal], [-1.0, matteCharcoal]].forEach(([x, mat]) => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 20), mat);
    dot.position.set(x, 1.0, 0.12);
    groupBrowser.add(dot);
  });

  const makeInnerBar = (y, mat) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.48, 0.12), darkObsidian);
    bar.position.set(0, y, 0.16);
    const accent = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, 0.13), mat);
    accent.position.set(-1.22, y, 0.17);
    groupBrowser.add(bar, accent);
    return { bar, accent };
  };
  makeInnerBar(0.22, purpleMetal);
  makeInnerBar(-0.46, orangeMetal);

  // ==================== 3. SCENE 4: 3D FILE & BOOKMARK ====================
  const groupKeep = new THREE.Group();
  scene.add(groupKeep);

  const fileGroup = new THREE.Group();
  const fileBody = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.76, 0.22), darkObsidian);
  const fileInset = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.52, 0.04), creamSlab);
  fileInset.position.z = 0.11;
  const arrowStem = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.52, 0.10), orangeMetal);
  arrowStem.position.set(0, 0.14, 0.17);
  const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.30, 0.34, 4), orangeMetal);
  arrowHead.rotation.z = Math.PI;
  arrowHead.rotation.y = Math.PI / 4;
  arrowHead.position.set(0, -0.18, 0.17);
  const tray = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.13, 0.10), darkObsidian);
  tray.position.set(0, -0.48, 0.17);
  fileGroup.add(fileBody, fileInset, arrowStem, arrowHead, tray);
  fileGroup.position.set(-0.92, 0, 0);
  groupKeep.add(fileGroup);

  const bmGroup = new THREE.Group();
  const bmShape = new THREE.Shape();
  bmShape.moveTo(-0.55, 0.85);
  bmShape.lineTo(0.55, 0.85);
  bmShape.lineTo(0.55, -0.85);
  bmShape.lineTo(0, -0.35);
  bmShape.lineTo(-0.55, -0.85);
  bmShape.closePath();
  const bmGeo = new THREE.ExtrudeGeometry(bmShape, { depth: 0.24, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3 });
  bmGeo.center();
  const bmMesh = new THREE.Mesh(bmGeo, purpleMetal);
  const bmStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), orangeMetal);
  bmStar.position.set(0, 0.22, 0.20);
  bmGroup.add(bmMesh, bmStar);
  bmGroup.position.set(1.05, 0, 0);
  groupKeep.add(bmGroup);

  // ==================== 4. SCENE 5: 3D NETWORK PULL-BACK ====================
  const groupNet = new THREE.Group();
  scene.add(groupNet);

  const laptop = new THREE.Group();
  const baseDeck = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.09, 1.25), darkObsidian);
  const screenPivot = new THREE.Group();
  screenPivot.position.set(0, 0.04, -0.60);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.15, 0.07), darkObsidian);
  lid.position.set(0, 0.58, 0);
  const glowScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.66, 0.96), new THREE.MeshBasicMaterial({ color: 0x3b2657 }));
  glowScreen.position.set(0, 0.58, 0.04);
  screenPivot.add(lid, glowScreen);
  screenPivot.rotation.x = -0.22;
  laptop.add(baseDeck, screenPivot);
  laptop.position.set(0, -1.85, 0.3);
  groupNet.add(laptop);

  const routerGroup = new THREE.Group();
  const routerCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 1), purpleMetal);
  const routerRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.042, 16, 64), purpleMetal);
  const routerRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.025, 16, 64), orangeMetal);
  routerRing1.rotation.x = Math.PI / 2.6;
  routerRing2.rotation.x = -Math.PI / 3.0;
  routerGroup.add(routerCore, routerRing1, routerRing2);
  routerGroup.position.set(0, -0.05, 0);
  groupNet.add(routerGroup);

  const globeGroup = new THREE.Group();
  const globeSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(0.82, 2), new THREE.MeshStandardMaterial({
    color: 0xff7740,
    wireframe: true,
    emissive: 0xff5a26,
    emissiveIntensity: 0.72
  }));
  const globeInner = new THREE.Mesh(new THREE.SphereGeometry(0.66, 32, 32), darkObsidian);
  globeGroup.add(globeInner, globeSphere);
  globeGroup.position.set(0, 1.72, -0.2);
  groupNet.add(globeGroup);

  const beamMat = new THREE.MeshBasicMaterial({ color: 0xa579e3, transparent: true, opacity: 0.45 });
  const beam1 = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.7, 12), beamMat);
  beam1.position.set(0, -0.95, 0.1);
  const beam2 = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.7, 12), new THREE.MeshBasicMaterial({ color: 0xff7740, transparent: true, opacity: 0.55 }));
  beam2.position.set(0, 0.85, -0.1);
  groupNet.add(beam1, beam2);

  const packetGeo = new THREE.SphereGeometry(0.09, 16, 16);
  const packet1 = new THREE.Mesh(packetGeo, new THREE.MeshBasicMaterial({ color: 0xd9bfff }));
  const packet2 = new THREE.Mesh(packetGeo, new THREE.MeshBasicMaterial({ color: 0xffb392 }));
  groupNet.add(packet1, packet2);

  // ==================== 5. SCENE 7: OUTRO HALO RING ====================
  const groupOutro = new THREE.Group();
  scene.add(groupOutro);
  const outroTorus = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.036, 20, 96), purpleMetal);
  const outroTorus2 = new THREE.Mesh(new THREE.TorusGeometry(2.14, 0.020, 16, 96), orangeMetal);
  groupOutro.add(outroTorus, outroTorus2);

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const mix = (a, b, u) => a + (b - a) * u;

  return {
    renderAt(t) {
      const isCream = t < 2.70 || (t >= 6.75 && t < 10.35) || (t >= 13.70 && t < 16.70);
      groupHook.visible = t < 2.75;
      groupBrowser.visible = t >= 6.65 && t < 10.45;
      groupKeep.visible = t >= 13.60 && t < 16.75;
      groupNet.visible = t >= 16.60 && t < 22.90;
      groupOutro.visible = t >= 28.50;

      // Update continuous ambient bokeh drift
      const posAttr = bokehGeo.attributes.position;
      for (let i = 0; i < bokehCount; i++) {
        const m = bokehMeta[i];
        posAttr.setXYZ(
          i,
          m.bx + Math.sin(t * m.speedX + m.phase) * m.amp,
          m.by + Math.cos(t * m.speedY + m.phase) * m.amp,
          m.bz
        );
      }
      posAttr.needsUpdate = true;
      bokehMat.blending = isCream ? THREE.NormalBlending : THREE.AdditiveBlending;
      bokehMat.opacity = isCream ? 0.16 : 0.28;
      bokehMat.size = isCream ? 0.32 : 0.44;
      // Show subtle bokeh in dark scenes & 3D scenes; keep Scene 6 halftone clean
      bokehPoints.visible = !(t >= 22.80 && t < 28.58);

      // Continuous subtle camera breathing drift across all scenes
      const driftX = Math.sin(t * 0.85) * 0.075;
      const driftY = Math.cos(t * 0.65) * 0.055;
      const driftZ = Math.sin(t * 0.50) * 0.08;

      camera.fov = 42;
      camera.position.set(driftX, driftY, 7.5 + driftZ);
      camera.lookAt(driftX * 0.25, driftY * 0.25, 0);

      if (groupHook.visible) {
        const u = clamp(t / 2.2);
        const easeU = 1 - Math.pow(1 - u, 3);
        const idleY = Math.sin(t * 2.1) * 0.035;
        // Positioned lower-left so right edge of brim & glasses naturally graze "ANONIM?" depth-front
        groupHook.position.set(mix(-1.12, -0.78, easeU), mix(-0.62, -0.36, easeU) + idleY, mix(-0.35, 0.40, easeU));
        groupHook.rotation.set(mix(0.24, 0.15, easeU), mix(-0.52, 0.26, easeU) + Math.sin(t * 1.1) * 0.03, mix(0.18, 0.04, easeU));
        const sc = mix(0.88, 1.12, easeU);
        groupHook.scale.setScalar(sc);
      }

      if (groupBrowser.visible) {
        const enter = 1 - Math.pow(1 - clamp((t - 6.75) / 0.75), 3);
        const closeU = clamp((t - 8.90) / 0.90);
        const closeEase = closeU * closeU * (3 - 2 * closeU);
        const hoverY = Math.sin((t - 6.75) * 1.8) * 0.035;
        groupBrowser.position.set(0, mix(-0.32, -0.10, enter) + 0.45 * closeEase + hoverY, 0);
        groupBrowser.rotation.set(mix(0.16, 0.05, enter) + closeEase * 1.35, mix(-0.36, -0.06, enter) + Math.sin(t * 0.9) * 0.03, 0);
        groupBrowser.scale.set(0.95 - 0.15 * closeEase, Math.max(0.02, 0.95 - 0.93 * closeEase), 0.95);
      }

      if (groupKeep.visible) {
        const enter = 1 - Math.pow(1 - clamp((t - 13.70) / 0.65), 3);
        const floatA = Math.sin((t - 13.70) * 2.2) * 0.04;
        const floatB = Math.cos((t - 13.70) * 2.0) * 0.04;
        fileGroup.position.set(-0.92, mix(-0.62, -0.12, enter) + floatA, 0);
        fileGroup.rotation.set(0.12, mix(-0.55, 0.26, enter) + Math.sin(t * 1.3) * 0.04, -0.06);
        fileGroup.scale.setScalar(mix(0.68, 0.92, enter));

        const bmEnter = 1 - Math.pow(1 - clamp((t - 14.70) / 0.65), 3);
        bmGroup.position.set(0.92, mix(-0.62, -0.12, bmEnter) + floatB, 0);
        bmGroup.rotation.set(0.12, mix(0.55, -0.28, bmEnter) - Math.sin(t * 1.2) * 0.04, 0.07);
        bmGroup.scale.setScalar(mix(0.65, 0.92, bmEnter));
      }

      if (groupNet.visible) {
        const pull = clamp((t - 16.95) / 2.9);
        const pullEase = pull < 0.5 ? 4 * pull * pull * pull : 1 - Math.pow(-2 * pull + 2, 3) / 2;
        camera.position.set(
          mix(0.35, 0, pullEase) + driftX * 1.2,
          mix(-1.45, -0.05, pullEase) + driftY * 1.2,
          mix(3.4, 9.0, pullEase) + driftZ * 1.5
        );
        camera.lookAt(driftX * 0.3, mix(-1.4, -0.05, pullEase) + driftY * 0.3, 0);

        laptop.rotation.y = mix(-0.32, 0.14, pullEase) + Math.sin(t * 0.8) * 0.03;
        routerGroup.rotation.y = (t - 16.6) * 0.85;
        routerRing1.rotation.z = (t - 16.6) * 1.1;
        globeGroup.rotation.y = (t - 16.6) * 0.55;

        const p1 = ((t - 16.6) * 1.15) % 1;
        packet1.position.set(0, mix(-1.6, -0.15, p1), mix(0.2, 0, p1));
        const p2 = ((t - 16.6) * 1.15 + 0.5) % 1;
        packet2.position.set(0, mix(0.1, 1.55, p2), mix(0, -0.15, p2));
      }

      if (groupOutro.visible) {
        const u = clamp((t - 28.55) / 5.45);
        groupOutro.position.set(0, 0.06 + Math.sin(t * 1.4) * 0.03, 0.1);
        groupOutro.scale.setScalar(1.06);
        outroTorus.rotation.set(0.75 + u * 0.45, u * 0.85, 0.2);
        outroTorus2.rotation.set(-0.55, -u * 0.75, 0.4);
      }

      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
  };
}
