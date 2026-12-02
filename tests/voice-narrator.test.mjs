import test from 'node:test';
import assert from 'node:assert/strict';

import { getVoiceClipPath, VoiceNarrator } from '../src/audio/voice-narrator.js';
import { WORLD_1_LEVELS } from '../src/levels/world1-sequencia.js';

test('getVoiceClipPath builds clean bilingual voice paths and VoiceNarrator safely no-ops without Audio', () => {
  assert.equal(getVoiceClipPath('w1-1', 'brief', 'pt'), 'assets/voices/pt/w1-1-brief.mp3');
  assert.equal(getVoiceClipPath('w1-6', 'win', 'en'), 'assets/voices/en/w1-6-win.mp3');
  assert.equal(getVoiceClipPath('', 'brief', 'pt'), null);

  let ducked = false;
  const narrator = new VoiceNarrator({
    isMuted: () => false,
    onDuckMusic: (v) => {
      ducked = v;
    },
  });
  assert.equal(narrator.play('w1-1', 'brief', 'pt'), false);
  assert.equal(ducked, false);
  narrator.stop();
});

test('all 6 Planet Earth (World 1) levels include country-themed titles and progressive coding concepts', () => {
  assert.equal(WORLD_1_LEVELS.length, 6);
  for (const lvl of WORLD_1_LEVELS) {
    assert.ok(lvl.codingConceptPt && lvl.codingConceptEn, `${lvl.id} must define codingConceptPt/En`);
    assert.ok(lvl.titlePt && lvl.titleEn, `${lvl.id} must define themed country title`);
  }
});
