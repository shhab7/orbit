/* ==========================================================================
   ORBIT — Particle Stream (ambient footer decoration)
   ========================================================================== */

export function initParticleStream() {
  const canvas = document.getElementById('particle-stream');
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

  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.0003 + Math.random() * 0.0006,
    r: 0.5 + Math.random() * 1.2,
  }));

  function tick() {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#d4af37';
    particles.forEach((p) => {
      p.x += p.speed;
      if (p.x > 1) p.x = 0;
      ctx.globalAlpha = 0.3 + Math.sin(p.x * Math.PI) * 0.4;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  tick();
}
