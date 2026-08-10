/** حسابات التاريخ — تُقرأ التواريخ بالتوقيت المحلي لا بـ UTC. */

/** '1999-08-14' → { year, month, day } */
function parts(iso) {
  const [year, month, day] = String(iso).split('-').map(Number);
  return { year, month, day };
}

const startOfToday = (now) =>
  new Date(now.getFullYear(), now.getMonth(), now.getDate());

/** أقرب عيد ميلاد قادم (أو اليوم نفسه إن كان اليوم هو العيد). */
export function nextBirthday(iso, now = new Date()) {
  const { month, day } = parts(iso);
  const candidate = new Date(now.getFullYear(), month - 1, day);

  if (candidate < startOfToday(now)) candidate.setFullYear(now.getFullYear() + 1);
  return candidate;
}

/** هل اليوم هو عيد الميلاد؟ */
export function isBirthdayToday(iso, now = new Date()) {
  const { month, day } = parts(iso);
  return now.getMonth() === month - 1 && now.getDate() === day;
}

/** العمر الذي سيبلغه (أو بلغه اليوم) في أقرب عيد ميلاد. */
export function ageTurning(iso, now = new Date()) {
  return nextBirthday(iso, now).getFullYear() - parts(iso).year;
}

/** تفكيك مدّة بالميلي ثانية إلى أيام/ساعات/دقائق/ثوانٍ. */
export function breakdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/** تنسيق تاريخ بالعربية: «١٤ آب ٢٠٢٦» */
export function formatArabic(iso) {
  if (!iso) return '';
  const { year, month, day } = parts(iso);
  try {
    return new Intl.DateTimeFormat('ar', { day: 'numeric', month: 'long', year: 'numeric' })
      .format(new Date(year, month - 1, day));
  } catch {
    return iso;
  }
}
