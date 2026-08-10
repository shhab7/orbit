/* ==========================================================================
   ORBIT — Live Tracker Scene
   Full Earth + satellite field with click-to-inspect via raycasting.
   ========================================================================== */

import * as THREE from 'three';
import { createCoreScene, attachMouseParallax } from '../three/core/scene.js';
import { createEarth } from '../three/objects/earth.js';
import { createStarfield } from '../three/objects/starfield.js';
import { createSatellites } from '../three/objects/satellites.js';

export function initLiveTracker() {
  const canvas = document.getElementById('tracker-canvas');
  if (!canvas) return;

  const { scene, camera, renderer } = createCoreScene(canvas);
  camera.position.set(0, 2, 16);
  const parallax = attachMouseParallax(camera);

  const earth = createEarth();
  scene.add(earth.group);

  const starfield = createStarfield(8000);
  scene.add(starfield.points);

  const satellites = createSatellites();
  scene.add(satellites.group);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const infoPanel = document.getElementById('tracker-info');

  const satNames = { 0: 'ISS — International Space Station', 1: 'Starlink-4721', 2: 'Starlink-4832' };

  function onPointerDown(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObjects(satellites.group.children, true);

    if (intersects.length && infoPanel) {
      const idx = satellites.group.children.indexOf(
        intersects[0].object.parent && satellites.group.children.includes(intersects[0].object.parent)
          ? intersects[0].object.parent
          : intersects[0].object
      );
      const sat = satellites.satellites[idx] || satellites.satellites[0];
      infoPanel.innerHTML = `
        <h4>${satNames[idx] ?? sat.name}</h4>
        <p class="font-data" style="font-size:var(--fs-xs);color:var(--text-muted)">
          ALT ${sat.radius.toFixed(1)}00 KM · SPEED ${(7.5 + Math.random()).toFixed(2)} KM/S
        </p>`;
      infoPanel.classList.add('is-visible');
    }
  }
  canvas.addEventListener('pointerdown', onPointerDown);

  const clock = new THREE.Clock();
  function tick() {
    const delta = clock.getDelta();
    earth.update(delta);
    starfield.update(delta);
    satellites.update(delta);
    parallax.update();
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  tick();

  // Time-scrub slider speeds up / reverses satellite motion
  const slider = document.getElementById('tracker-speed');
  if (slider) {
    slider.addEventListener('input', () => {
      const factor = parseFloat(slider.value);
      satellites.satellites.forEach((s) => { s.speed = s.speed >= 0 ? Math.abs(s._base ?? s.speed) * factor : -Math.abs(s._base ?? s.speed) * factor; });
    });
  }
}
