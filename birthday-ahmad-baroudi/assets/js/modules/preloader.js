/**
 * شاشة التحضير — لا يُعرض شيء من الصفحة حتى تجهز الخطوط والصور الأولى والنشيد،
 * ثم تنكشف الصفحة وحدها بلا انتظار أي ضغطة.
 *
 * الشاشة نفسها لا تظهر إلا إذا كان JavaScript يعمل (تبدأ hidden في HTML)،
 * فلو تعطّل السكربت ظهرت الصفحة كاملة بلا بوّابة تحجبها.
 */

import { $, $$, reducedMotion } from '../utils/dom.js';

const TIMEOUT = 9000;      // حدٌّ أقصى: لا نحجب الصفحة للأبد إن تعطّل مورد
const EAGER_IMAGES = 3;    // الصور التي ننتظرها قبل العرض
const HOLD = 450;          // وقفة قصيرة بعد الجهوز حتى لا يكون الانتقال مفاجئًا

/** وعد لا يفشل أبدًا، ويُستسلم بعد مدّة. */
const settle = (promise, ms) => Promise.race([
  Promise.resolve(promise).catch(() => {}),
  new Promise((resolve) => setTimeout(resolve, ms)),
]);

function waitForFonts() {
  return settle(document.fonts?.ready, 4000);
}

function waitForImages() {
  const images = $$('.memory__img').slice(0, EAGER_IMAGES);

  return settle(Promise.all(images.map((img) => (
    img.complete
      ? Promise.resolve()
      : new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        })
  ))), 6000);
}

export function initPreloader({ prepare, start, onDone } = {}) {
  const screen = $('[data-preloader]');
  if (!screen) { onDone?.(); return; }

  const bar = $('[data-preloader-bar]');
  const status = $('[data-preloader-status]');

  // من هنا فقط نحجب الصفحة — بعد أن تأكّدنا أن السكربت يعمل
  document.documentElement.classList.add('is-loading');
  screen.hidden = false;

  let done = 0;
  const total = 3;

  const step = (label) => {
    done += 1;
    if (bar) bar.style.setProperty('--progress', `${Math.round((done / total) * 100)}%`);
    if (status && label) status.textContent = label;
  };

  let entered = false;

  const enter = () => {
    if (entered) return;
    entered = true;

    start?.();                                    // محاولة تشغيل النشيد فورًا
    screen.classList.add('is-leaving');
    document.documentElement.classList.remove('is-loading');

    const finish = () => { screen.remove(); onDone?.(); };
    reducedMotion() ? finish() : setTimeout(finish, 900);
  };

  // تجهيز الموارد الثلاثة بالتوازي، مع حدٍّ زمني شامل
  const work = (async () => {
    await Promise.all([
      waitForFonts().then(() => step('جهزت الخطوط..')),
      waitForImages().then(() => step('جهزت الصور..')),
      settle(prepare?.(), 7000).then(() => step('جهز النشيد..')),
    ]);
  })();

  settle(work, TIMEOUT).then(() => {
    if (status) status.textContent = 'كلُّ شيءٍ جاهز';
    setTimeout(enter, HOLD);
  });
}
