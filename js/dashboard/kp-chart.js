/* ==========================================================================
   ORBIT — Kp-Index Space Weather Chart
   ========================================================================== */

export function initKpChart() {
  const canvas = document.getElementById('kp-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio, 2);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const values = [2, 3, 2, 4, 5, 3, 2, 4];

  function draw() {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const stepX = w / (values.length - 1);
    const maxVal = 9;

    // Threshold band (storm level >= 5)
    ctx.fillStyle = 'rgba(255,51,102,0.08)';
    const stormY = h - (5 / maxVal) * h;
    ctx.fillRect(0, 0, w, stormY);

    ctx.beginPath();
    values.forEach((v, i) => {
      const x = i * stepX;
      const y = h - (v / maxVal) * h;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#00f5d4';
    ctx.lineWidth = 2;
    ctx.stroke();

    values.forEach((v, i) => {
      const x = i * stepX;
      const y = h - (v / maxVal) * h;
      ctx.fillStyle = v >= 5 ? '#ff3366' : '#00f5d4';
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  draw();
}
