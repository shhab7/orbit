/* ==========================================================================
   ORBIT — Sky Map (Canvas 2D)
   Procedural night-sky renderer: stars, constellation lines, and planet
   markers positioned on a simple dome projection. Time slider rotates
   the field to simulate hour-by-hour sky motion.
   ========================================================================== */

export function initSkyMap() {
  const canvas = document.getElementById('sky-map');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const slider = document.getElementById('sky-time-slider');
  const timeLabel = document.getElementById('sky-time-label');

  const dpr = Math.min(window.devicePixelRatio, 2);
  function resize() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // Fixed star field (deterministic pseudo-random)
  const stars = Array.from({ length: 220 }, (_, i) => {
    const seed = i * 12.9898;
    const rand = (n) => (Math.sin(seed + n) * 43758.5453) % 1;
    return { x: Math.abs(rand(1)), y: Math.abs(rand(2)), r: 0.6 + Math.abs(rand(3)) * 1.6 };
  });

  const constellations = [
    { name: 'Orion', points: [[0.2,0.3],[0.24,0.35],[0.28,0.32],[0.26,0.4],[0.3,0.45],[0.22,0.45]] },
    { name: 'Ursa Major', points: [[0.6,0.2],[0.66,0.22],[0.72,0.2],[0.74,0.28],[0.68,0.3],[0.62,0.28]] },
  ];

  const planets = [
    { name: 'Jupiter', x: 0.45, y: 0.55, color: '#f4d03f' },
    { name: 'Saturn', x: 0.75, y: 0.65, color: '#d4af37' },
    { name: 'Mars', x: 0.15, y: 0.7, color: '#ff3366' },
  ];

  function draw(hourOffset = 0) {
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    ctx.clearRect(0, 0, w, h);

    const drift = (hourOffset / 24) * w * 0.3;

    // Stars
    ctx.fillStyle = '#f0f0f5';
    stars.forEach((s) => {
      const x = ((s.x * w + drift) % w + w) % w;
      const y = s.y * h;
      ctx.globalAlpha = 0.4 + Math.random() * 0.3;
      ctx.beginPath();
      ctx.arc(x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Constellation lines
    ctx.strokeStyle = 'rgba(212,175,55,0.5)';
    ctx.lineWidth = 1;
    constellations.forEach((c) => {
      ctx.beginPath();
      c.points.forEach(([px, py], i) => {
        const x = ((px * w + drift) % w + w) % w;
        const y = py * h;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.stroke();
    });

    // Planets
    planets.forEach((p) => {
      const x = ((p.x * w + drift) % w + w) % w;
      const y = p.y * h;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    });
  }

  draw(0);

  if (slider) {
    slider.addEventListener('input', () => {
      const hour = parseInt(slider.value, 10);
      draw(hour);
      if (timeLabel) {
        const label = hour === 0 ? 'Now' : `${hour > 0 ? '+' : ''}${hour}h`;
        timeLabel.textContent = label;
      }
    });
  }
}
