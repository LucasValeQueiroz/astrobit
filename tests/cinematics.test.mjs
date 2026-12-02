import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  CINEMATIC_CLIPS,
  STORY_CINEMATICS,
  getCinematicForLevel,
  getStoryCinematicSrc,
  listCinematicLevelIds,
} from '../src/story/cinematics.js';
import { LEVEL_STORIES } from '../src/story/campaign-story.js';

test('CINEMATIC_CLIPS entries reference existing MP4 assets and expose bilingual metadata', () => {
  const ids = listCinematicLevelIds();
  assert.ok(ids.includes('w1-1'), 'Brazil Base 1-1 cinematic must be registered');
  assert.ok(ids.includes('w1-2'), 'USA Base 1-2 cinematic must be registered');
  assert.ok(ids.includes('w1-3'), 'Europe Base 1-3 cinematic must be registered');
  assert.ok(ids.includes('w1-4'), 'Africa Base 1-4 cinematic must be registered');
  assert.ok(ids.includes('w1-5'), 'China Base 1-5 cinematic must be registered');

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
  assert.equal(getStoryCinematicSrc('intro-1'), STORY_CINEMATICS['intro-1']);
  assert.equal(getStoryCinematicSrc('intro-2'), STORY_CINEMATICS['intro-2']);
  assert.equal(getStoryCinematicSrc('ending-1'), STORY_CINEMATICS['ending-1']);
  assert.ok(ids.includes('w1-6'), 'Japan Base 1-6 cinematic must be registered');
  assert.ok(ids.includes('w2-1'), 'Gear Planet World 2-1 cinematic must be registered');
  assert.ok(ids.includes('w3-1'), 'Laser Belt World 3-1 cinematic must be registered');
  assert.ok(ids.includes('w4-1'), 'Function Station World 4-1 cinematic must be registered');
  assert.ok(ids.includes('w5-1'), 'Engineer Nebula World 5-1 cinematic must be registered');
  assert.ok(ids.includes('w6-1'), 'Wormhole Dimension World 6-1 cinematic must be registered');
  assert.ok(ids.includes('w7-1'), 'Frozen Planet World 7-1 cinematic must be registered');
  assert.ok(ids.includes('w8-1'), 'Cosmic Twins World 8-1 cinematic must be registered');
  assert.equal(fs.existsSync(path.resolve(process.cwd(), STORY_CINEMATICS['intro-1'])), true);
  assert.equal(fs.existsSync(path.resolve(process.cwd(), STORY_CINEMATICS['intro-2'])), true);
  assert.equal(fs.existsSync(path.resolve(process.cwd(), STORY_CINEMATICS['ending-1'])), true);
});

test('all 6 Planet Earth (World 1) missions define bilingual Before/After robotics lessons', () => {
  for (let i = 1; i <= 6; i++) {
    const s = LEVEL_STORIES[`w1-${i}`];
    assert.ok(s, `Missing LEVEL_STORIES entry for w1-${i}`);
    assert.ok(s.beforePt && s.beforeEn, `w1-${i} must define beforePt/beforeEn`);
    assert.ok(s.afterPt && s.afterEn, `w1-${i} must define afterPt/afterEn`);
    assert.ok(s.lessonPt && s.lessonEn, `w1-${i} must define robotics lessonPt/lessonEn`);
  }
});
