/* ==========================================================================
   ORBIT — Mini Earth Widget (dashboard)
   A smaller, cheaper Three.js scene reusing the same Earth object so the
   dashboard doesn't need to duplicate shader code.
   ========================================================================== */

import * as THREE from 'three';
import { createEarth } from '../three/objects/earth.js';

export function initMiniEarthWidget() {
  const canvas = document.getElementById('widget-earth-canvas');
  if (!canvas) return;

  const rect = canvas.getBoundingClientRect();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, rect.width / rect.height, 0.1, 100);
  camera.position.set(0, 0, 12);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(rect.width, rect.height);

  const earth = createEarth();
  earth.group.scale.setScalar(0.9);
  scene.add(earth.group);

  const clock = new THREE.Clock();
  function tick() {
    earth.update(clock.getDelta());
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  tick();

  window.addEventListener('resize', () => {
    const r = canvas.getBoundingClientRect();
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
    renderer.setSize(r.width, r.height);
  });
}
