/** بطاقات الدعوات — من data.js، تظهر تدريجيًا عند التمرير. */

import { $, el } from '../utils/dom.js';
import { observeReveals } from './reveal.js';

export function initDuas(duas = []) {
  const box = $('[data-duas]');
  if (!box || !duas.length) return;

  for (const text of duas) {
    box.append(el('blockquote', { class: 'dua reveal', text }));
  }

  observeReveals(box, { stagger: 80 });
}
