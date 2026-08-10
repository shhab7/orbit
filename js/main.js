/* ==========================================================================
   ORBIT SPACE SYSTEM PRO — Main Entry
   Import this single module from every HTML page:
   <script type="module" src="js/main.js"></script>
   ========================================================================== */

import { initNavbar } from './interactions/navbar.js';
import { initTabs } from './interactions/tabs.js';
import { initScrollReveal } from './interactions/scroll-reveal.js';
import { initLiveClock, initCounters } from './interactions/live-clock.js';
import { initTypewriter } from './interactions/typewriter.js';
import { initSkyMap } from './interactions/sky-map.js';
import { initFundingChart } from './interactions/funding-chart.js';
import { initAccordion } from './interactions/accordion.js';
import { initForms } from './interactions/forms.js';
import { initAudienceSelector } from './interactions/audience-selector.js';
import { i18n } from './i18n/engine.js';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw/sw.js').catch((err) => {
      console.warn('ORBIT: service worker registration failed (this is expected on file:// or during local dev without HTTPS).', err);
    });
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  initNavbar();
  initTabs();
  initScrollReveal();
  initLiveClock();
  initCounters();
  await i18n.init();
  initTypewriter();
  initSkyMap();
  initFundingChart();
  initAccordion();
  initForms();
  initAudienceSelector();

  // Three.js only runs where a #three-canvas element exists on the page —
  // and is loaded dynamically so pages without the "three" importmap never
  // attempt to resolve it (a static top-level import here would otherwise
  // fail to load main.js entirely on every page without a 3D scene).
  if (document.getElementById('three-canvas')) {
    import('./three/main-three.js')
      .then(({ initThree }) => initThree())
      .catch((err) => console.warn('ORBIT: Three.js scene failed to load.', err));
  }
});
