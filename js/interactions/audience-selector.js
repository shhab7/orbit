/* ==========================================================================
   ORBIT — Audience Selector Interaction
   Dispatches 'orbit:audience-change' so the Three.js scene (main-three.js)
   can highlight the matching orbital ring and satellite. Falls back
   gracefully wherever the 3D canvas isn't present.
   ========================================================================== */

export function initAudienceSelector() {
  const cards = document.querySelectorAll('[data-audience]');
  if (!cards.length) return;

  function focus(audience) {
    cards.forEach((c) => c.classList.toggle('is-active', c.getAttribute('data-audience') === audience));
    window.dispatchEvent(new CustomEvent('orbit:audience-change', { detail: audience }));
  }

  function clear() {
    cards.forEach((c) => c.classList.remove('is-active'));
    window.dispatchEvent(new CustomEvent('orbit:audience-change', { detail: null }));
  }

  cards.forEach((card) => {
    const audience = card.getAttribute('data-audience');
    card.addEventListener('mouseenter', () => focus(audience));
    card.addEventListener('focus', () => focus(audience));
    card.addEventListener('click', () => focus(audience));
  });

  const grid = document.querySelector('.audience-grid');
  if (grid) grid.addEventListener('mouseleave', clear);
}
