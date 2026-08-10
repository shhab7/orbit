/* ==========================================================================
   ORBIT — Countdown Flip Clock
   ========================================================================== */

export function initCountdown(targetDate) {
  const dEl = document.querySelector('[data-cd-days]');
  const hEl = document.querySelector('[data-cd-hours]');
  const mEl = document.querySelector('[data-cd-minutes]');
  const sEl = document.querySelector('[data-cd-seconds]');
  if (!dEl) return;

  const target = new Date(targetDate).getTime();

  function tick() {
    const diff = Math.max(target - Date.now(), 0);
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff / 3600000) % 24);
    const m = Math.floor((diff / 60000) % 60);
    const s = Math.floor((diff / 1000) % 60);
    dEl.textContent = String(d).padStart(2, '0');
    hEl.textContent = String(h).padStart(2, '0');
    mEl.textContent = String(m).padStart(2, '0');
    sEl.textContent = String(s).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);
}
