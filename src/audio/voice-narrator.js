/**
 * AstroBit Human Voice Narrator (PT-BR & EN) — zero-dependency audio player.
 * Plays human-recorded mission briefings and victory lines from
 * `assets/voices/<lang>/<levelId>-<kind>.mp3` with automatic music ducking
 * and silent graceful fallback when a recording file is not yet present.
 */

const VALID_KINDS = new Set(['brief', 'win']);

export function getVoiceClipPath(levelId, kind = 'brief', lang = 'pt') {
  if (!levelId || typeof levelId !== 'string') return null;
  const safeKind = VALID_KINDS.has(kind) ? kind : 'brief';
  const safeLang = lang === 'en' ? 'en' : 'pt';
  const cleanId = levelId.replace(/[^a-zA-Z0-9_-]/g, '');
  if (!cleanId) return null;
  return `assets/voices/${safeLang}/${cleanId}-${safeKind}.mp3`;
}

export class VoiceNarrator {
  constructor({ isMuted = () => false, onDuckMusic = null } = {}) {
    this._isMuted = isMuted;
    this._onDuckMusic = onDuckMusic;
    this._audio = null;
    this._missing = new Set();
  }

  stop() {
    if (this._audio) {
      try {
        this._audio.pause();
        this._audio.currentTime = 0;
      } catch {
        // ignore cleanup errors
      }
      this._audio = null;
    }
    this._onDuckMusic?.(false);
  }

  play(levelId, kind = 'brief', lang = 'pt') {
    this.stop();
    if (this._isMuted?.()) return false;
    if (typeof globalThis.Audio !== 'function') return false;

    const src = getVoiceClipPath(levelId, kind, lang);
    if (!src || this._missing.has(src)) return false;

    try {
      const audio = new globalThis.Audio(src);
      audio.volume = 0.95;
      this._audio = audio;

      const release = () => {
        if (this._audio === audio) {
          this._audio = null;
          this._onDuckMusic?.(false);
        }
      };

      audio.addEventListener?.('ended', release);
      audio.addEventListener?.('error', () => {
        this._missing.add(src);
        release();
      });

      this._onDuckMusic?.(true);
      const p = audio.play?.();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          release();
        });
      }
      return true;
    } catch {
      this._onDuckMusic?.(false);
      return false;
    }
  }
}
