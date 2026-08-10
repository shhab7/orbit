/* ==========================================================================
   ORBIT — Scene / Camera / Renderer core
   ========================================================================== */

import * as THREE from 'three';

export function createCoreScene(canvas) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0a0f, 0.012);

  const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.set(2.5, 1.2, 13);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  return { scene, camera, renderer };
}

/** Subtle parallax: camera drifts slightly toward the mouse position. */
export function attachMouseParallax(camera) {
  const target = { x: 0, y: 0 };
  window.addEventListener('mousemove', (e) => {
    target.x = (e.clientX / window.innerWidth - 0.5) * 1.2;
    target.y = (e.clientY / window.innerHeight - 0.5) * 0.6;
  });

  function update() {
    camera.position.x += (2.5 + target.x - camera.position.x) * 0.02;
    camera.position.y += (1.2 - target.y - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  }
  return { update };
}
