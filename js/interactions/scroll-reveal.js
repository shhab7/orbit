/* ==========================================================================
   ORBIT — Scroll Reveal
   ========================================================================== */

export function initScrollReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 0px 0px' }
  );

  items.forEach((item) => observer.observe(item));

  // Safety net: guarantees content is never stuck invisible (e.g. if an
  // element sits inside a container that's hidden at observe-time).
  setTimeout(() => {
    items.forEach((item) => item.classList.add('is-visible'));
  }, 2500);
}
