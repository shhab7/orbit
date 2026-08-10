/* ==========================================================================
   ORBIT — Typewriter Effect
   ========================================================================== */

export function initTypewriter() {
  const el = document.querySelector('[data-typewriter]');
  if (!el) return;

  const text = el.textContent.trim();
  el.textContent = '';
  el.setAttribute('aria-label', text);

  const cursor = document.createElement('span');
  cursor.className = 'typewriter-cursor';
  cursor.textContent = '_';
  cursor.style.animation = 'blink-cursor 1s step-end infinite';

  let i = 0;
  function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      el.appendChild(cursor);
      i++;
      setTimeout(type, 14);
    } else {
      cursor.remove();
    }
  }
  type();
}
