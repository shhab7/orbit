/* ==========================================================================
   ORBIT — Data Center Charts
   ========================================================================== */

export function initLaunchesChart() {
  const canvas = document.getElementById('launches-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio, 2);
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const data = [
    { y: '2021', v: 145 }, { y: '2022', v: 186 }, { y: '2023', v: 223 },
    { y: '2024', v: 259 }, { y: '2025', v: 298 }, { y: '2026', v: 84 },
  ];
  const max = Math.max(...data.map(d => d.v));
  const w = rect.width, h = rect.height;
  const barW = w / data.length * 0.5;
  const gap = w / data.length;

  data.forEach((d, i) => {
    const bh = (d.v / max) * (h - 30);
    const x = gap * i + (gap - barW) / 2;
    const y = h - 24 - bh;
    const grad = ctx.createLinearGradient(0, y, 0, h - 24);
    grad.addColorStop(0, '#00f5d4'); grad.addColorStop(1, '#0d1b2a');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, bh, 4);
    ctx.fill();
    ctx.fillStyle = '#606070';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(d.y, x + barW / 2, h - 8);
    ctx.fillStyle = '#f0f0f5';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText(d.v, x + barW / 2, y - 6);
  });
}

export function initSectorPie() {
  const canvas = document.getElementById('sector-pie');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio, 2);
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const segments = [
    { label: 'Launch', value: 38, color: '#d4af37' },
    { label: 'Satellites', value: 27, color: '#00f5d4' },
    { label: 'In-Space Mfg', value: 18, color: '#f15bb5' },
    { label: 'Ground Systems', value: 17, color: '#00bbf9' },
  ];
  const total = segments.reduce((s, x) => s + x.value, 0);
  const cx = rect.width / 2, cy = rect.height / 2;
  const outerR = Math.min(cx, cy) - 8;
  const innerR = outerR * 0.6;
  let angle = -Math.PI / 2;

  segments.forEach((seg) => {
    const slice = (seg.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, angle, angle + slice);
    ctx.arc(cx, cy, innerR, angle + slice, angle, true);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    angle += slice;
  });
}
