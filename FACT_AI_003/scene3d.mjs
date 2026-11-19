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

function makeLabelTexture(w, h, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  drawFn(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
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
  renderer.toneMappingExposure = 1.24;

  const scene = new THREE.Scene();

  // Studio PBR reflections via RoomEnvironment + PMREMGenerator
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const roomEnv = new RoomEnvironment();
  const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.92;
  roomEnv.dispose();
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(42, 1080 / 1920, 0.1, 100);
  camera.position.set(0, 0, 7.6);

  // Studio 3-point lighting with FACT violet + orange rim highlights
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const keyLight = new THREE.DirectionalLight(0xfff5ec, 2.3);
  keyLight.position.set(3.5, 5.5, 6.5);
  scene.add(keyLight);

  const rimPurple = new THREE.PointLight(0xa579e3, 20, 24);
  rimPurple.position.set(-4.2, 2.8, 3.6);
  scene.add(rimPurple);

  const rimOrange = new THREE.PointLight(0xff7740, 18, 24);
  rimOrange.position.set(4.2, -2.5, 4.0);
  scene.add(rimOrange);

  // Shared Studio PBR Materials
  const darkObsidian = new THREE.MeshPhysicalMaterial({
    color: 0x161220,
    roughness: 0.18,
    metalness: 0.62,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.35
  });
  const matteSlate = new THREE.MeshStandardMaterial({
    color: 0x241e30,
    roughness: 0.55,
    metalness: 0.25,
    envMapIntensity: 0.65
  });
  const orangeMetal = new THREE.MeshStandardMaterial({
    color: 0xff6b30,
    roughness: 0.18,
    metalness: 0.78,
    emissive: 0x7c2306,
    emissiveIntensity: 0.46,
    envMapIntensity: 1.45
  });
  const purpleMetal = new THREE.MeshStandardMaterial({
    color: 0xa579e3,
    roughness: 0.16,
    metalness: 0.85,
    emissive: 0x3b1f66,
    emissiveIntensity: 0.42,
    envMapIntensity: 1.45
  });
  const warmGold = new THREE.MeshStandardMaterial({
    color: 0xffb370,
    roughness: 0.20,
    metalness: 0.88,
    emissive: 0x542705,
    emissiveIntensity: 0.22,
    envMapIntensity: 1.5
  });
  const frostedGlass = new THREE.MeshPhysicalMaterial({
    color: 0xe9e1f8,
    roughness: 0.12,
    metalness: 0.05,
    transmission: 0.55,
    transparent: true,
    opacity: 0.86,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    ior: 1.48,
    envMapIntensity: 1.65
  });
  const smokedGlass = new THREE.MeshPhysicalMaterial({
    color: 0x1a1326,
    roughness: 0.08,
    metalness: 0.25,
    transparent: true,
    opacity: 0.72,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    ior: 1.52,
    envMapIntensity: 1.75
  });
  const violetCrystal = new THREE.MeshPhysicalMaterial({
    color: 0xb58df2,
    roughness: 0.08,
    metalness: 0.18,
    transmission: 0.42,
    transparent: true,
    opacity: 0.90,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    emissive: 0x45207d,
    emissiveIntensity: 0.35,
    ior: 1.54,
    envMapIntensity: 1.8
  });

  // ==================== 0. AMBIENT BOKEH PARTICLES ====================
  const bokehCount = 46;
  const bokehPos = new Float32Array(bokehCount * 3);
  const bokehCol = new Float32Array(bokehCount * 3);
  const bokehMeta = [];
  const palette = [
    new THREE.Color(0xa579e3),
    new THREE.Color(0xff7740),
    new THREE.Color(0xfff1e0)
  ];
  for (let i = 0; i < bokehCount; i++) {
    const h1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const h2 = Math.sin(i * 39.3467 + 11.135) * 24634.6345;
    const h3 = Math.sin(i * 73.1560 + 52.891) * 19283.4712;
    const bx = ((h1 - Math.floor(h1)) - 0.5) * 4.8;
    const by = ((h2 - Math.floor(h2)) - 0.5) * 7.6;
    const bz = -3.8 + (h3 - Math.floor(h3)) * 5.2;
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
      phase: i * 1.41,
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
    opacity: 0.28,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const bokehPoints = new THREE.Points(bokehGeo, bokehMat);
  scene.add(bokehPoints);

  // ==================== 1A. HOOK: IPO MONOLITH & ASCENDING PILLARS (0.00 - 3.85s) ====================
  const groupHookA = new THREE.Group();
  scene.add(groupHookA);

  // Sculpted obsidian "A" / Monolith prism inspired by AI compute architecture
  const monoShape = new THREE.Shape();
  monoShape.moveTo(-0.82, -1.05);
  monoShape.lineTo(-0.18, 1.10);
  monoShape.lineTo(0.22, 1.10);
  monoShape.lineTo(0.86, -1.05);
  monoShape.lineTo(0.42, -1.05);
  monoShape.lineTo(0.02, 0.36);
  monoShape.lineTo(-0.38, -1.05);
  monoShape.closePath();
  const monoGeo = new THREE.ExtrudeGeometry(monoShape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 4
  });
  monoGeo.center();
  const monolith = new THREE.Mesh(monoGeo, darkObsidian);
  groupHookA.add(monolith);

  // Glowing orange core bar slicing through the monolith
  const coreBar = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.16, 0.44), orangeMetal);
  coreBar.position.set(0.02, -0.22, 0.02);
  coreBar.rotation.z = -0.14;
  groupHookA.add(coreBar);

  // Twin orbital studio glass/metal rings
  const hookRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.042, 20, 96), orangeMetal);
  hookRing1.rotation.set(1.15, 0.32, 0);
  const hookRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.86, 0.026, 16, 96), purpleMetal);
  hookRing2.rotation.set(-0.95, 0.55, 0.25);
  groupHookA.add(hookRing1, hookRing2);

  // 4 rising 3D IPO candlestick pillars flanking the monolith
  const hookBars = [];
  const barSpecs = [
    [-1.45, 0.72, matteSlate],
    [-1.08, 1.12, purpleMetal],
    [1.08, 1.48, orangeMetal],
    [1.45, 1.92, darkObsidian]
  ];
  barSpecs.forEach(([x, h, mat]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.22, h, 0.22), mat);
    m.position.set(x, -1.35 + h / 2, -0.55);
    groupHookA.add(m);
    hookBars.push({ mesh: m, h, x });
  });

  // ==================== 1B. HOOK: 3D CRYPTO WALLET & FLOATING COIN (3.85 - 7.35s) ====================
  const groupHookB = new THREE.Group();
  scene.add(groupHookB);

  // Sleek beveled phone/wallet prism
  const walletBody = new THREE.Mesh(new THREE.BoxGeometry(1.72, 2.75, 0.18), darkObsidian);
  const walletGlass = new THREE.Mesh(new THREE.BoxGeometry(1.52, 2.50, 0.05), frostedGlass);
  walletGlass.position.z = 0.095;
  const walletTrim = new THREE.Mesh(new THREE.BoxGeometry(1.76, 2.79, 0.08), purpleMetal);
  walletTrim.position.z = -0.02;
  const walletChip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.08), warmGold);
  walletChip.position.set(-0.36, 0.65, 0.13);
  const walletLine1 = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.11, 0.05), orangeMetal);
  walletLine1.position.set(0, -0.25, 0.13);
  const walletLine2 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.11, 0.05), purpleMetal);
  walletLine2.position.set(-0.15, -0.50, 0.13);
  groupHookB.add(walletTrim, walletBody, walletGlass, walletChip, walletLine1, walletLine2);

  // Floating purple-orange token hovering out in front of the wallet
  const hookCoin = new THREE.Group();
  const hcDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.14, 8), violetCrystal);
  hcDisc.rotation.x = Math.PI / 2;
  const hcRim = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.055, 16, 48), orangeMetal);
  const hcCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), warmGold);
  hookCoin.add(hcDisc, hcRim, hcCore);
  hookCoin.position.set(0.78, 0.45, 0.68);
  groupHookB.add(hookCoin);

  // ==================== 2. PIVOT: SUBTLE GLASS DEPTH RINGS (7.35 - 10.35s) ====================
  const groupPivot = new THREE.Group();
  scene.add(groupPivot);
  const pivRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.022, 16, 96), purpleMetal);
  const pivRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.015, 16, 96), orangeMetal);
  groupPivot.add(pivRing1, pivRing2);

  // ==================== 3. NASDAQ REAL STOCK PLAQUE: ANT $83 (10.35 - 16.05s) ====================
  const groupNasdaq = new THREE.Group();
  scene.add(groupNasdaq);

  const plaqueGroup = new THREE.Group();
  // Heavy metallic obsidian plaque with orange metallic bezel
  const plaqueBase = new THREE.Mesh(new THREE.BoxGeometry(2.86, 1.84, 0.22), darkObsidian);
  const plaqueBezel = new THREE.Mesh(new THREE.BoxGeometry(2.94, 1.92, 0.12), orangeMetal);
  plaqueBezel.position.z = -0.02;

  const antTex = makeLabelTexture(1024, 640, (c, w, h) => {
    // Rich dark brushed gradient plate
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#1B1626');
    g.addColorStop(0.5, '#120F1B');
    g.addColorStop(1, '#23192D');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Subtle hairline grid
    c.strokeStyle = 'rgba(255,255,255,0.06)';
    c.lineWidth = 2;
    for (let x = 64; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 64; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }

    // Orange top bar
    c.fillStyle = '#FF632B';
    c.fillRect(60, 56, 180, 10);

    // Header
    c.fillStyle = '#D5C7EA';
    c.font = '700 34px InterLocal, Arial, sans-serif';
    c.fillText('NASDAQ · CLASS A', 60, 122);

    c.textAlign = 'right';
    c.fillStyle = '#FF8551';
    c.fillText('IPO · NOV 2026', w - 60, 122);
    c.textAlign = 'left';

    // Ticker ANT
    c.fillStyle = '#FFFFFF';
    c.font = '800 218px InterLocal, Arial, sans-serif';
    c.fillText('ANT', 54, 385);

    // Footer bar
    c.fillStyle = 'rgba(255,255,255,0.16)';
    c.fillRect(60, 446, w - 120, 3);
    c.fillStyle = '#B8A8CF';
    c.font = '600 36px InterLocal, Arial, sans-serif';
    c.fillText('ANTHROPIC INC.', 60, 520);
    c.textAlign = 'right';
    c.fillStyle = '#FF632B';
    c.font = '800 56px InterLocal, Arial, sans-serif';
    c.fillText('$83.00', w - 60, 524);
  });

  // Use MeshPhysicalMaterial with clearcoat so RoomEnvironment studio light sweeps across the plaque!
  const plaqueFaceMat = new THREE.MeshPhysicalMaterial({
    map: antTex,
    roughness: 0.22,
    metalness: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.25
  });
  const plaqueFace = new THREE.Mesh(new THREE.PlaneGeometry(2.74, 1.72), plaqueFaceMat);
  plaqueFace.position.z = 0.114;
  plaqueGroup.add(plaqueBezel, plaqueBase, plaqueFace);
  groupNasdaq.add(plaqueGroup);

  // Flanking 3D glass ticker columns behind the plaque
  const nasdaqPillars = [];
  for (let i = 0; i < 6; i++) {
    const h = 0.55 + i * 0.26;
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, h, 0.18), i % 2 === 0 ? orangeMetal : frostedGlass);
    m.position.set(-1.55 + i * 0.62, -1.25 + h / 2, -0.78);
    groupNasdaq.add(m);
    nasdaqPillars.push({ mesh: m, h, idx: i });
  }

  // ==================== 4. CRYPTO TOKENIZED ANTX CRYSTAL (16.05 - 20.95s) ====================
  const groupCrypto = new THREE.Group();
  scene.add(groupCrypto);

  const tokenBody = new THREE.Group();
  const octCoin = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.26, 8), violetCrystal);
  octCoin.rotation.x = Math.PI / 2;
  const octRim = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.065, 18, 8), purpleMetal);
  octRim.rotation.z = Math.PI / 8;

  const antxTex = makeLabelTexture(512, 512, (c) => {
    c.clearRect(0, 0, 512, 512);
    c.strokeStyle = 'rgba(255,255,255,0.45)';
    c.lineWidth = 6;
    c.beginPath();
    c.arc(256, 256, 214, 0, Math.PI * 2);
    c.stroke();

    c.fillStyle = '#FFFFFF';
    c.textAlign = 'center';
    c.font = '800 124px InterLocal, Arial, sans-serif';
    c.fillText('ANTX', 256, 282);

    c.fillStyle = '#FF8551';
    c.font = '700 32px InterLocal, Arial, sans-serif';
    c.fillText('1 : 1 ON-CHAIN', 256, 348);
  });
  const antxFaceMat = new THREE.MeshPhysicalMaterial({
    map: antxTex,
    transparent: true,
    roughness: 0.14,
    metalness: 0.2,
    clearcoat: 1.0,
    depthWrite: false
  });
  const antxFront = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 1.88), antxFaceMat);
  antxFront.position.z = 0.145;
  const antxBack = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 1.88), antxFaceMat);
  antxBack.position.z = -0.145;
  antxBack.rotation.y = Math.PI;
  tokenBody.add(octCoin, octRim, antxFront, antxBack);
  groupCrypto.add(tokenBody);

  const cryptoRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.036, 18, 96), purpleMetal);
  const cryptoRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.022, 16, 96), orangeMetal);
  groupCrypto.add(cryptoRing1, cryptoRing2);

  // Orbiting mini blockchain cubes
  const orbitCubes = [];
  for (let i = 0; i < 6; i++) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), i % 2 === 0 ? orangeMetal : frostedGlass);
    groupCrypto.add(cube);
    orbitCubes.push(cube);
  }

  // ==================== 5. 3D VAULT -> 1:1 BEAM -> BLOCKCHAIN PULL-BACK (20.95 - 28.80s) ====================
  const groupVaultChain = new THREE.Group();
  scene.add(groupVaultChain);

  // TIER 1 (BOTTOM y=-1.75): Custodian Armored Vault
  const vaultGroup = new THREE.Group();
  const vaultBody = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.48, 1.32), darkObsidian);
  const vaultFrame = new THREE.Mesh(new THREE.BoxGeometry(1.82, 1.58, 0.14), matteSlate);
  vaultFrame.position.z = 0.62;
  // Glowing orange share ingot safely locked inside
  const innerIngot = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.52, 0.18), orangeMetal);
  innerIngot.position.set(0, 0, 0.42);
  // Frosted armored smoked glass door + rotating wheel lock
  const vaultGlass = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.12, 0.06), smokedGlass);
  vaultGlass.position.z = 0.70;
  const wheelGroup = new THREE.Group();
  wheelGroup.position.set(0, 0, 0.78);
  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.055, 16, 40), warmGold);
  const spoke1 = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 0.05), warmGold);
  const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.05), warmGold);
  const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 24), orangeMetal);
  wheelHub.rotation.x = Math.PI / 2;
  wheelGroup.add(wheelRim, spoke1, spoke2, wheelHub);
  vaultGroup.add(vaultBody, vaultFrame, innerIngot, vaultGlass, wheelGroup);
  vaultGroup.position.set(0, -1.75, 0.1);
  groupVaultChain.add(vaultGroup);

  // TIER 2 (MIDDLE y=0): 1:1 Prism Gate & Rising Conduit
  const gateGroup = new THREE.Group();
  const gateRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.042, 16, 64), purpleMetal);
  gateRing1.rotation.x = Math.PI / 2.2;
  const gateRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.022, 16, 64), orangeMetal);
  gateRing2.rotation.x = -Math.PI / 2.6;
  const gatePrism = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), violetCrystal);
  gateGroup.add(gateRing1, gateRing2, gatePrism);
  gateGroup.position.set(0, 0.0, 0);
  groupVaultChain.add(gateGroup);

  const conduit1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 1.75, 14),
    new THREE.MeshBasicMaterial({ color: 0xff7740, transparent: true, opacity: 0.55 })
  );
  conduit1.position.set(0, -0.88, 0.05);
  const conduit2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 1.85, 14),
    new THREE.MeshBasicMaterial({ color: 0xa579e3, transparent: true, opacity: 0.62 })
  );
  conduit2.position.set(0, 0.92, -0.05);
  groupVaultChain.add(conduit1, conduit2);

  const mintPacket1 = new THREE.Mesh(new THREE.SphereGeometry(0.10, 18, 18), new THREE.MeshBasicMaterial({ color: 0xffb388 }));
  const mintPacket2 = new THREE.Mesh(new THREE.SphereGeometry(0.10, 18, 18), new THREE.MeshBasicMaterial({ color: 0xdcc4ff }));
  groupVaultChain.add(mintPacket1, mintPacket2);

  // TIER 3 (TOP y=+1.85): 3D Blockchain Wireframe Network + Crystal Token Nodes
  const chainTopGroup = new THREE.Group();
  const chainCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.78, 1), new THREE.MeshStandardMaterial({
    color: 0xb88ff2,
    wireframe: true,
    emissive: 0x7b45cf,
    emissiveIntensity: 0.8
  }));
  const chainInner = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), violetCrystal);
  chainTopGroup.add(chainCore, chainInner);
  const chainNodes = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const node = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), i % 2 === 0 ? purpleMetal : orangeMetal);
    node.position.set(Math.cos(a) * 1.18, Math.sin(a) * 0.42, Math.sin(a) * 0.85);
    chainTopGroup.add(node);
    chainNodes.push(node);
  }
  chainTopGroup.position.set(0, 1.56, -0.15);
  groupVaultChain.add(chainTopGroup);

  // ==================== 6. MIRROR PRICE RIBBONS & FRACTIONAL COINS (28.80 - 33.15s) ====================
  const groupMirror = new THREE.Group();
  scene.add(groupMirror);

  const curvePts = [
    new THREE.Vector3(-1.55, -0.78, 0),
    new THREE.Vector3(-0.92, -0.35, 0.12),
    new THREE.Vector3(-0.35, -0.52, -0.05),
    new THREE.Vector3(0.25, 0.18, 0.15),
    new THREE.Vector3(0.82, 0.05, 0.05),
    new THREE.Vector3(1.48, 0.82, 0.22)
  ];
  const priceCurve = new THREE.CatmullRomCurve3(curvePts);
  const ribbonStock = new THREE.Mesh(new THREE.TubeGeometry(priceCurve, 72, 0.068, 14, false), orangeMetal);
  ribbonStock.position.set(0, 0.14, 0.15);
  const ribbonToken = new THREE.Mesh(new THREE.TubeGeometry(priceCurve, 72, 0.068, 14, false), purpleMetal);
  ribbonToken.position.set(0, -0.14, -0.15);

  const leadStock = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 24), orangeMetal);
  const leadToken = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 24), purpleMetal);
  const syncBridge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 0.42, 12),
    new THREE.MeshBasicMaterial({ color: 0x141219, transparent: true, opacity: 0.45 })
  );
  groupMirror.add(ribbonStock, ribbonToken, leadStock, leadToken, syncBridge);

  // 6 fractional mini-coins springing upward on "modal kecil"
  const miniCoins = [];
  for (let i = 0; i < 6; i++) {
    const mc = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 24), i % 2 === 0 ? purpleMetal : orangeMetal);
    mc.rotation.x = Math.PI / 2;
    groupMirror.add(mc);
    miniCoins.push(mc);
  }

  // ==================== 7. TWIST: BALLOT CUBE (7A) & CRACKED SHIELD / SPLIT LINKS (7B) (33.15 - 38.55s) ====================
  const groupTwistA = new THREE.Group();
  scene.add(groupTwistA);
  const ballotCube = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.48, 1.48), smokedGlass);
  const ballotWire = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.56, 1.56), new THREE.MeshBasicMaterial({ color: 0xff632b, wireframe: true, transparent: true, opacity: 0.48 }));
  groupTwistA.add(ballotCube, ballotWire);

  const groupTwistB = new THREE.Group();
  scene.add(groupTwistB);
  // Two half-links pulling apart (third-party / issuer risk)
  const linkLeft = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.14, 20, 48, Math.PI * 1.45), purpleMetal);
  linkLeft.rotation.z = 0.72;
  const linkRight = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.14, 20, 48, Math.PI * 1.45), orangeMetal);
  linkRight.rotation.z = Math.PI + 0.72;
  const sparkCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), warmGold);
  groupTwistB.add(linkLeft, linkRight, sparkCore);

  // ==================== 8. OUTRO: DUAL ORBIT RINGS + ANT vs ANTX DUEL (38.55 - 43.00s) ====================
  const groupOutro = new THREE.Group();
  scene.add(groupOutro);
  const outroTorus1 = new THREE.Mesh(new THREE.TorusGeometry(1.86, 0.038, 20, 96), purpleMetal);
  const outroTorus2 = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.022, 16, 96), orangeMetal);
  const duelIngot = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.30, 0.14), orangeMetal);
  const duelCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), violetCrystal);
  groupOutro.add(outroTorus1, outroTorus2, duelIngot, duelCrystal);

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const mix = (a, b, u) => a + (b - a) * u;
  const easeOut3 = u => 1 - Math.pow(1 - clamp(u), 3);
  const easeInOut3 = u => {
    const x = clamp(u);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const backOut = u => {
    const c1 = 1.70158, c3 = c1 + 1;
    const x = clamp(u);
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  return {
    renderAt(t, isCream) {
      groupHookA.visible = t < 3.92;
      groupHookB.visible = t >= 3.80 && t < 7.36;
      groupPivot.visible = t >= 7.35 && t < 10.35;
      groupNasdaq.visible = t >= 10.30 && t < 16.08;
      groupCrypto.visible = t >= 16.02 && t < 20.98;
      groupVaultChain.visible = t >= 20.92 && t < 28.82;
      groupMirror.visible = t >= 28.78 && t < 33.18;
      groupTwistA.visible = t >= 33.12 && t < 36.14;
      groupTwistB.visible = t >= 36.14 && t < 38.58;
      groupOutro.visible = t >= 38.52;

      // Update continuous bokeh particle drift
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
      bokehMat.opacity = isCream ? 0.15 : 0.30;
      bokehMat.size = isCream ? 0.30 : 0.46;

      // Continuous subtle camera breathing drift
      const driftX = Math.sin(t * 0.85) * 0.08;
      const driftY = Math.cos(t * 0.65) * 0.06;
      const driftZ = Math.sin(t * 0.50) * 0.08;

      camera.fov = 42;
      camera.position.set(driftX, driftY, 7.6 + driftZ);
      camera.lookAt(driftX * 0.25, driftY * 0.25, 0);

      // ---- 1A. HOOK MONOLITH ZOOM-IN (0.00 - 3.85s) ----
      if (groupHookA.visible) {
        const u = easeOut3(t / 2.4);
        const exitU = easeInOut3((t - 3.45) / 0.45);
        camera.position.set(
          mix(-0.45, 0.15, u) + driftX,
          mix(-0.25, 0.05, u) + driftY,
          mix(9.4, 6.7, u) + driftZ
        );
        camera.lookAt(0, -0.08, 0);

        groupHookA.position.set(mix(-0.2, -0.1, u) - exitU * 3.8, -0.12 + Math.sin(t * 2.0) * 0.04, 0);
        groupHookA.rotation.set(mix(0.22, 0.08, u), mix(-0.65, 0.32, u) + t * 0.18, 0.04);
        groupHookA.scale.setScalar(mix(0.76, 1.04, u) * (1 - exitU * 0.25));

        hookRing1.rotation.z = t * 0.95;
        hookRing2.rotation.z = -t * 0.72;
        hookBars.forEach((b, i) => {
          const bu = backOut((t - (0.35 + i * 0.18)) / 0.65);
          b.mesh.scale.y = Math.max(0.01, bu);
          b.mesh.position.y = -1.35 + (b.h * Math.max(0.01, bu)) / 2;
        });
      }

      // ---- 1B. WALLET & COIN SWEEP (3.85 - 7.35s) ----
      if (groupHookB.visible) {
        const u = easeOut3((t - 3.85) / 0.85);
        const coinU = backOut((t - 4.75) / 0.75);
        camera.position.set(mix(0.85, 0, u) + driftX, mix(-0.15, 0.05, u) + driftY, mix(8.9, 7.6, u) + driftZ);
        camera.lookAt(0, 0.05, 0);

        groupHookB.position.set(mix(2.6, -0.18, u), 0.14 + Math.sin(t * 2.1) * 0.045, 0);
        groupHookB.rotation.set(0.14, mix(0.75, -0.24, u) + Math.sin(t * 1.1) * 0.06, -0.08);
        groupHookB.scale.setScalar(mix(0.74, 0.88, u));

        hookCoin.scale.setScalar(Math.max(0.001, coinU));
        hookCoin.rotation.y = (t - 4.75) * 2.1;
        hookCoin.position.y = 0.42 + Math.sin(t * 3.0) * 0.08;
      }

      // ---- 2. PIVOT RINGS (7.35 - 10.35s) ----
      if (groupPivot.visible) {
        const u = (t - 7.35) / 3.0;
        camera.position.set(driftX, driftY, mix(8.2, 6.8, easeOut3(u)));
        camera.lookAt(0, 0, 0);
        pivRing1.rotation.set(0.82 + u * 0.55, u * 0.9, 0.25);
        pivRing2.rotation.set(-0.62, -u * 0.75, 0.55);
      }

      // ---- 3. NASDAQ ANT PLAQUE (10.35 - 16.05s) ----
      if (groupNasdaq.visible) {
        const enter = easeOut3((t - 10.35) / 0.95);
        const punch = easeOut3((t - 13.78) / 0.85);
        camera.position.set(
          mix(-1.05, 0.14, enter) + driftX,
          mix(-0.35, 0.08, enter) + driftY,
          mix(9.0, 8.15, enter) - punch * 0.50 + driftZ
        );
        camera.lookAt(0, 0.02, 0);

        plaqueGroup.position.set(0, mix(-0.60, 0.08, enter) + Math.sin(t * 1.7) * 0.04, 0);
        plaqueGroup.rotation.set(
          mix(0.30, 0.08, enter) - punch * 0.05,
          mix(-0.68, 0.14, enter) + Math.sin((t - 10.35) * 0.95) * 0.13,
          mix(-0.08, -0.02, enter)
        );
        plaqueGroup.scale.setScalar(mix(0.70, 0.88, enter) + punch * 0.05);

        nasdaqPillars.forEach(p => {
          const pu = backOut((t - (10.65 + p.idx * 0.12)) / 0.65);
          p.mesh.scale.y = Math.max(0.01, pu);
          p.mesh.position.y = -1.25 + (p.h * Math.max(0.01, pu)) / 2;
        });
      }

      // ---- 4. CRYPTO ANTX CRYSTAL (16.05 - 20.95s) ----
      if (groupCrypto.visible) {
        const enter = easeOut3((t - 16.05) / 0.9);
        const dt = t - 16.05;
        camera.position.set(
          mix(0.9, -0.15, enter) + driftX,
          mix(0.25, 0.12, enter) + driftY,
          mix(8.8, 6.75, enter) + driftZ
        );
        camera.lookAt(0, 0.12, 0);

        groupCrypto.position.set(0, 0.25 + Math.sin(dt * 1.9) * 0.05, 0);
        tokenBody.rotation.set(0.14 * Math.sin(dt * 1.2), dt * 1.15 - 0.4, 0.06 * Math.cos(dt));
        tokenBody.scale.setScalar(mix(0.55, 1.02, enter));

        cryptoRing1.rotation.set(1.08 + dt * 0.32, dt * 0.65, 0.2);
        cryptoRing2.rotation.set(-0.88 - dt * 0.22, -dt * 0.55, 0.4);

        orbitCubes.forEach((cube, i) => {
          const a = dt * 0.95 + (i / 6) * Math.PI * 2;
          cube.position.set(Math.cos(a) * 1.92, Math.sin(a * 1.5) * 0.55, Math.sin(a) * 1.42);
          cube.rotation.set(dt * 1.4 + i, dt * 1.1, 0);
        });
      }

      // ---- 5. 3D VAULT -> BLOCKCHAIN PULL-BACK (20.95 - 28.80s) ----
      if (groupVaultChain.visible) {
        const dt = t - 20.95;
        // Start tight on Custodian Vault, lock wheel spins shut at 22.8 - 24.8s,
        // then DRAMATIC camera pull-back at 25.2 - 28.2s revealing the 1:1 conduit & blockchain!
        const lockSpin = easeInOut3((t - 22.65) / 1.85);
        const pull = easeInOut3((t - 25.10) / 2.85);

        camera.position.set(
          mix(0.45, 0.0, pull) + driftX * 1.2,
          mix(-1.58, 0.05, pull) + driftY * 1.1,
          mix(3.65, 9.65, pull) + driftZ * 1.4
        );
        camera.lookAt(driftX * 0.25, mix(-1.68, 0.05, pull) + driftY * 0.25, 0);

        vaultGroup.rotation.y = mix(-0.32, 0.18, pull) + Math.sin(dt * 0.8) * 0.04;
        wheelGroup.rotation.z = -lockSpin * Math.PI * 1.5;
        innerIngot.rotation.y = Math.sin(dt * 1.5) * 0.22;

        gateGroup.rotation.y = dt * 0.95;
        gateRing1.rotation.z = dt * 1.3;
        gatePrism.rotation.x = dt * 1.4;
        gatePrism.rotation.y = dt * 1.1;

        chainTopGroup.rotation.y = dt * 0.62;
        chainInner.rotation.x = -dt * 1.1;
        chainNodes.forEach((n, i) => { n.rotation.set(dt + i, dt * 1.2, 0); });

        // Light packets surging upward 1:1
        const p1 = (dt * 1.25) % 1;
        mintPacket1.position.set(0, mix(-1.45, -0.08, p1), mix(0.1, 0, p1));
        const p2 = (dt * 1.25 + 0.5) % 1;
        mintPacket2.position.set(0, mix(0.12, 1.65, p2), mix(0, -0.15, p2));
      }

      // ---- 6. MIRROR PRICE RIBBONS & FRACTIONAL COINS (28.80 - 33.15s) ----
      if (groupMirror.visible) {
        const dt = t - 28.80;
        const enter = easeOut3(dt / 0.85);
        const splitU = backOut((t - 31.05) / 0.75);

        camera.position.set(mix(-0.6, 0.2, enter) + driftX, 0.05 + driftY, mix(8.5, 7.2, enter) + driftZ);
        camera.lookAt(0, 0, 0);

        groupMirror.rotation.set(0.12, mix(-0.45, 0.16, enter) + Math.sin(dt * 0.9) * 0.08, 0);
        groupMirror.position.y = 0.26 + Math.sin(dt * 1.8) * 0.04;

        // Animated leading spheres sliding smoothly along both identical curves
        const prog = clamp(0.18 + easeOut3(dt / 2.2) * 0.82);
        const pt = priceCurve.getPoint(prog);
        leadStock.position.set(pt.x, pt.y + 0.14, pt.z + 0.15);
        leadToken.position.set(pt.x, pt.y - 0.14, pt.z - 0.15);
        syncBridge.position.set(pt.x, pt.y, pt.z);
        syncBridge.rotation.x = 0.65;

        // Fractional mini-coins pop cleanly between curves & bottom text on "modal kecil"
        miniCoins.forEach((mc, i) => {
          const cu = backOut((t - (31.05 + i * 0.08)) / 0.55);
          mc.scale.setScalar(Math.max(0.001, cu));
          const x = -1.18 + i * 0.47;
          const y = -0.82 + Math.sin(dt * 3.2 + i * 0.9) * 0.07;
          mc.position.set(x, mix(-1.35, y, Math.min(1, Math.max(0, splitU))), 0.42);
          mc.rotation.y = dt * 2.2 + i * 0.6;
        });
      }

      // ---- 7A. BALLOT CUBE (33.15 - 36.14s) ----
      if (groupTwistA.visible) {
        const dt = t - 33.15;
        const hit = easeOut3((t - 34.55) / 0.6);
        groupTwistA.position.set(0, -0.15 - hit * 0.35, -1.2);
        groupTwistA.rotation.set(0.35 + dt * 0.55, 0.45 + dt * 0.72, hit * 0.45);
        groupTwistA.scale.setScalar(mix(0.95, 0.72, hit));
      }

      // ---- 7B. SPLIT CHAIN RISK (36.14 - 38.55s) ----
      if (groupTwistB.visible) {
        const dt = t - 36.14;
        const split = easeOut3(dt / 0.95);
        camera.position.set(driftX, 0.1 + driftY, mix(8.1, 6.7, split) + driftZ);
        camera.lookAt(0, 0.1, 0);

        groupTwistB.position.set(0, 0.25 + Math.sin(dt * 2.4) * 0.04, 0);
        groupTwistB.rotation.set(0.22, Math.sin(dt * 1.1) * 0.28, 0);
        linkLeft.position.set(mix(-0.28, -0.68, split), 0.12 * split, 0);
        linkRight.position.set(mix(0.28, 0.68, split), -0.12 * split, 0);
        sparkCore.rotation.set(dt * 3.0, dt * 2.4, 0);
        sparkCore.scale.setScalar(0.85 + Math.sin(dt * 9.0) * 0.18);
      }

      // ---- 8. OUTRO DUAL HALO RINGS + ANT vs ANTX DUEL (38.55 - 43.00s) ----
      if (groupOutro.visible) {
        const dt = t - 38.55;
        const u = clamp(dt / 4.45);
        camera.position.set(driftX, driftY, mix(8.6, 7.6, easeOut3(dt / 1.4)) + driftZ);
        camera.lookAt(0, 0, 0);

        groupOutro.position.set(0, 0.24 + Math.sin(dt * 1.4) * 0.035, 0.1);
        groupOutro.scale.setScalar(0.84);
        outroTorus1.rotation.set(0.75 + u * 0.45, u * 0.85, 0.2);
        outroTorus2.rotation.set(-0.55, -u * 0.75, 0.4);

        const a = dt * 0.95;
        duelIngot.position.set(Math.cos(a) * 1.85, Math.sin(a) * 0.52, Math.sin(a) * 1.1);
        duelIngot.rotation.set(0.3, dt * 1.6, 0.15);
        duelCrystal.position.set(Math.cos(a + Math.PI) * 1.85, Math.sin(a + Math.PI) * 0.52, Math.sin(a + Math.PI) * 1.1);
        duelCrystal.rotation.set(dt * 1.4, dt * 1.9, 0);
      }

      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
  };
}
