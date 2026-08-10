/** نقطة الانطلاق — تُجمّع كل الأجزاء وتوزّع محتوى data.js على الصفحة. */

import { CONFIG } from './data.js';
import { $, num, setNumeralMode } from './utils/dom.js';
import { ageTurning, isBirthdayToday } from './utils/date.js';

import { initStars } from './modules/stars.js';
import { initReveal, armReveals } from './modules/reveal.js';
import { initCountdown } from './modules/countdown.js';
import { initCake } from './modules/cake.js';
import { initLetter } from './modules/letter.js';
import { initGallery } from './modules/gallery.js';
import { initDuas } from './modules/duas.js';
import { initShare } from './modules/share.js';
import { initMusic } from './modules/music.js';
import { initPreloader } from './modules/preloader.js';
import { celebrate } from './modules/confetti.js';

setNumeralMode(CONFIG.arabicNumerals);

/* ── النصوص الثابتة ─────────────────────────────── */

function fillText() {
  const name = $('[data-name]');
  if (name) name.textContent = CONFIG.name;

  document.title = `كل عام وأنت بخير يا ${CONFIG.name}`;

  const tagline = $('[data-tagline]');
  if (tagline) tagline.textContent = CONFIG.tagline || '';

  const closing = $('[data-closing]');
  if (closing) closing.textContent = CONFIG.closing || '';

  const age = ageTurning(CONFIG.birthDate);
  const closingAge = $('[data-closing-age]');
  if (closingAge) closingAge.textContent = `${num(age)} عامًا من الخير، وكلُّ عامٍ أجملُ من الذي قبله`;

  const closingSign = $('[data-closing-sign]');
  if (closingSign) closingSign.textContent = CONFIG.from ? `من ${CONFIG.from}` : '';

  const today = $('[data-countdown-today]');
  if (today) today.textContent = `🎉 اليومَ هو اليوم، كلُّ عامٍ وأنتَ بخير يا ${CONFIG.firstName || CONFIG.name}`;

  const from = $('[data-footer-from]');
  if (from) from.textContent = CONFIG.from ? `من ${CONFIG.from}` : '';

  const year = $('[data-footer-year]');
  if (year) year.textContent = num(new Date().getFullYear());
}

/* ── زر الرجوع للأعلى ───────────────────────────── */

function initToTop() {
  const button = $('[data-to-top]');
  if (!button) return;

  const onScroll = () => button.classList.toggle('is-shown', window.scrollY > window.innerHeight * .6);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── التشغيل ────────────────────────────────────── */

fillText();
initStars();
initReveal();
initToTop();
initShare({ name: CONFIG.name, firstName: CONFIG.firstName, from: CONFIG.from });

const music = initMusic(CONFIG.music);

initCountdown(CONFIG.birthDate);

initCake({
  count: CONFIG.candles,
  age: ageTurning(CONFIG.birthDate),
  onAllOut: () => {
    celebrate(190);
    music.start();
  },
});

initLetter({ paragraphs: CONFIG.letter, sign: CONFIG.letterSign });
initGallery(CONFIG.memories);
initDuas(CONFIG.duas);

$('[data-celebrate]')?.addEventListener('click', () => celebrate(200));

/* ── شاشة التحضير: تحجب الصفحة حتى يجهز كل شيء، ثم تفتحها بضغطة ── */

initPreloader({
  prepare: music.prepare,
  start: music.start,
  onDone: () => {
    armReveals();
    if (isBirthdayToday(CONFIG.birthDate)) setTimeout(() => celebrate(200), 500);
  },
});
