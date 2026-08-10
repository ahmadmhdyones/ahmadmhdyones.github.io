/**
 * نشيد الخلفية — يوتيوب (عبر IFrame API) أو ملف محلي.
 *
 * لماذا خطوتان (prepare ثم start)؟
 * المتصفّحات تمنع تشغيل صوت مسموع بلا تفاعل من المستخدم. الحلّ المضمون:
 *   prepare() → يُحمّل المشغّل صامتًا (التشغيل الصامت مسموح) فيصير الصوت جاهزًا فعلًا.
 *   start()   → يُلغي الصمت عند أول ضغطة، فيبدأ النشيد فورًا بلا انتظار تحميل.
 */

import { $, el } from '../utils/dom.js';

const API_SRC = 'https://www.youtube.com/iframe_api';
const GESTURES = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll'];
let apiPromise = null;

/**
 * إن منع المتصفّح الصوت (لأنه لا تفاعل بعد)، نُشغّله عند أول تفاعل مهما كان:
 * لمسة، أو ضغطة مفتاح، أو حتى تمرير الصفحة. فلا يحتاج الزائر إلى زرٍّ يضغطه.
 */
function onFirstGesture(action) {
  const options = { once: true, passive: true, capture: true };

  const fire = () => {
    for (const type of GESTURES) window.removeEventListener(type, fire, options);
    action();
  };

  for (const type of GESTURES) window.addEventListener(type, fire, options);
}

/** تحميل IFrame API مرّة واحدة. */
function loadApi() {
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve, reject) => {
    if (window.YT?.Player) { resolve(window.YT); return; }

    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve(window.YT);
    };

    const script = el('script', { src: API_SRC, async: true });
    script.addEventListener('error', () => reject(new Error('تعذّر تحميل مشغّل يوتيوب')));
    document.head.append(script);
  });

  return apiPromise;
}

function youtubeMusic(button, id, volume) {
  let player = null;
  let playing = false;

  const setState = (on) => {
    playing = on;
    button.setAttribute('aria-pressed', String(on));
    button.classList.toggle('is-playing', on);
  };

  /** يُنشئ المشغّل صامتًا ويحلّ الوعد عند جهوزه (أو عند فشله، فلا نُعطّل الصفحة). */
  const prepare = async () => {
    const YT = await loadApi();

    return new Promise((resolve) => {
      const wrap = el('div', { class: 'yt-frame', 'aria-hidden': 'true' });
      const holder = el('div');
      wrap.append(holder);
      document.body.append(wrap);

      player = new YT.Player(holder, {
        videoId: id,
        host: 'https://www.youtube-nocookie.com',
        playerVars: {
          autoplay: 1,
          mute: 1,                 // التشغيل الصامت مسموح، وبه يُحمَّل الصوت مسبقًا
          loop: 1,
          playlist: id,            // مطلوب مع loop لتكرار مقطع واحد
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: (event) => {
            event.target.setVolume(Math.round(volume * 100));
            resolve();
          },
          onStateChange: (event) => {
            if (event.data === YT.PlayerState.PLAYING && !player?.isMuted?.()) setState(true);
            if (event.data === YT.PlayerState.PAUSED) setState(false);
          },
          onError: () => resolve(),
        },
      });
    });
  };

  /** إلغاء الصمت. يُستدعى مع كشف الصفحة، فقد يمنعه المتصفّح لغياب التفاعل. */
  const start = () => {
    if (!player) return;              // لم يُنشَأ المشغّل (حُجب يوتيوب مثلًا)

    try {
      player.unMute();
      player.setVolume(Math.round(volume * 100));
      player.playVideo();
    } catch {
      /* نتحقّق من النتيجة أدناه */
    }

    // نتأكّد بعد لحظة: هل صار مسموعًا فعلًا أم منعه المتصفّح؟
    setTimeout(() => {
      const audible = player.isMuted?.() === false && player.getPlayerState?.() === 1;
      setState(audible);

      if (!audible) onFirstGesture(() => {
        try {
          player.unMute();
          player.playVideo();
          setState(true);
        } catch { /* يبقى الزر العائم متاحًا */ }
      });
    }, 500);
  };

  button.addEventListener('click', () => {
    if (!player) {                    // محاولة ثانية إن فشل التحضير
      prepare().then(start).catch(() => {});
      return;
    }
    if (playing) { player.pauseVideo(); setState(false); }
    else { player.unMute(); player.playVideo(); setState(true); }
  });

  return { prepare, start };
}

function fileMusic(button, audio, src, volume) {
  audio.src = src;
  audio.volume = volume;
  audio.preload = 'auto';
  audio.muted = true;

  const setState = (on) => {
    button.setAttribute('aria-pressed', String(on));
    button.classList.toggle('is-playing', on);
  };

  const prepare = () => new Promise((resolve) => {
    if (audio.readyState >= 3) { resolve(); return; }
    audio.addEventListener('canplaythrough', resolve, { once: true });
    audio.addEventListener('error', resolve, { once: true });
    audio.play().catch(() => {});          // تشغيل صامت لتحميل الصوت مسبقًا
  });

  const start = () => {
    audio.muted = false;

    audio.play().then(() => setState(true)).catch(() => {
      setState(false);
      onFirstGesture(() => {
        audio.muted = false;
        audio.play().then(() => setState(true)).catch(() => {});
      });
    });
  };

  button.addEventListener('click', () => {
    if (audio.paused) { audio.muted = false; start(); }
    else { audio.pause(); setState(false); }
  });

  return { prepare, start };
}

export function initMusic({ youtube = '', src = '', volume = 0.35 } = {}) {
  const button = $('[data-music]');
  const audio = $('[data-audio]');

  if (!button || (!youtube && !src)) {     // لا نشيد → لا زر
    button?.remove();
    return { prepare: () => Promise.resolve(), start() {} };
  }

  button.hidden = false;
  return youtube
    ? youtubeMusic(button, youtube, volume)
    : fileMusic(button, audio, src, volume);
}
