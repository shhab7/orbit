/* ==========================================================================
   ORBIT — Funding Chart (Canvas 2D bar chart, animated on scroll into view)
   ========================================================================== */

export function initFundingChart() {
  const canvas = document.getElementById('funding-chart');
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

  const data = [
    { label: 'Aug', value: 210 },
    { label: 'Sep', value: 340 },
    { label: 'Oct', value: 180 },
    { label: 'Nov', value: 460 },
    { label: 'Dec', value: 390 },
    { label: 'Jan', value: 520 },
  ];
  const max = Math.max(...data.map((d) => d.value));

  function draw(progress) {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const barWidth = w / data.length * 0.5;
    const gap = w / data.length;

    data.forEach((d, i) => {
      const targetHeight = (d.value / max) * (h - 40);
      const barHeight = targetHeight * progress;
      const x = gap * i + (gap - barWidth) / 2;
      const y = h - 24 - barHeight;

      const gradient = ctx.createLinearGradient(0, y, 0, h - 24);
      gradient.addColorStop(0, '#f4d03f');
      gradient.addColorStop(1, '#b8860b');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, 6);
      ctx.fill();

      ctx.fillStyle = '#606070';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(d.label, x + barWidth / 2, h - 8);

      if (progress > 0.9) {
        ctx.fillStyle = '#f0f0f5';
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText(`$${d.value}M`, x + barWidth / 2, y - 8);
      }
    });
  }

  draw(0);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const duration = 1200;
      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        draw(1 - Math.pow(1 - progress, 3));
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.3 });

  observer.observe(canvas);
}
