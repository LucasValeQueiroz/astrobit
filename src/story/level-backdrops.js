/**
 * AstroBit Illustrated Level Backdrop Registry — 100% pure, DOM-free.
 * Maps campaign levels to rich 2D stylized spaceport backdrop artwork rendered
 * behind the suspended metallic puzzle board inside SpaceCanvasRenderer.
 */

export const LEVEL_BACKDROPS = Object.freeze({
  'w1-1': Object.freeze({
    id: 'w1-1',
    src: 'assets/backdrops/w1-1.jpg',
    accent: '#38bdf8',
    sparkColor: '#fb7185',
  }),
  'w1-2': Object.freeze({
    id: 'w1-2',
    src: 'assets/backdrops/w1-2.jpg',
    accent: '#fbbf24',
    sparkColor: '#f97316',
  }),
  'w1-3': Object.freeze({
    id: 'w1-3',
    src: 'assets/backdrops/w1-3.jpg',
    accent: '#34d399',
    sparkColor: '#38bdf8',
  }),
  'w1-4': Object.freeze({
    id: 'w1-4',
    src: 'assets/backdrops/w1-4.jpg',
    accent: '#f59e0b',
    sparkColor: '#c084fc',
  }),
  'w1-5': Object.freeze({
    id: 'w1-5',
    src: 'assets/backdrops/w1-5.jpg',
    accent: '#22d3ee',
    sparkColor: '#38bdf8',
  }),
  'w1-6': Object.freeze({
    id: 'w1-6',
    src: 'assets/backdrops/w1-6.jpg',
    accent: '#f472b6',
    sparkColor: '#fde047',
  }),
});

export function getLevelBackdrop(levelId) {
  if (!levelId || typeof levelId !== 'string') return null;
  return LEVEL_BACKDROPS[levelId] || null;
}

export function listBackdropLevelIds() {
  return Object.keys(LEVEL_BACKDROPS);
}
