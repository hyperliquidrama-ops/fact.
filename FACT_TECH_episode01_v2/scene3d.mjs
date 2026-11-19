import * as THREE from './node_modules/three/build/three.module.min.js';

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
  renderer.toneMappingExposure = 1.25;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1080 / 1920, 0.1, 100);
  camera.position.set(0, 0, 7.5);

  // Studio 3-point lighting with FACT violet + orange rims
  const amb = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(amb);

  const keyLight = new THREE.DirectionalLight(0xfff5ec, 2.4);
  keyLight.position.set(3.5, 5.5, 6);
  scene.add(keyLight);

  const rimPurple = new THREE.PointLight(0xa579e3, 18, 20);
  rimPurple.position.set(-4.2, 2.5, 3.5);
  scene.add(rimPurple);

  const rimOrange = new THREE.PointLight(0xff7740, 16, 20);
  rimOrange.position.set(4.0, -2.5, 3.8);
  scene.add(rimOrange);

  // Shared PBR Materials
  const darkObsidian = new THREE.MeshStandardMaterial({
    color: 0x17131f,
    roughness: 0.24,
    metalness: 0.45
  });
  const matteCharcoal = new THREE.MeshStandardMaterial({
    color: 0x1e1928,
    roughness: 0.55,
    metalness: 0.18
  });
  const lensGlass = new THREE.MeshPhysicalMaterial({
    color: 0x0c0913,
    roughness: 0.06,
    metalness: 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    reflectivity: 1.0
  });
  const purpleMetal = new THREE.MeshStandardMaterial({
    color: 0xa579e3,
    roughness: 0.22,
    metalness: 0.78,
    emissive: 0x3b1f66,
    emissiveIntensity: 0.45
  });
  const orangeMetal = new THREE.MeshStandardMaterial({
    color: 0xff7740,
    roughness: 0.25,
    metalness: 0.65,
    emissive: 0x7a2308,
    emissiveIntensity: 0.55
  });
  const frostedGlass = new THREE.MeshPhysicalMaterial({
    color: 0xd9cfe8,
    roughness: 0.18,
    metalness: 0.1,
    transmission: 0.4,
    transparent: true,
    opacity: 0.88,
    clearcoat: 0.9
  });
  const creamSlab = new THREE.MeshStandardMaterial({
    color: 0xf0eae0,
    roughness: 0.42,
    metalness: 0.08
  });

  // ==================== 1. HOOK: 3D FEDORA HAT + REFLECTIVE GLASSES ====================
  const groupHook = new THREE.Group();
  scene.add(groupHook);

  // Brim (flattened wide ring/cylinder)
  const brimGeo = new THREE.CylinderGeometry(1.55, 1.62, 0.11, 64);
  brimGeo.scale(1.08, 1, 0.92);
  const brim = new THREE.Mesh(brimGeo, matteCharcoal);
  brim.position.set(0, 0.45, 0);
  groupHook.add(brim);

  // Hat Crown (tapered cylinder with dome top)
  const crownGeo = new THREE.CylinderGeometry(0.76, 0.96, 0.92, 64);
  const crown = new THREE.Mesh(crownGeo, matteCharcoal);
  crown.position.set(0, 0.94, 0);
  groupHook.add(crown);

  const crownTop = new THREE.Mesh(new THREE.SphereGeometry(0.76, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), matteCharcoal);
  crownTop.scale.set(1, 0.28, 1);
  crownTop.position.set(0, 1.38, 0);
  groupHook.add(crownTop);

  // Orange/Purple Hat Band
  const bandGeo = new THREE.CylinderGeometry(0.92, 0.965, 0.17, 64);
  const band = new THREE.Mesh(bandGeo, orangeMetal);
  band.position.set(0, 0.58, 0);
  groupHook.add(band);

  // Twin Round Glasses + diagonal specular reflection strip
  const glassSheenMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 });
  const makeLens = x => {
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.068, 24, 64), purpleMetal);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.06, 48), lensGlass);
    lens.rotation.x = Math.PI / 2;
    const sheen = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.62), glassSheenMat);
    sheen.position.set(-0.10, 0.04, 0.04);
    sheen.rotation.z = 0.55;
    g.add(frame, lens, sheen);
    g.position.set(x, -0.34, 0.42);
    return g;
  };
  groupHook.add(makeLens(-0.56), makeLens(0.56));

  // Nose bridge
  const bridge = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.045, 16, 32, Math.PI), orangeMetal);
  bridge.position.set(0, -0.32, 0.43);
  groupHook.add(bridge);

  // Soft shadow disc beneath glasses/hat (subtle dark translucent)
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

  // 3 window dots
  [[-1.36, orangeMetal], [-1.18, purpleMetal], [-1.0, matteCharcoal]].forEach(([x, mat]) => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 20), mat);
    dot.position.set(x, 1.0, 0.12);
    groupBrowser.add(dot);
  });

  // Two inner floating glass cards (History & Cookies)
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

  // 3D File Slab (left) — dark obsidian body with cream inner card for crisp contrast on cream bg
  const fileGroup = new THREE.Group();
  const fileBody = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.76, 0.22), darkObsidian);
  const fileInset = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.52, 0.04), creamSlab);
  fileInset.position.z = 0.11;
  // Arrow down badge on file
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

  // 3D Bookmark Ribbon (right)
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

  // Bottom: 3D Laptop Device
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

  // Middle: 3D Router / Network Ring
  const routerGroup = new THREE.Group();
  const routerCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 1), purpleMetal);
  const routerRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.045, 16, 64), purpleMetal);
  const routerRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.025, 16, 64), orangeMetal);
  routerRing1.rotation.x = Math.PI / 2.6;
  routerRing2.rotation.x = -Math.PI / 3.0;
  routerGroup.add(routerCore, routerRing1, routerRing2);
  routerGroup.position.set(0, -0.05, 0);
  groupNet.add(routerGroup);

  // Top: 3D Website Globe
  const globeGroup = new THREE.Group();
  const globeSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(0.82, 2), new THREE.MeshStandardMaterial({
    color: 0xff7740,
    wireframe: true,
    emissive: 0xff5a26,
    emissiveIntensity: 0.7
  }));
  const globeInner = new THREE.Mesh(new THREE.SphereGeometry(0.66, 32, 32), darkObsidian);
  globeGroup.add(globeInner, globeSphere);
  globeGroup.position.set(0, 1.72, -0.2);
  groupNet.add(globeGroup);

  // Vertical glowing data beams & traveling pulses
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
  const outroTorus = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.032, 20, 96), purpleMetal);
  const outroTorus2 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.018, 16, 96), orangeMetal);
  groupOutro.add(outroTorus, outroTorus2);

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const mix = (a, b, u) => a + (b - a) * u;

  return {
    renderAt(t) {
      groupHook.visible = t < 2.75;
      groupBrowser.visible = t >= 6.65 && t < 10.45;
      groupKeep.visible = t >= 13.60 && t < 16.75;
      groupNet.visible = t >= 16.60 && t < 22.90;
      groupOutro.visible = t >= 28.50;

      // Default camera
      camera.fov = 42;
      camera.position.set(0, 0, 7.5);
      camera.lookAt(0, 0, 0);

      if (groupHook.visible) {
        const u = clamp(t / 2.2);
        const easeU = 1 - Math.pow(1 - u, 3);
        // Placed lower-left so kinetic text above-right never collides with dark brim
        groupHook.position.set(mix(-1.35, -1.05, easeU), mix(-0.85, -0.68, easeU), mix(-0.4, 0.35, easeU));
        groupHook.rotation.set(mix(0.24, 0.16, easeU), mix(-0.50, 0.24, easeU), mix(0.20, 0.05, easeU));
        const sc = mix(0.88, 1.12, easeU);
        groupHook.scale.setScalar(sc);
      }

      if (groupBrowser.visible) {
        const enter = 1 - Math.pow(1 - clamp((t - 6.75) / 0.75), 3);
        const closeU = clamp((t - 8.90) / 0.90);
        const closeEase = closeU * closeU * (3 - 2 * closeU);
        groupBrowser.position.set(0, mix(-0.4, -0.2, enter) + 0.45 * closeEase, 0);
        groupBrowser.rotation.set(mix(0.15, 0.05, enter) + closeEase * 1.35, mix(-0.35, -0.08, enter), 0);
        groupBrowser.scale.set(0.95 - 0.15 * closeEase, Math.max(0.02, 0.95 - 0.93 * closeEase), 0.95);
      }

      if (groupKeep.visible) {
        const enter = 1 - Math.pow(1 - clamp((t - 13.70) / 0.65), 3);
        fileGroup.position.set(-0.92, mix(-0.7, -0.25, enter), 0);
        fileGroup.rotation.set(0.12, mix(-0.55, 0.25, enter), -0.06);
        fileGroup.scale.setScalar(mix(0.68, 0.90, enter));

        const bmEnter = 1 - Math.pow(1 - clamp((t - 14.70) / 0.65), 3);
        bmGroup.position.set(0.92, mix(-0.7, -0.25, bmEnter), 0);
        bmGroup.rotation.set(0.12, mix(0.55, -0.28, bmEnter), 0.07);
        bmGroup.scale.setScalar(mix(0.65, 0.90, bmEnter));
      }

      if (groupNet.visible) {
        const pull = clamp((t - 16.95) / 2.9);
        const pullEase = pull < 0.5 ? 4 * pull * pull * pull : 1 - Math.pow(-2 * pull + 2, 3) / 2;
        camera.position.set(mix(0.35, 0, pullEase), mix(-1.45, -0.05, pullEase), mix(3.4, 9.0, pullEase));
        camera.lookAt(0, mix(-1.4, -0.05, pullEase), 0);

        laptop.rotation.y = mix(-0.32, 0.14, pullEase);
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
        groupOutro.position.set(0, 0.1, -1.5);
        outroTorus.rotation.set(0.75 + u * 0.4, u * 0.8, 0.2);
        outroTorus2.rotation.set(-0.55, -u * 0.7, 0.4);
      }

      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
  };
}
