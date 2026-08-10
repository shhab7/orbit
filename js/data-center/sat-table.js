/* ==========================================================================
   ORBIT — Sortable Satellite Table
   ========================================================================== */

export function initSatTable() {
  const table = document.getElementById('sat-table');
  const search = document.getElementById('sat-table-search');
  if (!table) return;

  const tbody = table.querySelector('tbody');
  const rows = Array.from(tbody.querySelectorAll('tr'));

  table.querySelectorAll('th[data-sort]').forEach((th, colIndex) => {
    let asc = true;
    th.style.cursor = 'pointer';
    th.addEventListener('click', () => {
      const sorted = rows.slice().sort((a, b) => {
        const av = a.children[colIndex].textContent.trim();
        const bv = b.children[colIndex].textContent.trim();
        const an = parseFloat(av), bn = parseFloat(bv);
        const cmp = !isNaN(an) && !isNaN(bn) ? an - bn : av.localeCompare(bv);
        return asc ? cmp : -cmp;
      });
      asc = !asc;
      sorted.forEach((r) => tbody.appendChild(r));
    });
  });

  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.toLowerCase();
      rows.forEach((r) => {
        r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }
}
