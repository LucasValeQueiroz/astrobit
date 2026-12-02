import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { getVoiceClipPath, VoiceNarrator } from '../src/audio/voice-narrator.js';
import { WORLD_1_LEVELS } from '../src/levels/world1-sequencia.js';

test('getVoiceClipPath builds clean bilingual voice paths and VoiceNarrator safely no-ops without Audio', () => {
  const ptW1 = getVoiceClipPath('w1-1', 'brief', 'pt');
  const enW1 = getVoiceClipPath('w1-1', 'brief', 'en');
  assert.equal(ptW1, 'assets/voices/pt/w1-1-brief.mp3');
  assert.equal(enW1, 'assets/voices/en/w1-1-brief.mp3');
  assert.equal(fs.existsSync(path.resolve(process.cwd(), ptW1)), true, 'PT-BR w1-1-brief.mp3 must exist');
  assert.equal(fs.existsSync(path.resolve(process.cwd(), enW1)), true, 'EN w1-1-brief.mp3 must exist');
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

test('all 6 Planet Earth (World 1) levels include country-themed titles, coding concepts, and 24 PT/EN voice MP3s', () => {
  assert.equal(WORLD_1_LEVELS.length, 6);
  for (const lvl of WORLD_1_LEVELS) {
    assert.ok(lvl.codingConceptPt && lvl.codingConceptEn, `${lvl.id} must define codingConceptPt/En`);
    assert.ok(lvl.titlePt && lvl.titleEn, `${lvl.id} must define themed country title`);
    for (const lang of ['pt', 'en']) {
      for (const kind of ['brief', 'win']) {
        const rel = getVoiceClipPath(lvl.id, kind, lang);
        assert.equal(
          fs.existsSync(path.resolve(process.cwd(), rel)),
          true,
          `Missing voice narration MP3: ${rel}`
        );
      }
    }
  }
});
