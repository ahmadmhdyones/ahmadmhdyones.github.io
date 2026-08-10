/** نقطة الانطلاق — تُجمّع كل الأجزاء وتوزّع محتوى data.js على الصفحة. */

import { CONFIG } from './data.js';
import { $, num, setNumeralMode, toast } from './utils/dom.js';
import { ageTurning } from './utils/date.js';

import { initStars } from './modules/stars.js';
import { initReveal } from './modules/reveal.js';
import { initCountdown } from './modules/countdown.js';
import { initCake } from './modules/cake.js';
import { initLetter } from './modules/letter.js';
import { initGallery } from './modules/gallery.js';
import { initTimeline } from './modules/timeline.js';
import { initWishes } from './modules/wishes.js';
import { initMusic } from './modules/music.js';
import { celebrate } from './modules/confetti.js';

setNumeralMode(CONFIG.arabicNumerals);

/* ── النصوص الثابتة ─────────────────────────────── */

function fillText() {
  const name = $('[data-name]');
  if (name) name.textContent = CONFIG.name;

  document.title = `كل عام وأنت بخير — ${CONFIG.name}`;

  const tagline = $('[data-tagline]');
  if (tagline) tagline.textContent = CONFIG.tagline || '';

  const closing = $('[data-closing]');
  if (closing) closing.textContent = CONFIG.closing || '';

  const today = $('[data-countdown-today]');
  if (today) today.textContent = `🎉 اليومَ هو اليوم — كلُّ عامٍ وأنتَ بخير يا ${CONFIG.firstName || CONFIG.name}`;

  const from = $('[data-footer-from]');
  if (from) from.textContent = CONFIG.from ? `— ${CONFIG.from}` : '';

  const year = $('[data-footer-year]');
  if (year) year.textContent = num(new Date().getFullYear());
}

/* ── المشاركة والاحتفال ─────────────────────────── */

function initShare() {
  const button = $('[data-share]');
  if (!button) return;

  button.addEventListener('click', async () => {
    const payload = {
      title: `كل عام وأنت بخير — ${CONFIG.name}`,
      text: `صفحة صغيرة بمناسبة عيد ميلاد ${CONFIG.name} 🤍`,
      url: location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch {
        /* أُلغيت المشاركة */
      }
    }

    try {
      await navigator.clipboard.writeText(location.href);
      toast('نُسخ رابط الصفحة 🤍');
    } catch {
      toast(location.href);
    }
  });
}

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
initShare();
initToTop();

const music = initMusic(CONFIG.music);

initCountdown(CONFIG.birthDate, {
  onBirthday: () => setTimeout(() => celebrate(120), 900),
});

initCake({
  count: CONFIG.candles,
  age: ageTurning(CONFIG.birthDate),
  onAllOut: () => {
    celebrate(190);
    music.play();
  },
});

initLetter({ paragraphs: CONFIG.letter, sign: CONFIG.letterSign });
initGallery(CONFIG.memories);
initTimeline(CONFIG.timeline);
initWishes({ duas: CONFIG.duas, name: CONFIG.name, whatsapp: CONFIG.whatsapp });

$('[data-celebrate]')?.addEventListener('click', () => celebrate(200));
