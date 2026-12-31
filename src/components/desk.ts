import * as T from 'three';
import { createDesk } from './deskScene';

export function mountDesk(canvas: HTMLCanvasElement, ready: (value: boolean) => void) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;

  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  // Only the camera moves, so the light-space shadow map is constant.
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;

  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-4.16, 4.16, 3.47, -3.47, 0.1, 50);
  const { desk, dispose } = createDesk();
  scene.add(desk, new T.HemisphereLight(0xc9e5ff, 0x8291ba, 1.6));
  const key = new T.DirectionalLight(0xffeddd, 2.1);
  key.position.set(-4, 9, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.012;
  key.shadow.bias = -0.00015;
  const rim = new T.DirectionalLight(0x48ffed, 3);
  rim.position.set(2, 3, -5);
  scene.add(key, rim);

  const target = new T.Vector2();
  const tilt = target.clone();
  let frame = 0;
  let last = 0;
  function draw(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    tilt.lerp(target, 1 - Math.exp(-9 * dt));
    if (tilt.distanceTo(target) < 0.001) tilt.copy(target);
    const yaw = 0.42 + tilt.x * 0.31;
    camera.position.set(Math.sin(yaw) * 14, 7.9 - tilt.y * 2, Math.cos(yaw) * 14);
    camera.lookAt(0, 1.34, 0);
    renderer.render(scene, camera);
    // Stop rendering as soon as the view settles.
    frame = tilt.equals(target) ? 0 : requestAnimationFrame(draw);
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const move = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    target.set(2 * (event.clientX - bounds.left) / bounds.width - 1,
      2 * (event.clientY - bounds.top) / bounds.height - 1).clampScalar(-1, 1);
    schedule();
  };
  const reset = () => {
    target.set(0, 0);
    schedule();
  };
  const resize = () => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    schedule();
  };
  const lost = () => ready(false);
  const restored = () => { renderer.shadowMap.needsUpdate = true; resize(); ready(true); };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerleave', reset);
  canvas.addEventListener('pointercancel', reset);
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  resize();
  ready(true);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    canvas.removeEventListener('pointermove', move);
    canvas.removeEventListener('pointerleave', reset);
    canvas.removeEventListener('pointercancel', reset);
    canvas.removeEventListener('webglcontextlost', lost);
    canvas.removeEventListener('webglcontextrestored', restored);
    key.shadow.dispose();
    dispose();
    renderer.dispose();
  };
}
