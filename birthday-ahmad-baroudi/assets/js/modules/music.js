/**
 * نشيد الخلفية — من يوتيوب أو من ملف محلي.
 *
 * يوتيوب: يُبنى الـ iframe عند أول ضغطة فقط (لا قبلها)، فلا يُحمَّل شيء من
 * يوتيوب ولا يُسجَّل أي طلب قبل موافقة المستخدم — ولأن الإنشاء يأتي بعد
 * تفاعل حقيقي، تسمح المتصفّحات بالتشغيل الصوتي.
 */

import { $, el, toast } from '../utils/dom.js';

function youtubePlayer(button, id, volume) {
  let frame = null;
  let playing = false;

  const command = (func, args = []) => {
    frame?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args }), '*',
    );
  };

  const build = () => {
    const params = new URLSearchParams({
      enablejsapi: '1',
      autoplay: '1',
      loop: '1',
      playlist: id,            // مطلوب مع loop لتكرار مقطع واحد
      controls: '0',
      modestbranding: '1',
      rel: '0',
      playsinline: '1',
    });

    // إطار صغير خارج مجال البصر — لا نستخدم display:none لأنه يوقف التشغيل
    frame = el('iframe', {
      class: 'yt-frame',
      src: `https://www.youtube-nocookie.com/embed/${id}?${params}`,
      title: 'نشيد الخلفية',
      allow: 'autoplay; encrypted-media',
      tabindex: '-1',
      'aria-hidden': 'true',
    });

    document.body.append(frame);
    setTimeout(() => command('setVolume', [Math.round(volume * 100)]), 1500);
  };

  const setState = (on) => {
    playing = on;
    button.setAttribute('aria-pressed', String(on));
    button.classList.toggle('is-playing', on);
  };

  const play = () => {
    if (!frame) build();
    else command('playVideo');
    setState(true);
  };

  button.addEventListener('click', () => {
    if (!playing) play();
    else { command('pauseVideo'); setState(false); }
  });

  return { play };
}

function filePlayer(button, audio, src, volume) {
  audio.src = src;
  audio.volume = volume;

  audio.addEventListener('error', () => {
    button.remove();
    toast('لم يُعثر على ملف النشيد.');
  });

  const setState = (on) => {
    button.setAttribute('aria-pressed', String(on));
    button.classList.toggle('is-playing', on);
  };

  const play = async () => {
    try {
      await audio.play();
      setState(true);
    } catch {
      /* منع التشغيل التلقائي — ينتظر ضغطة المستخدم */
    }
  };

  button.addEventListener('click', () => {
    if (audio.paused) play();
    else { audio.pause(); setState(false); }
  });

  return { play };
}

export function initMusic({ youtube = '', src = '', volume = 0.35 } = {}) {
  const button = $('[data-music]');
  const audio = $('[data-audio]');
  if (!button) return { play() {} };

  if (!youtube && !src) {          // لا نشيد → لا زر
    button.remove();
    return { play() {} };
  }

  button.hidden = false;
  return youtube
    ? youtubePlayer(button, youtube, volume)
    : filePlayer(button, audio, src, volume);
}
