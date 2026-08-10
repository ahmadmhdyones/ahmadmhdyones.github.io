/**
 * موسيقى خلفية اختيارية.
 * لا تعمل إلا بعد تفاعل المستخدم (سياسة المتصفحات)، ويُخفى الزر إن لم يوجد ملف.
 */

import { $, toast } from '../utils/dom.js';

export function initMusic({ src = '', volume = 0.35 } = {}) {
  const button = $('[data-music]');
  const audio = $('[data-audio]');
  if (!button || !audio) return { play() {} };

  if (!src) {                       // لا ملف صوتي → لا زر
    button.remove();
    return { play() {} };
  }

  audio.src = src;
  audio.volume = volume;
  button.hidden = false;

  audio.addEventListener('error', () => {
    button.remove();
    toast('لم يُعثر على ملف الموسيقى.');
  });

  const play = async () => {
    try {
      await audio.play();
      button.setAttribute('aria-pressed', 'true');
    } catch {
      /* منع التشغيل التلقائي — ينتظر ضغطة المستخدم */
    }
  };

  const pause = () => {
    audio.pause();
    button.setAttribute('aria-pressed', 'false');
  };

  button.addEventListener('click', () => (audio.paused ? play() : pause()));

  return { play };
}
