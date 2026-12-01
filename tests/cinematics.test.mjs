import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  CINEMATIC_CLIPS,
  getCinematicForLevel,
  listCinematicLevelIds,
} from '../src/story/cinematics.js';

test('CINEMATIC_CLIPS entries reference existing MP4 assets and expose bilingual metadata', () => {
  const ids = listCinematicLevelIds();
  assert.ok(ids.includes('w1-1'), 'Brazil Base 1-1 cinematic must be registered');
  assert.ok(ids.includes('w1-2'), 'USA Base 1-2 cinematic must be registered');

  for (const id of ids) {
    const clip = getCinematicForLevel(id);
    assert.ok(clip && clip.src.endsWith('.mp4'));
    assert.ok(clip.badgePt && clip.badgeEn && clip.titlePt && clip.titleEn);
    const fullPath = path.resolve(process.cwd(), clip.src);
    assert.equal(fs.existsSync(fullPath), true, `Missing cinematic MP4 file: ${clip.src}`);
    assert.ok(fs.statSync(fullPath).size > 100_000, `Cinematic MP4 seems empty: ${clip.src}`);
  }

  assert.equal(getCinematicForLevel('nonexistent-level'), null);
  assert.equal(Object.isFrozen(CINEMATIC_CLIPS), true);
});
