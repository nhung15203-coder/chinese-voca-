'use strict';

const assert = require('assert');
const path = require('path');

const SRSEngine = require(path.resolve(__dirname, '../../frontend/js/core/srs-engine.js'));

function run() {
  let stat = SRSEngine.createInitialWordStat();
  assert.strictEqual(stat.status, SRSEngine.STATUS.NEW);

  stat = SRSEngine.updateWordMemory(stat, true);
  assert.strictEqual(stat.correctCount, 1);
  assert.strictEqual(stat.streak, 1);

  stat = SRSEngine.updateWordMemory(stat, true);
  stat = SRSEngine.updateWordMemory(stat, true);
  assert.strictEqual(stat.status, SRSEngine.STATUS.MASTERED);

  stat = SRSEngine.updateWordMemory(stat, false);
  assert.strictEqual(stat.streak, 0);
  assert.strictEqual(stat.status, SRSEngine.STATUS.REVIEW);
}

module.exports = {
  name: 'Frontend / SRSEngine',
  run
};
