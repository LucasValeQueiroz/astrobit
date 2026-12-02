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
  'w1-3': Object.freeze({
    id: 'w1-3',
    src: 'assets/cinematics/w1-3.mp4',
    badgePt: '🇪🇺 KOUROU · EUROPA',
    badgeEn: '🇪🇺 KOUROU SPACEPORT · EUROPE',
    titlePt: 'Pousando na Europa!',
    titleEn: 'Landing in Europe!',
    subtitlePt: 'AstroBit e Drone Faísca descendo nos painéis solares de Kourou para a Missão 1-3...',
    subtitleEn: 'AstroBit & Spark Drone descending by Kourou’s solar arrays for Mission 1-3...',
  }),
  'w1-4': Object.freeze({
    id: 'w1-4',
    src: 'assets/cinematics/w1-4.mp4',
    badgePt: '🌍 OBSERVATÓRIO · ÁFRICA',
    badgeEn: '🌍 SAVANNA OBSERVATORY · AFRICA',
    titlePt: 'Chegando na África!',
    titleEn: 'Arriving in Africa!',
    subtitlePt: 'Nave Estrela-1 pousando nos radiotelescópios ao pôr do sol para a Missão 1-4...',
    subtitleEn: 'Starship Estrela-1 landing by the sunset radio telescopes for Mission 1-4...',
  }),
  'w1-5': Object.freeze({
    id: 'w1-5',
    src: 'assets/cinematics/w1-5.mp4',
    badgePt: '🇨🇳 WENCHANG · CHINA',
    badgeEn: '🇨🇳 WENCHANG SPACEPORT · CHINA',
    titlePt: 'Pousando na China!',
    titleEn: 'Landing in China!',
    subtitlePt: 'Nave Estrela-1 cruzando a ponte de fibra óptica iluminada para a Missão 1-5...',
    subtitleEn: 'Starship Estrela-1 crossing the glowing fiber-optic bridge for Mission 1-5...',
  }),
  'w1-6': Object.freeze({
    id: 'w1-6',
    src: 'assets/cinematics/w1-6.mp4',
    badgePt: '🇯🇵 TANEGASHIMA · JAPÃO',
    badgeEn: '🇯🇵 TANEGASHIMA SPACEPORT · JAPAN',
    titlePt: 'Pousando no Japão!',
    titleEn: 'Landing in Japan!',
    subtitlePt: 'Nave Estrela-1 atravessando pétalas de cerejeira rumo à pista orbital da Missão 1-6...',
    subtitleEn: 'Starship Estrela-1 gliding through cherry blossoms to the orbital pad for Mission 1-6...',
  }),
  'w2-1': Object.freeze({
    id: 'w2-1',
    src: 'assets/cinematics/w2-1.mp4',
    badgePt: '⚙️ PLANETA DAS ENGRENAGENS · MUNDO 2',
    badgeEn: '⚙️ GEAR PLANET · WORLD 2',
    titlePt: 'Chegando ao Planeta das Engrenagens!',
    titleEn: 'Arriving at Gear Planet!',
    subtitlePt: 'Nave Estrela-1 saindo do túnel de dobra entre engrenagens gigantes para a Missão 2-1...',
    subtitleEn: 'Starship Estrela-1 emerging from warp between giant golden gears for Mission 2-1...',
  }),
  'w8-1': Object.freeze({
    id: 'w8-1',
    src: 'assets/cinematics/w8-1.mp4',
    badgePt: '🤝 GÊMEOS CÓSMICOS · MUNDO 8',
    badgeEn: '🤝 COSMIC TWINS · WORLD 8',
    titlePt: 'Reencontro com a AstroByte!',
    titleEn: 'Reunion with AstroByte!',
    subtitlePt: 'AstroBit e AstroByte se unem sob duas estrelas binárias para a Missão 8-1...',
    subtitleEn: 'AstroBit and AstroByte team up beneath twin binary stars for Mission 8-1...',
  }),
});

export const STORY_CINEMATICS = Object.freeze({
  'intro-1': 'assets/cinematics/intro-beacon.mp4',
  'intro-2': 'assets/cinematics/intro-2.mp4',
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
