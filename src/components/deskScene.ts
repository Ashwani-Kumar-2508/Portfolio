import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Draw the editor once so its lettering stays attached to the screen at every angle.
function editorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 600;
  const ctx = canvas.getContext('2d')!;
  const background = ctx.createLinearGradient(0, 0, 920, 600);
  background.addColorStop(0, '#172944');
  background.addColorStop(1, '#081329');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 1024, 600);
  ctx.fillStyle = '#263954';
  ctx.fillRect(0, 0, 1024, 65);
  ['#ff867c', '#ffcd86', '#54eab5'].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(37 + i * 38, 33, 11, 0, Math.PI * 2);
    ctx.fill();
  });
  const mint = '#56f7db', blue = '#99caff', purple = '#d3a3ff', cream = '#ffce90';
  ctx.font = 'bold 28px monospace';
  ctx.fillStyle = '#c4d8ed';
  ctx.fillText('ashwani.ts', 425, 44);
  ctx.font = 'bold 44px monospace';
  const lines = [
    [[purple, 'const '], [mint, 'developer'], [blue, ' = {']],
    [[blue, '  name: '], [cream, '"Ashwani Kumar"'], [blue, ',']],
    [[blue, '  builds: ['], [cream, '"Web", "Android"'], [blue, ']']],
    [[blue, '};']],
    [],
    [[mint, 'build'], [blue, '(developer);']]
  ];
  lines.forEach((line, i) => {
    const y = 144 + i * 70;
    ctx.fillStyle = '#6683a1';
    ctx.fillText(String(i + 1), 38, y);
    let x = 116;
    for (const [color, token] of line) {
      ctx.fillStyle = color;
      ctx.fillText(token, x, y);
      x += ctx.measureText(token).width;
    }
  });
  ctx.fillStyle = mint;
  ctx.fillRect(569, 459, 9, 45);
  ctx.fillRect(0, 570, 1024, 30);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}

export function createDesk() {
  const desk = new T.Group();
  const paint = (color: number, metalness = 0.1) =>
    new T.MeshStandardMaterial({ color, metalness, roughness: 0.46 });
  const navy = paint(0x263957), ink = paint(0x0c192b), porcelain = paint(0xf5f2dd);
  const silver = paint(0x93acc9, 0.55), teal = paint(0x16baa9), orange = paint(0xff7936);
  const glow = new T.MeshBasicMaterial({ color: 0x75ffe3 });
  const texture = editorTexture();

  function put(geometry: T.BufferGeometry, material: T.Material, x: number, y: number, z: number) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    desk.add(mesh);
    return mesh;
  }
  const box = (m: T.Material, x: number, y: number, z: number, w: number, h: number, d: number, r = 0.04) =>
    put(new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z);
  const cylinder = (m: T.Material, x: number, y: number, z: number, top: number, base: number, h: number) =>
    put(new T.CylinderGeometry(top, base, h, 40), m, x, y, z);

  // Soft contact shadows keep the desk objects grounded at all camera angles.
  const falloff = document.createElement('canvas');
  falloff.width = falloff.height = 128;
  const brush = falloff.getContext('2d')!;
  const gradient = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, '#fff');
  gradient.addColorStop(0.45, '#ffffff99');
  gradient.addColorStop(1, '#ffffff00');
  brush.fillStyle = gradient;
  brush.fillRect(0, 0, 128, 128);
  const blur = new T.CanvasTexture(falloff);
  const shadow = new T.MeshBasicMaterial({
    map: blur, transparent: true, color: 0x000719, depthWrite: false, opacity: 0.9
  });
  function contact(x: number, y: number, z: number, width: number, depth: number) {
    const spot = put(new T.PlaneGeometry(width, depth), shadow, x, y, z);
    spot.rotation.x = -Math.PI / 2;
    spot.castShadow = false;
  }
  contact(-2.49, 0.006, 0.9, 1.6, 1.5);
  contact(-2.57, 0.006, -0.75, 1.8, 1.94);
  contact(0, 0.006, -0.78, 3.1, 1.96);
  contact(2.64, 0.006, -0.8, 1.52, 1.64);
  contact(1.73, 0.044, 0.78, 1, 1.24);
  contact(-0.23, 0.044, 0.86, 3.88, 1.83);

  // Beveled desktop with an inset light strip and a recessed keyboard mat.
  box(ink, 0, -0.28, 0, 6.64, 0.19, 3.64, 0.09);
  box(glow, 0, -0.19, 0, 6.66, 0.04, 3.66);
  box(navy, 0, -0.09, 0, 6.7, 0.18, 3.7, 0.09);
  box(ink, 0.26, 0.02, 0.82, 4.12, 0.04, 1.61);

  // Display, stand and power indicator.
  box(silver, 0, 0.07, -0.78, 1.54, 0.14, 0.77, 0.07);
  box(navy, 0, 0.53, -0.89, 0.44, 0.82, 0.24);
  box(silver, 0, 1.98, -0.92, 4.03, 2.48, 0.24, 0.12);
  box(ink, 0, 1.98, -0.85, 4.02, 2.47, 0.23, 0.11);
  put(new T.PlaneGeometry(3.8, 2.22),
    new T.MeshBasicMaterial({ map: texture, toneMapped: false }), 0, 2, -0.73);
  box(glow, 0, 0.81, -0.73, 0.19, 0.025, 0.01);

  // Keycaps share a single draw call.
  box(silver, -0.23, 0.125, 0.86, 2.78, 0.16, 1.1, 0.07);
  box(ink, -0.23, 0.201, 0.86, 2.69, 0.05, 1.02);
  const keys = new T.InstancedMesh(new RoundedBoxGeometry(0.2, 0.12, 0.21, 1, 0.025), paint(0xffffff), 48);
  const transform = new T.Matrix4();
  let count = 0;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 12; col++) {
      if (row === 3 && col >= 3 && col <= 8) continue;
      keys.setMatrixAt(count, transform.makeTranslation(col * 0.22 - 1.44, 0.27, row * 0.245 + 0.49));
      const color = row + col === 0 ? orange : col === 11 ? teal : row === 3 || col === 0 ? navy : porcelain;
      keys.setColorAt(count++, color.color);
    }
  }
  keys.count = count;
  keys.castShadow = true;
  desk.add(keys);
  box(teal, -0.23, 0.27, 1.225, 1.295, 0.12, 0.21);
  const mouse = put(new T.SphereGeometry(1, 24, 16), porcelain, 1.73, 0.115, 0.78);
  mouse.scale.set(0.27, 0.18, 0.4);
  box(ink, 1.73, 0.29, 0.64, 0.047, 0.04, 0.14);

  // Succulent and a stack of notebooks.
  [teal, orange].forEach((cover, i) => {
    const y = i * 0.16, angle = i === 0 ? 0.1 : -0.1;
    for (const offset of [0.014, 0.146]) {
      box(cover, -2.57, y + offset, -0.75, 1.1, 0.028, 1.25).rotation.y = angle;
    }
    box(porcelain, -2.57, y + 0.08, -0.75, 1.05, 0.11, 1.2).rotation.y = angle;
  });
  cylinder(porcelain, -2.58, 0.65, -0.77, 0.421, 0.32, 0.66);
  cylinder(ink, -2.58, 0.98, -0.77, 0.38, 0.38, 0.012);
  const greens = [paint(0x48b56f), paint(0x15896a), paint(0x9fce54)];
  const leaf = new T.SphereGeometry(1, 16, 12);
  for (let i = 0; i < 15; i++) {
    const angle = i * 2.4, spread = i / 15;
    const axis = new T.Vector3(Math.cos(angle) * spread, 1.15 - spread * 0.86, Math.sin(angle) * spread);
    const blade = put(leaf, greens[i % 3], -2.58 + axis.x * 0.46, 0.98 + axis.y * 0.48, -0.77 + axis.z * 0.46);
    blade.scale.set(0.156, axis.length() * 0.55, 0.062);
    blade.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), axis.normalize());
  }

  // Coffee, coaster and handle.
  cylinder(ink, -2.49, 0.04, 0.9, 0.47, 0.47, 0.08);
  cylinder(orange, -2.49, 0.41, 0.9, 0.347, 0.305, 0.66);
  cylinder(paint(0x341608), -2.49, 0.742, 0.9, 0.304, 0.304, 0.01);
  put(new T.TorusGeometry(0.326, 0.024, 10, 40), orange, -2.49, 0.74, 0.9).rotation.x = Math.PI / 2;
  put(new T.TorusGeometry(0.185, 0.054, 10, 28), orange, -2.83, 0.42, 0.9);

  // Articulated desk light.
  cylinder(ink, 2.64, 0.07, -0.8, 0.46, 0.5, 0.14);
  cylinder(teal, 2.64, 0.15, -0.8, 0.37, 0.42, 0.06);
  const joints = [new T.Vector3(2.64, 0.18, -0.8), new T.Vector3(3.17, 1.92, -0.8), new T.Vector3(2.56, 2.93, -0.23)];
  for (let i = 1; i < joints.length; i++) {
    const delta = joints[i].clone().sub(joints[i - 1]);
    const mid = joints[i - 1].clone().addScaledVector(delta, 0.5);
    const arm = cylinder(silver, mid.x, mid.y, mid.z, 0.058, 0.058, delta.length());
    arm.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
    put(leaf, teal, joints[i].x, joints[i].y, joints[i].z).scale.setScalar(0.124);
  }
  const shade = cylinder(teal, 2.5, 2.68, -0.12, 0.2, 0.47, 0.52);
  shade.rotation.set(-0.94, 0, -0.26);
  const bulb = cylinder(new T.MeshBasicMaterial({ color: 0xffebae }), 2.428, 2.52, 0.098, 0.45, 0.45, 0.05);
  bulb.rotation.copy(shade.rotation);
  const halo = new T.Sprite(new T.SpriteMaterial({
    map: blur, color: 0xffb357, transparent: true, opacity: 0.45,
    blending: T.AdditiveBlending, depthWrite: false
  }));
  halo.position.set(2.38, 2.43, 0.24);
  halo.scale.setScalar(1.56);
  desk.add(halo);
  const light = new T.PointLight(0xffb367, 9, 4);
  light.position.set(2.31, 2.25, 0.31);
  desk.add(light);

  function dispose() {
    const resources = new Set<T.BufferGeometry | T.Material>();
    desk.traverse(child => {
      if (child instanceof T.Mesh) {
        resources.add(child.geometry);
        resources.add(child.material);
      }
    });
    resources.forEach(item => item.dispose());
    keys.dispose();
    texture.dispose();
    halo.material.dispose();
    blur.dispose();
  }
  return { desk, dispose };
}
