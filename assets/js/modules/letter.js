/** الرسالة المطويّة داخل مظروف بخاتم ذهبي. */

import { $, el } from '../utils/dom.js';

export function initLetter({ paragraphs = [], sign = '' } = {}) {
  const wrap = $('[data-letter]');
  const button = $('[data-envelope]');
  const body = $('[data-letter-body]');
  const text = $('[data-letter-text]');
  const signature = $('[data-letter-sign]');
  if (!wrap || !button || !body) return;

  for (const paragraph of paragraphs) {
    text.append(el('p', { text: paragraph }));
  }
  if (signature) signature.textContent = sign;

  button.addEventListener('click', () => {
    wrap.classList.add('is-open');
    body.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    body.focus({ preventScroll: true });
  });
}
