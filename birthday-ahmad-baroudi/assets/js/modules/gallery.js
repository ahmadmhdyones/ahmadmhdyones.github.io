/** معرض الذكريات + عارض الصور (lightbox) بلوحة مفاتيح كاملة. */

import { $, el } from '../utils/dom.js';
import { formatArabic } from '../utils/date.js';
import { observeReveals } from './reveal.js';

const PLACEHOLDER = 'assets/img/photo-placeholder.svg';

export function initGallery(memories = []) {
  const grid = $('[data-gallery]');
  const box = $('[data-lightbox]');
  if (!grid || !memories.length) return;

  let index = 0;
  let lastFocused = null;

  /* ── الشبكة ───────────────────────────────────── */

  memories.forEach((item, i) => {
    const img = el('img', {
      class: 'memory__img',
      src: item.src,
      alt: item.title || 'ذكرى',
      loading: i < 2 ? 'eager' : 'lazy',
      decoding: 'async',
    });

    // إن لم تكن الصورة موجودة بعد، تُعرض صورة بديلة أنيقة
    img.addEventListener('error', () => { img.src = PLACEHOLDER; }, { once: true });

    const hasCaption = Boolean(item.title || item.note);

    const card = el('button', {
      type: 'button',
      class: `memory reveal${item.featured ? ' memory--featured' : ''}`,
      'aria-label': item.title ? `افتح الذكرى: ${item.title}` : 'افتح الصورة',
      dataset: { index: String(i) },
    }, [
      img,
      // التعبئة الداكنة أسفل الصورة لا معنى لها بلا تعليق
      hasCaption ? el('span', { class: 'memory__veil', 'aria-hidden': 'true' }) : null,
      hasCaption ? el('span', { class: 'memory__caption' }, [
        el('span', { class: 'memory__title', text: item.title || '' }),
        el('span', { class: 'memory__note', text: item.note || '' }),
      ]) : null,
    ]);

    card.addEventListener('click', () => open(i));
    grid.append(card);
  });

  observeReveals(grid, { stagger: 70 });

  /* ── العارض ───────────────────────────────────── */

  const img = $('[data-lb-img]');
  const title = $('[data-lb-title]');
  const meta = $('[data-lb-meta]');
  const closeBtn = $('[data-lb-close]');

  function show(i) {
    index = (i + memories.length) % memories.length;
    const item = memories[index];

    img.src = item.src;
    img.alt = item.title || 'ذكرى';
    title.textContent = item.title || '';
    meta.textContent = [item.note, formatArabic(item.date)].filter(Boolean).join(' · ');
  }

  function open(i) {
    lastFocused = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    box.hidden = true;
    document.body.style.overflow = '';
    lastFocused?.focus();
  }

  img.addEventListener('error', () => { img.src = PLACEHOLDER; });

  closeBtn.addEventListener('click', close);
  $('[data-lb-prev]').addEventListener('click', () => show(index - 1));
  $('[data-lb-next]').addEventListener('click', () => show(index + 1));

  box.addEventListener('click', (event) => {
    if (event.target === box) close();          // الضغط على الخلفية يُغلق
  });

  document.addEventListener('keydown', (event) => {
    if (box.hidden) return;

    // في الاتجاه من اليمين لليسار: السهم الأيمن = السابق
    if (event.key === 'Escape') close();
    else if (event.key === 'ArrowRight') show(index - 1);
    else if (event.key === 'ArrowLeft') show(index + 1);
    else if (event.key === 'Tab') {
      // حصر التنقّل داخل العارض
      const focusables = [...box.querySelectorAll('button')];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}
