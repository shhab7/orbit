/* ==========================================================================
   ORBIT — Three.js Entry Point
   Initializes the hero's immersive Earth scene. Mobile gets a lighter
   configuration automatically (see docs/03-three-js-guide.txt).
   ========================================================================== */

import * as THREE from 'three';
import { createCoreScene, attachMouseParallax } from './core/scene.js';
import { createEarth } from './objects/earth.js';
import { createStarfield } from './objects/starfield.js';
import { createSatellites } from './objects/satellites.js';

export function initThree() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;

  const isMobile = window.innerWidth < 768;
  const { scene, camera, renderer } = createCoreScene(canvas);
  const parallax = attachMouseParallax(camera);

  const earth = createEarth();
  scene.add(earth.group);

  const starfield = createStarfield(isMobile ? 5000 : 15000);
  scene.add(starfield.points);

  const satellites = createSatellites();
  if (!isMobile) scene.add(satellites.group);

  // The homepage's audience picker (js/interactions/audience-selector.js)
  // dispatches this event on selection — the 3D scene responds by
  // highlighting the matching orbital ring and satellite.
  window.addEventListener('orbit:audience-change', (e) => {
    earth.setAudienceFocus(e.detail);
    if (!isMobile) satellites.setAudienceFocus(e.detail);
  });

  const clock = new THREE.Clock();
  let rafId = null;
  let isVisible = true;

  function tick() {
    const delta = clock.getDelta();
    earth.update(delta);
    starfield.update(delta);
    if (!isMobile) satellites.update(delta);
    parallax.update();
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(tick);
  }

  function start() { if (!rafId) tick(); }
  function stop() { if (rafId) { cancelAnimationFrame(rafId); rafId = null; } }

  document.addEventListener('visibilitychange', () => {
    isVisible = !document.hidden;
    isVisible ? start() : stop();
  });

  start();
}
