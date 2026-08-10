/** عدّاد تنازلي حتى عيد الميلاد، مع حالة خاصة لليوم نفسه. */

import { $, num } from '../utils/dom.js';
import { nextBirthday, isBirthdayToday, breakdown } from '../utils/date.js';

export function initCountdown(birthDate, { onBirthday } = {}) {
  const grid = $('[data-countdown-grid]');
  const label = $('[data-countdown-label]');
  const today = $('[data-countdown-today]');
  if (!grid) return;

  const cells = {
    days: $('[data-cd="days"]'),
    hours: $('[data-cd="hours"]'),
    minutes: $('[data-cd="minutes"]'),
    seconds: $('[data-cd="seconds"]'),
  };

  if (isBirthdayToday(birthDate)) {
    grid.hidden = true;
    label.hidden = true;
    today.hidden = false;
    onBirthday?.();
    return;
  }

  let target = nextBirthday(birthDate);

  const render = () => {
    const remaining = target - Date.now();

    if (remaining <= 0) {                 // عبَرنا منتصف الليل والصفحة مفتوحة
      grid.hidden = true;
      label.hidden = true;
      today.hidden = false;
      clearInterval(timer);
      onBirthday?.();
      return;
    }

    const { days, hours, minutes, seconds } = breakdown(remaining);
    cells.days.textContent = num(days);
    cells.hours.textContent = num(hours, 2);
    cells.minutes.textContent = num(minutes, 2);
    cells.seconds.textContent = num(seconds, 2);
  };

  render();
  const timer = setInterval(render, 1000);
}
