import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  LEVEL_BACKDROPS,
  getLevelBackdrop,
  listBackdropLevelIds,
} from '../src/story/level-backdrops.js';

test('all 6 Planet Earth (World 1) levels have illustrated spaceport backdrops on disk', () => {
  const ids = listBackdropLevelIds();
  assert.equal(ids.length, 6);
  for (let i = 1; i <= 6; i++) {
    const id = `w1-${i}`;
    const meta = getLevelBackdrop(id);
    assert.ok(meta && meta.src.endsWith('.jpg'), `${id} must define JPG backdrop`);
    assert.ok(meta.accent && meta.sparkColor);
    const fullPath = path.resolve(process.cwd(), meta.src);
    assert.equal(fs.existsSync(fullPath), true, `Missing backdrop image: ${meta.src}`);
    assert.ok(fs.statSync(fullPath).size > 20_000, `Backdrop image too small: ${meta.src}`);
  }
  assert.equal(getLevelBackdrop('unknown'), null);
  assert.equal(Object.isFrozen(LEVEL_BACKDROPS), true);
});
