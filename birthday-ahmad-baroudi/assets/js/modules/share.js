/** مشاركة الصفحة: واتساب، تيليجرام، إكس، نسخ الرابط، ومشاركة النظام. */

import { $, $$, toast } from '../utils/dom.js';

export function initShare({ name = '', firstName = '', from = '' } = {}) {
  const grid = $('[data-share-grid]');
  if (!grid) return;

  const url = location.href.split('#')[0];
  const text = `كلُّ عامٍ وأنتَ بخير يا ${firstName || name} 🤍 صفحةٌ صغيرة بمناسبة عيد ميلاده${from ? `، من ${from}` : ''}`;

  const urlBox = $('[data-share-url]');
  if (urlBox) urlBox.textContent = url;

  // الروابط الجاهزة لكل منصّة
  const targets = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
  };

  for (const [key, href] of Object.entries(targets)) {
    const link = $(`[data-share-to="${key}"]`);
    if (link) link.href = href;
  }

  // النسخ إلى الحافظة
  $('[data-share-to="copy"]')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast('نُسخ رابط الصفحة 🤍');
    } catch {
      // نظام قديم أو حافظة محجوبة: نُظهر الرابط محدَّدًا ليُنسخ يدويًا
      const node = $('[data-share-url]');
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        getSelection()?.removeAllRanges();
        getSelection()?.addRange(range);
      }
      toast('حدِّد الرابط وانسخه يدويًا.');
    }
  });

  // مشاركة النظام — تُعرض فقط إن كان المتصفّح يدعمها
  const nativeBtn = $('[data-share-to="native"]');
  if (nativeBtn && navigator.share) {
    nativeBtn.hidden = false;
    nativeBtn.addEventListener('click', async () => {
      try {
        await navigator.share({ title: `كل عام وأنت بخير يا ${name}`, text, url });
      } catch {
        /* أُلغيت المشاركة */
      }
    });
  }

  // تأخير متسلسل لظهور الأزرار
  $$('.share__btn', grid).forEach((btn, i) => {
    btn.style.setProperty('--reveal-delay', `${i * 60}ms`);
  });
}
