/** الكعكة والشموع — تُطفأ بالضغط أو بالنفخ في الميكروفون. */

import { $, el, num, toast } from '../utils/dom.js';
import { burstAt } from './confetti.js';

const BLOW_THRESHOLD = 0.055;   // شدّة الصوت اللازمة لاعتبارها نفخة
const HOT_FRAMES = 3;           // إطارات متتالية فوق العتبة
const BLOW_GAP = 190;           // أقل فاصل زمني بين شمعتين (ms)

export function initCake({ count = 7, age = 0, onAllOut } = {}) {
  const stage = $('[data-cake]');
  const holder = $('[data-candles]');
  if (!stage || !holder) return null;

  const hint = $('[data-cake-hint]');
  const left = $('[data-candles-left]');
  const done = $('[data-cake-done]');
  const micBtn = $('[data-blow-mic]');
  const micLabel = $('[data-blow-mic-label]');
  const relightBtn = $('[data-relight]');
  const ageBadge = $('[data-age]');

  const total = Math.max(1, Math.min(12, count));
  let mic = null;                 // { stream, audioCtx, raf }

  if (ageBadge && age) ageBadge.textContent = num(age);

  /* ── بناء الشموع ──────────────────────────────── */

  const candles = Array.from({ length: total }, (_, i) => {
    const candle = el('button', {
      type: 'button',
      class: 'candle',
      'aria-label': `أطفئ الشمعة ${i + 1}`,
    }, [
      el('span', { class: 'candle__stick' }),
      el('span', { class: 'candle__flame', 'aria-hidden': 'true' }),
      el('span', { class: 'candle__smoke', 'aria-hidden': 'true' }),
    ]);

    // ارتفاع متفاوت قليلًا ليبدو طبيعيًا
    candle.style.height = `${54 + ((i * 7) % 3) * 4}px`;
    candle.addEventListener('click', () => blowOut(candle));
    return candle;
  });

  holder.append(...candles);
  updateHint();

  /* ── الإطفاء ──────────────────────────────────── */

  function remaining() {
    return candles.filter((c) => !c.classList.contains('is-out')).length;
  }

  function updateHint() {
    const n = remaining();
    if (left) left.textContent = num(n);
    if (hint) hint.hidden = n === 0;
  }

  function blowOut(candle) {
    if (!candle || candle.classList.contains('is-out')) return;

    candle.classList.add('is-out');
    candle.setAttribute('aria-label', 'شمعة مُطفأة');
    candle.disabled = true;

    const box = candle.getBoundingClientRect();
    burstAt(box.left + box.width / 2, box.top, 10);

    updateHint();
    if (remaining() === 0) finish();
  }

  function blowNext() {
    blowOut(candles.find((c) => !c.classList.contains('is-out')));
  }

  function finish() {
    stage.classList.add('is-done');
    if (done) done.hidden = false;
    if (relightBtn) relightBtn.hidden = false;
    stopMic();
    onAllOut?.();
  }

  function relight() {
    for (const candle of candles) {
      candle.classList.remove('is-out');
      candle.disabled = false;
      candle.setAttribute('aria-label', 'أطفئ الشمعة');
    }
    stage.classList.remove('is-done');
    if (done) done.hidden = true;
    if (relightBtn) relightBtn.hidden = true;
    updateHint();
  }

  relightBtn?.addEventListener('click', relight);

  /* ── النفخ بالميكروفون ────────────────────────── */

  function stopMic() {
    if (!mic) return;
    cancelAnimationFrame(mic.raf);
    mic.stream.getTracks().forEach((track) => track.stop());
    mic.audioCtx.close().catch(() => {});
    mic = null;

    micBtn?.classList.remove('is-active');
    if (micLabel) micLabel.textContent = 'انفخ بالميكروفون';
    micBtn?.setAttribute('aria-pressed', 'false');
  }

  async function startMic() {
    if (!navigator.mediaDevices?.getUserMedia || !(window.AudioContext || window.webkitAudioContext)) {
      toast('متصفحك لا يدعم النفخ بالميكروفون — اضغط على الشموع بيدك 🤍');
      return;
    }

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
    } catch {
      toast('لم يُسمح بالوصول إلى الميكروفون — اضغط على الشموع بيدك 🤍');
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioCtx();
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 1024;
    audioCtx.createMediaStreamSource(stream).connect(analyser);

    const buffer = new Float32Array(analyser.fftSize);
    let hot = 0;
    let lastBlow = 0;

    mic = { stream, audioCtx, raf: 0 };
    micBtn?.classList.add('is-active');
    micBtn?.setAttribute('aria-pressed', 'true');
    if (micLabel) micLabel.textContent = 'أستمع… انفخ الآن';

    const listen = () => {
      if (!mic) return;

      analyser.getFloatTimeDomainData(buffer);
      let sum = 0;
      for (const sample of buffer) sum += sample * sample;
      const rms = Math.sqrt(sum / buffer.length);

      hot = rms > BLOW_THRESHOLD ? hot + 1 : 0;

      if (hot >= HOT_FRAMES && Date.now() - lastBlow > BLOW_GAP) {
        lastBlow = Date.now();
        blowNext();
      }

      mic.raf = requestAnimationFrame(listen);
    };

    listen();
  }

  micBtn?.addEventListener('click', () => (mic ? stopMic() : startMic()));
  window.addEventListener('pagehide', stopMic);

  return { relight, blowAll: () => candles.forEach(blowOut) };
}
