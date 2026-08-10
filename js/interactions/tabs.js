/* ==========================================================================
   ORBIT — Category Tabs
   Swaps the featured content grid's data-category cards in/out based on
   the active tab. Content itself lives in the HTML (data-category attrs),
   so no fetch/build step is required.
   ========================================================================== */

export function initTabs() {
  const tabGroups = document.querySelectorAll('[data-tabs]');

  tabGroups.forEach((group) => {
    const buttons = group.querySelectorAll('.tab-btn');
    const targetSelector = group.getAttribute('data-tabs-target');
    const panels = targetSelector ? document.querySelectorAll(`${targetSelector} [data-category]`) : [];

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        const category = btn.getAttribute('data-tab');
        panels.forEach((panel) => {
          const match = panel.getAttribute('data-category') === category;
          panel.style.display = match ? '' : 'none';
        });
      });
    });
  });
}
