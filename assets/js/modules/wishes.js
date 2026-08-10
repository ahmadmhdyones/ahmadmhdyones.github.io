/**
 * الدعوات: دعواتك الثابتة من data.js + دعوات الزوّار.
 * دعوات الزوّار تُحفظ في localStorage (محليًا في متصفح كل زائر)،
 * ويمكن إرسالها إليك عبر واتساب أو المشاركة.
 */

import { $, el, toast } from '../utils/dom.js';
import { observeReveals } from './reveal.js';
import { celebrate } from './confetti.js';

const STORE_KEY = 'birthday.wishes.v1';

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function save(list) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(list));
  } catch {
    /* التخزين ممتلئ أو محجوب — نتجاهل بهدوء */
  }
}

function formatWhen(timestamp) {
  try {
    return new Intl.DateTimeFormat('ar', { day: 'numeric', month: 'long' }).format(new Date(timestamp));
  } catch {
    return '';
  }
}

export function initWishes({ duas = [], name = '', whatsapp = '' } = {}) {
  /* ── دعواتك ───────────────────────────────────── */

  const duasBox = $('[data-duas]');
  if (duasBox && duas.length) {
    for (const text of duas) {
      duasBox.append(el('blockquote', { class: 'dua reveal', text }));
    }
    observeReveals(duasBox, { stagger: 80 });
  }

  /* ── دعوات الزوّار ────────────────────────────── */

  const form = $('[data-wish-form]');
  const list = $('[data-wishes-list]');
  const shareBtn = $('[data-wish-share]');
  if (!form || !list) return;

  let wishes = load();
  let lastWish = null;

  function render() {
    list.textContent = '';

    for (const wish of [...wishes].reverse()) {
      const remove = el('button', {
        type: 'button',
        class: 'wish__remove',
        text: 'حذف',
        'aria-label': `حذف دعوة ${wish.name}`,
      });

      remove.addEventListener('click', () => {
        wishes = wishes.filter((w) => w.id !== wish.id);
        save(wishes);
        render();
      });

      list.append(el('article', { class: 'wish' }, [
        el('p', { class: 'wish__text', text: wish.text }),
        el('div', { class: 'wish__meta' }, [
          el('span', { class: 'wish__name', text: wish.name }),
          el('span', { text: formatWhen(wish.at) }),
          remove,
        ]),
      ]));
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const wisherName = String(data.get('name') || '').trim();
    const text = String(data.get('text') || '').trim();

    if (!wisherName || !text) {
      toast('اكتب اسمك ودعوتك أوّلًا 🤍');
      return;
    }

    lastWish = {
      id: `${Date.now()}-${wishes.length}`,
      name: wisherName.slice(0, 40),
      text: text.slice(0, 280),
      at: Date.now(),
    };

    wishes.push(lastWish);
    save(wishes);
    render();
    form.reset();

    if (shareBtn) shareBtn.hidden = false;
    celebrate(60);
    toast('أضيفت دعوتك — جزاك الله خيرًا 🤍');
  });

  shareBtn?.addEventListener('click', async () => {
    if (!lastWish) return;

    const message = `دعوة لـ${name}:\n«${lastWish.text}»\n— ${lastWish.name}`;

    if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      return;
    }

    if (navigator.share) {
      try {
        await navigator.share({ text: message });
        return;
      } catch {
        /* أُلغيت المشاركة */
      }
    }

    try {
      await navigator.clipboard.writeText(message);
      toast('نُسخت الدعوة — أرسِلها كما تشاء 🤍');
    } catch {
      toast('انسخ دعوتك يدويًا من الأعلى.');
    }
  });

  render();
}
