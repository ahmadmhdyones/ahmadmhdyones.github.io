/** قصاصات احتفال — رسم مباشر على canvas بلا مكتبات. */

import { $, reducedMotion } from '../utils/dom.js';

const COLORS = ['#e8c36a', '#f6e3b0', '#fbf3e4', '#c97f8c', '#3e8c88', '#d4a94a'];

let canvas, ctx, particles = [], raf = null, dpr = 1;

function setup() {
  canvas = $('.confetti-canvas');
  if (!canvas) return false;

  ctx = canvas.getContext('2d');
  resize();
  window.addEventListener('resize', resize, { passive: true });
  return true;
}

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function makeParticle(x, y, spread) {
  const angle = Math.random() * Math.PI * 2;
  const power = Math.random() * spread + spread * .35;

  return {
    x, y,
    vx: Math.cos(angle) * power,
    vy: Math.sin(angle) * power - Math.random() * 4,
    size: Math.random() * 7 + 3.5,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - .5) * .22,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    star: Math.random() < .28,
    life: 1,
    decay: Math.random() * .006 + .004,
  };
}

function drawStar(size) {
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    const radius = i % 2 === 0 ? size : size * .42;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function frame() {
  const { innerWidth: w, innerHeight: h } = window;
  ctx.clearRect(0, 0, w, h);

  particles = particles.filter((p) => p.life > 0 && p.y < h + 60);

  for (const p of particles) {
    p.vy += .14;                 // جاذبية
    p.vx *= .992;                // مقاومة الهواء
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life -= p.decay;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
    ctx.fillStyle = p.color;

    if (p.star) drawStar(p.size * .8);
    else ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);

    ctx.restore();
  }

  ctx.globalAlpha = 1;

  if (particles.length) raf = requestAnimationFrame(frame);
  else { raf = null; ctx.clearRect(0, 0, w, h); }
}

function run() {
  if (raf == null) raf = requestAnimationFrame(frame);
}

/** انفجار من نقطة محدّدة على الشاشة. */
export function burstAt(x, y, count = 70) {
  if (!canvas && !setup()) return;

  const total = reducedMotion() ? Math.round(count / 3) : count;
  for (let i = 0; i < total; i += 1) particles.push(makeParticle(x, y, 9));
  run();
}

/** احتفال كامل — رشقات من أعلى الشاشة ومن الجانبين. */
export function celebrate(count = 160) {
  if (!canvas && !setup()) return;

  const { innerWidth: w, innerHeight: h } = window;
  const total = reducedMotion() ? Math.round(count / 3) : count;

  for (let i = 0; i < total; i += 1) {
    const p = makeParticle(Math.random() * w, -20 - Math.random() * h * .25, 4);
    p.vy = Math.abs(p.vy) * .4 + 1.4;
    particles.push(p);
  }

  burstAt(w * 0.2, h * 0.7, Math.round(total / 4));
  burstAt(w * 0.8, h * 0.7, Math.round(total / 4));
  run();
}
