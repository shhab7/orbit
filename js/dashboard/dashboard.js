/* ==========================================================================
   ORBIT — Dashboard Entry Point
   Loaded in addition to js/main.js, only on dashboard.html
   ========================================================================== */

import { initMiniEarthWidget } from './mini-earth-widget.js';
import { initKpChart } from './kp-chart.js';
import { initParticleStream } from './particle-stream.js';

function initMET() {
  const el = document.querySelector('[data-met-clock]');
  if (!el) return;
  const missionStart = new Date('2026-01-01T00:00:00Z').getTime();

  function tick() {
    const elapsed = Date.now() - missionStart;
    const d = Math.floor(elapsed / 86400000);
    const h = String(Math.floor((elapsed / 3600000) % 24)).padStart(2, '0');
    const m = String(Math.floor((elapsed / 60000) % 60)).padStart(2, '0');
    const s = String(Math.floor((elapsed / 1000) % 60)).padStart(2, '0');
    el.textContent = `${d}d ${h}:${m}:${s}`;
  }
  tick();
  setInterval(tick, 1000);
}

function initISSCoords() {
  const el = document.querySelector('[data-iss-coords]');
  if (!el) return;
  let lat = 12.4, lon = -34.2;
  function tick() {
    lat += Math.sin(Date.now() / 4000) * 0.4;
    lon += 0.6;
    if (lon > 180) lon -= 360;
    el.textContent = `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
  }
  tick();
  setInterval(tick, 1500);
}

document.addEventListener('DOMContentLoaded', () => {
  initMET();
  initISSCoords();
  initMiniEarthWidget();
  initKpChart();
  initParticleStream();
});
