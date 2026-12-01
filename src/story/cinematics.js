/**
 * AstroBit Cinematic Video Transition Registry — 100% pure, DOM-free.
 * Maps campaign levels (or worlds) to short Google Flow (Veo) arrival MP4 clips
 * stored in `assets/cinematics/`, with automatic fallback when a clip is absent.
 */

export const CINEMATIC_CLIPS = Object.freeze({
  'w1-1': Object.freeze({
    id: 'w1-1',
    src: 'assets/cinematics/w1-1.mp4',
    badgePt: '🇧🇷 BASE ALCÂNTARA · BRASIL',
    badgeEn: '🇧🇷 ALCÂNTARA LAUNCH BASE · BRAZIL',
    titlePt: 'Pousando no Brasil!',
    titleEn: 'Landing in Brazil!',
    subtitlePt: 'Nave Estrela-1 descendo na costa tropical para a Missão 1-1...',
    subtitleEn: 'Starship Estrela-1 descending to the tropical launchpad for Mission 1-1...',
  }),
  'w1-2': Object.freeze({
    id: 'w1-2',
    src: 'assets/cinematics/w1-2.mp4',
    badgePt: '🇺🇸 CABO CANAVERAL · EUA',
    badgeEn: '🇺🇸 CAPE CANAVERAL · USA',
    titlePt: 'Chegando nos Estados Unidos!',
    titleEn: 'Arriving in the USA!',
    subtitlePt: 'Nave Estrela-1 alinhando nas torres espaciais para a Missão 1-2...',
    subtitleEn: 'Starship Estrela-1 aligning with the spaceport towers for Mission 1-2...',
  }),
});

export const STORY_CINEMATICS = Object.freeze({
  'intro-1': 'assets/cinematics/intro-beacon.mp4',
  'ending-1': 'assets/cinematics/ending-victory.mp4',
});

export function getStoryCinematicSrc(sceneId) {
  if (!sceneId || typeof sceneId !== 'string') return null;
  return STORY_CINEMATICS[sceneId] || null;
}

/**
 * Returns the cinematic clip metadata for a given level ID, or `null` if none exists.
 */
export function getCinematicForLevel(levelId) {
  if (!levelId || typeof levelId !== 'string') return null;
  return CINEMATIC_CLIPS[levelId] || null;
}

export function listCinematicLevelIds() {
  return Object.keys(CINEMATIC_CLIPS);
}
