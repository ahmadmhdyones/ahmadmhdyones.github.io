/**
 * ظهور العناصر تدريجيًا عند التمرير (مع تأخير متسلسل للمجموعات).
 *
 * المراقبة مؤجّلة حتى armReveals(): لو راقبنا قبل رفع شاشة التحضير لأصبحت
 * عناصر الغلاف «ظاهرة» وهي مخفيّة، فتفوت حركة الدخول.
 */

import { $$, reducedMotion } from '../utils/dom.js';

let observer = null;
let armed = false;
const pending = [];

export function initReveal() {
  if (reducedMotion() || !('IntersectionObserver' in window)) return;

  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
}

/** يراقب العناصر الجديدة — تُستدعى بعد بناء أي قسم ديناميكيًا. */
export function observeReveals(root = document, { stagger = 0 } = {}) {
  const nodes = $$('.reveal', root).filter((node) => !node.classList.contains('is-visible'));

  nodes.forEach((node, index) => {
    if (stagger) node.style.setProperty('--reveal-delay', `${index * stagger}ms`);
  });

  if (!observer) {                    // تقليل الحركة أو متصفّح قديم: تظهر فورًا
    nodes.forEach((node) => node.classList.add('is-visible'));
    return;
  }

  armed ? nodes.forEach((n) => observer.observe(n)) : pending.push(...nodes);
}

/** يبدأ الرصد فعليًا — تُستدعى بعد رفع شاشة التحضير. */
export function armReveals() {
  armed = true;
  observeReveals();                   // يجمع أي عناصر ثابتة في HTML
  if (!observer) return;

  for (const node of pending) observer.observe(node);
  pending.length = 0;
}
