/** خطّ الزمن — محطّات مرتّبة تظهر عند التمرير. */

import { $, el } from '../utils/dom.js';
import { observeReveals } from './reveal.js';

const STAR_PATH = 'M12 .5L14.53 5.9L20.13 3.87L18.1 9.47L23.5 12L18.1 14.53L20.13 20.13L14.53 18.1L12 23.5L9.47 18.1L3.87 20.13L5.9 14.53L.5 12L5.9 9.47L3.87 3.87L9.47 5.9Z';

function star() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'timeline__node');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', STAR_PATH);
  svg.append(path);
  return svg;
}

export function initTimeline(items = []) {
  const list = $('[data-timeline]');
  if (!list || !items.length) return;

  for (const item of items) {
    list.append(el('li', { class: 'timeline__item reveal' }, [
      star(),
      el('span', { class: 'timeline__year', text: item.year || '' }),
      el('h3', { class: 'timeline__title', text: item.title || '' }),
      el('p', { class: 'timeline__text', text: item.text || '' }),
    ]));
  }

  observeReveals(list, { stagger: 90 });
}
