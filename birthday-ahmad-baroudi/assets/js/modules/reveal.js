/** ظهور العناصر تدريجيًا عند التمرير (مع تأخير متسلسل للمجموعات). */

import { $$, reducedMotion } from '../utils/dom.js';

let observer = null;

export function initReveal() {
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    $$('.reveal').forEach((node) => node.classList.add('is-visible'));
    return;
  }

  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });

  observeReveals();
}

/** يراقب العناصر الجديدة — تُستدعى بعد بناء أي قسم ديناميكيًا. */
export function observeReveals(root = document, { stagger = 0 } = {}) {
  const nodes = $$('.reveal', root).filter((node) => !node.classList.contains('is-visible'));

  nodes.forEach((node, index) => {
    if (stagger) node.style.setProperty('--reveal-delay', `${index * stagger}ms`);
    observer ? observer.observe(node) : node.classList.add('is-visible');
  });
}
