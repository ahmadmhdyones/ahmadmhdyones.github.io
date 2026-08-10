/** أدوات صغيرة مشتركة للتعامل مع DOM والأرقام. */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/**
 * إنشاء عنصر: el('p', { class: 'x', text: 'مرحبًا' }, [child, ...])
 * يُستخدم `text` (textContent) دائمًا مع نصوص المستخدم بدلًا من innerHTML.
 */
export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);

  for (const [key, value] of Object.entries(attrs)) {
    if (value === false || value == null) continue;
    if (key === 'text') node.textContent = value;
    else if (key === 'class') node.className = value;
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else if (key === 'style') node.setAttribute('style', value);
    else if (key in node && key !== 'list') node[key] = value;
    else node.setAttribute(key, value);
  }

  for (const child of [].concat(children)) {
    if (child) node.append(child);
  }
  return node;
}

export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── الأرقام العربية ──────────────────────────────── */

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
let arabicNumerals = true;

export const setNumeralMode = (on) => { arabicNumerals = !!on; };

/** num(7, 2) → «٠٧» */
export function num(value, pad = 0) {
  const text = String(value).padStart(pad, '0');
  return arabicNumerals ? text.replace(/\d/g, (d) => AR_DIGITS[+d]) : text;
}

/* ── تنبيه سريع ───────────────────────────────────── */

let toastTimer;

export function toast(message, ms = 3000) {
  const box = $('[data-toast]');
  if (!box) return;

  box.textContent = message;
  box.hidden = false;
  box.style.animation = 'none';
  void box.offsetWidth;            // إعادة تشغيل الحركة
  box.style.animation = '';

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { box.hidden = true; }, ms);
}
