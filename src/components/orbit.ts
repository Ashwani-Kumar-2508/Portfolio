import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function mountOrbit(canvas: HTMLCanvasElement, playing: () => boolean, ready: (value: boolean) => void) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.z = 8;
  const generator = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = generator.fromScene(room, 0.035);
  scene.environment = environment.texture;
  scene.environmentIntensity = 1.45;
  generator.dispose();
  room.dispose();

  for (const [x, y, z, color, intensity] of [
    [-3, 5, 4, 0xffffff, 2], [3, 1, -2, 0x30ffde, 6], [-3, -3, 0, 0x5888ff, 4]
  ]) {
    const light = new T.DirectionalLight(color, intensity);
    light.position.set(x, y, z);
    scene.add(light);
  }
  const metal = (color: number, metalness = 0.78) =>
    new T.MeshStandardMaterial({ color, metalness, roughness: 0.22 });
  const mint = metal(0x21dbc1, 0.56);
  const gold = metal(0xff9850);
  const silver = metal(0xc2d6df);
  const orbit = new T.Group();
  scene.add(orbit);
  orbit.add(new T.Mesh(new T.IcosahedronGeometry(0.63), mint));
  const sphere = new T.SphereGeometry(0.135, 32, 24);
  [silver, gold, mint, silver].forEach((material, index) => {
    const radius = 0.93 + index * 0.36;
    const ring = new T.Mesh(new T.TorusGeometry(radius, 0.042, 14, 128), material);
    const satellite = new T.Mesh(sphere, index % 2 ? mint : gold);
    satellite.position.x = radius;
    ring.add(satellite);
    orbit.add(ring);
  });

  let drag = 0, lastX = 0, time = 0, lastFrame = 0;
  const target = new T.Vector2(0.12, -0.1);
  const tilt = target.clone();
  const start = (event: PointerEvent) => {
    canvas.setPointerCapture(event.pointerId);
    lastX = event.clientX;
  };
  const move = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    target.set(2 * (event.clientX - bounds.left) / bounds.width - 1,
      2 * (event.clientY - bounds.top) / bounds.height - 1).clampScalar(-1, 1);
    if (canvas.hasPointerCapture(event.pointerId)) {
      drag += (event.clientX - lastX) * 0.012;
      lastX = event.clientX;
    }
  };
  const reset = () => target.set(0, 0);
  canvas.addEventListener('pointerdown', start);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerleave', reset);
  let dirty = true;
  const resize = () => {
    renderer.setSize(canvas.clientWidth, canvas.clientWidth, false);
    dirty = true;
  };
  resize();
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  function render(now: number) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    if (playing()) time += dt;
    else if (!dirty && tilt.equals(target)) return;
    tilt.lerp(target, 1 - Math.exp(-dt * 8));
    if (tilt.distanceTo(target) < 0.001) tilt.copy(target);
    orbit.position.y = 0.045 * Math.sin(time * 1.5);
    orbit.rotation.set(tilt.y * 0.32, tilt.x * 0.52 + drag, 0);
    orbit.children.forEach((child, i) => {
      child.rotation.set(i * 0.68 + time * 0.21, i * 0.93 + time * 0.13, time * (0.35 + i * 0.08));
    });
    renderer.render(scene, camera);
    dirty = false;
  }
  render(0);
  ready(true);
  const visibility = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? render : null);
  });
  visibility.observe(canvas);
  return () => {
    visibility.disconnect();
    size.disconnect();
    renderer.setAnimationLoop(null);
    canvas.removeEventListener('pointerdown', start);
    canvas.removeEventListener('pointermove', move);
    canvas.removeEventListener('pointerleave', reset);
    orbit.children.forEach(child => { if (child instanceof T.Mesh) child.geometry.dispose(); });
    sphere.dispose();
    [mint, gold, silver, environment, renderer].forEach(resource => resource.dispose());
  };
}
