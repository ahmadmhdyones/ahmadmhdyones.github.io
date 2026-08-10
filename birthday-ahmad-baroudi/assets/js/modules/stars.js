/** خلفية نجوم متلألئة + ذرّات ذهبية تنساب ببطء. */

import { $, reducedMotion } from '../utils/dom.js';

export function initStars() {
  const canvas = $('.bg-stars');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let stars = [];
  let motes = [];
  let dpr = 1;
  let raf = null;
  let tick = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed() {
    const { innerWidth: w, innerHeight: h } = window;
    const count = Math.round((w * h) / 9000);

    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.15 + .25,
      base: Math.random() * .45 + .2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * .022 + .006,
    }));

    motes = Array.from({ length: Math.round(count / 12) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + .8,
      vy: -(Math.random() * .16 + .05),
      vx: (Math.random() - .5) * .12,
      alpha: Math.random() * .3 + .12,
    }));
  }

  function draw() {
    const { innerWidth: w, innerHeight: h } = window;
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      const alpha = s.base + Math.sin(s.phase + tick * s.speed) * .35;
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = '#fdf6e3';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const m of motes) {
      m.x += m.vx;
      m.y += m.vy;
      if (m.y < -6) { m.y = h + 6; m.x = Math.random() * w; }
      if (m.x < -6) m.x = w + 6;
      if (m.x > w + 6) m.x = -6;

      ctx.globalAlpha = m.alpha;
      ctx.fillStyle = '#e8c36a';
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
  }

  function loop() {
    tick += 1;
    draw();
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (raf == null) loop();
  }

  function stop() {
    if (raf != null) { cancelAnimationFrame(raf); raf = null; }
  }

  resize();
  window.addEventListener('resize', () => { resize(); if (raf == null) draw(); }, { passive: true });

  if (reducedMotion()) {
    draw();                                     // رسمة ثابتة بلا حركة
    return;
  }

  document.addEventListener('visibilitychange', () => {
    document.hidden ? stop() : start();         // توفير المعالج عند إخفاء التبويب
  });

  start();
}
