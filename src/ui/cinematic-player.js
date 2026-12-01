/**
 * AstroBit Interactive Cinematic Video Transition Player.
 * Plays short 16:9 Google Flow (Veo) arrival clips with smooth fade-in, live progress bar,
 * optional unmute toggle, Skip button, and instant fallback on offline/error/reduced-motion.
 */

import { getCinematicForLevel } from '../story/cinematics.js?v=8.6';

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Plays the arrival cinematic clip for `levelId` inside `backdropEl`, then calls `onDone()`.
 * Immediately invokes `onDone()` if no clip exists, if `prefers-reduced-motion` is enabled,
 * or if the video cannot be loaded (e.g. offline without cached MP4).
 */
export function playLevelCinematic(
  backdropEl,
  levelId,
  { lang = 'pt', onDone = null } = {}
) {
  const clip = getCinematicForLevel(levelId);
  const reducedMotion =
    typeof globalThis.matchMedia === 'function' &&
    globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!backdropEl || !clip || reducedMotion) {
    onDone?.();
    return false;
  }

  const isEn = lang === 'en';
  const badge = isEn ? clip.badgeEn : clip.badgePt;
  const title = isEn ? clip.titleEn : clip.titlePt;
  const subtitle = isEn ? clip.subtitleEn : clip.subtitlePt;
  const skipLabel = isEn ? '⏭️ Skip to Mission' : '⏭️ Pular p/ Missão';

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    const vid = backdropEl.querySelector('#cinematic-video');
    if (vid) {
      try {
        vid.pause();
        vid.removeAttribute('src');
        vid.load();
      } catch {
        // ignore cleanup errors
      }
    }
    backdropEl.classList.add('hidden');
    backdropEl.innerHTML = '';
    onDone?.();
  };

  backdropEl.innerHTML = `
    <div class="modal-card cinematic-modal" role="dialog" aria-label="${escapeHtml(title)}">
      <div class="cinematic-video-wrap">
        <video
          id="cinematic-video"
          class="cinematic-video"
          src="${escapeHtml(clip.src)}"
          autoplay
          muted
          playsinline
          preload="auto"
        ></video>
        <div class="cinematic-top-overlay">
          <span class="cinematic-badge">🎬 ${escapeHtml(badge)}</span>
          <div class="cinematic-top-actions">
            <button type="button" id="cinematic-mute-btn" class="cinematic-pill-btn" title="${isEn ? 'Toggle Sound' : 'Ligar/Desligar Som'}">🔇</button>
            <button type="button" id="cinematic-skip-btn" class="cinematic-pill-btn skip">${escapeHtml(skipLabel)}</button>
          </div>
        </div>
        <div class="cinematic-bottom-overlay">
          <div class="cinematic-caption">
            <h3>${escapeHtml(title)}</h3>
            <p>${escapeHtml(subtitle)}</p>
          </div>
          <div class="cinematic-progress-track">
            <div id="cinematic-progress-fill" class="cinematic-progress-fill"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  backdropEl.classList.remove('hidden');

  const video = backdropEl.querySelector('#cinematic-video');
  const fill = backdropEl.querySelector('#cinematic-progress-fill');
  const skipBtn = backdropEl.querySelector('#cinematic-skip-btn');
  const muteBtn = backdropEl.querySelector('#cinematic-mute-btn');

  skipBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    finish();
  });

  muteBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!video) return;
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? '🔇' : '🔊';
  });

  backdropEl.onclick = (e) => {
    if (e.target === backdropEl) finish();
  };

  if (video) {
    video.addEventListener('ended', finish);
    video.addEventListener('error', finish);
    video.addEventListener('timeupdate', () => {
      if (fill && video.duration > 0) {
        const pct = Math.min(100, (video.currentTime / video.duration) * 100);
        fill.style.width = `${pct}%`;
      }
    });
    const playPromise = video.play?.();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay blocked -> still allow user to click Skip or tap video
      });
    }
  } else {
    finish();
  }

  return true;
}
