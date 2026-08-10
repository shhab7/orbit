/* ==========================================================================
   ORBIT — Satellites (ISS + generic constellation)
   ========================================================================== */

import * as THREE from 'three';

function makeSatelliteMesh(color) {
  const group = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.12, 0.24),
    new THREE.MeshBasicMaterial({ color: 0xd0d0d8 })
  );
  group.add(body);

  const panelGeo = new THREE.PlaneGeometry(0.4, 0.14);
  const panelMat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
  const panelL = new THREE.Mesh(panelGeo, panelMat);
  panelL.position.x = -0.34;
  const panelR = new THREE.Mesh(panelGeo, panelMat);
  panelR.position.x = 0.34;
  group.add(panelL, panelR);

  return group;
}

export function createSatellites() {
  const group = new THREE.Group();
  const satellites = [];

  const configs = [
    { radius: 7.0, speed: 0.18, inclination: 0.3, color: 0x00f5d4, name: 'ISS', audience: 'journalist' },
    { radius: 8.2, speed: -0.12, inclination: 0.9, color: 0xd4af37, name: 'STARLINK-1', audience: 'educator' },
    { radius: 9.0, speed: 0.09, inclination: 1.4, color: 0xf15bb5, name: 'STARLINK-2', audience: 'agency' },
  ];

  for (const cfg of configs) {
    const mesh = makeSatelliteMesh(cfg.color);
    mesh.userData.targetScale = 1;
    group.add(mesh);
    satellites.push({ mesh, angle: Math.random() * Math.PI * 2, ...cfg });
  }

  /** Scale up the satellite matching the selected audience so the whole
   *  scene visibly responds to the homepage's audience picker. */
  function setAudienceFocus(audience) {
    for (const sat of satellites) {
      sat.mesh.userData.targetScale = sat.audience === audience ? 2.2 : 1;
    }
  }

  function update(delta) {
    for (const sat of satellites) {
      sat.angle += delta * sat.speed * 0.3;
      const x = Math.cos(sat.angle) * sat.radius;
      const z = Math.sin(sat.angle) * sat.radius;
      const y = Math.sin(sat.inclination) * z * 0.5;
      sat.mesh.position.set(x, y, z * Math.cos(sat.inclination));
      sat.mesh.lookAt(0, 0, 0);

      const target = sat.mesh.userData.targetScale;
      const current = sat.mesh.scale.x;
      const next = current + (target - current) * Math.min(delta * 4, 1);
      sat.mesh.scale.setScalar(next);
    }
  }

  return { group, satellites, setAudienceFocus, update };
}
