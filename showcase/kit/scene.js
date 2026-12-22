// shift moves the subject sideways inside a full width canvas, so the scene never ends in a hard edge beside the text.
// One small three.js stage: soft studio light, real shadows, a pixel ratio cap, no render while off screen.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export { THREE };
export function stage(box, { fov = 28, at = [0, 2, 12], look = [0, 0, 0], env = 0.55, sun = [6, 9, 6], power = 2.6, shadow = 14, exposure = 1, shift = 0 } = {}) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 1.5)); r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = exposure; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  box.appendChild(r.domElement); r.domElement.setAttribute("aria-hidden", "true");
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200); camera.position.set(...at);
  const target = new THREE.Vector3(...look);
  scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = env;
  const light = new THREE.DirectionalLight(0xffffff, power); light.position.set(...sun); light.castShadow = true; light.shadow.mapSize.set(2048, 2048); light.shadow.radius = 5; light.shadow.bias = -0.0004; light.shadow.normalBias = 0.03;
  Object.assign(light.shadow.camera, { left: -shadow, right: shadow, top: shadow, bottom: -shadow, near: 0.5, far: 60 }); scene.add(light, light.target);
  const size = () => { const w = box.clientWidth, h = box.clientHeight; r.setSize(w, h); camera.aspect = w / h; camera.fov = w / h < 0.8 ? fov * 1.5 : fov; // stand further back on a phone
    if (shift && innerWidth > 860) camera.setViewOffset(w, h, -shift * w, 0, w, h); else camera.clearViewOffset(); camera.updateProjectionMatrix(); }; size(); addEventListener("resize", size);
  let seen = true; new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(box);
  const api = { r, scene, camera, light, target, draw: null, time: 0 };
  gsap.ticker.add((t) => { if (!seen) return; api.time = t; api.draw?.(t); camera.lookAt(target); r.render(scene, camera); });
  api.mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0, ...o });
  api.mesh = (geo, m, p = [0, 0, 0], parent = scene) => { const x = new THREE.Mesh(geo, m); x.position.set(...p); x.castShadow = x.receiveShadow = true; parent.add(x); return x; };
  api.box = (w, h, d, m, p, parent) => api.mesh(new THREE.BoxGeometry(w, h, d), m, p, parent);
  api.ground = (y = 0, a = 0.22) => { const g = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.ShadowMaterial({ opacity: a })); g.rotation.x = -Math.PI / 2; g.position.y = y; g.receiveShadow = true; scene.add(g); return g; };
  return api;
}
