'use strict';

const assert = require('assert');
const path = require('path');

global.GrammarData = [];
require(path.resolve(__dirname, '../../frontend/js/data/grammar_hsk1_2.js'));
require(path.resolve(__dirname, '../../frontend/js/data/grammar_hsk3_4.js'));
require(path.resolve(__dirname, '../../frontend/js/data/grammar_hsk5_6.js'));

function run() {
  const cards = global.GrammarData;
  assert.ok(Array.isArray(cards), 'GrammarData must be an array');
  assert.strictEqual(cards.length, 90, 'Must have 90 grammar cards across HSK 1-6');

  const levels = ['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6'];
  const counts = {};
  const ids = new Set();

  cards.forEach((card) => {
    assert.ok(card.id && !ids.has(card.id), `Duplicate or missing id: ${card.id}`);
    ids.add(card.id);
    assert.ok(levels.includes(card.level), `Invalid level: ${card.level}`);
    counts[card.level] = (counts[card.level] || 0) + 1;

    assert.ok(card.category && card.title && card.formula && card.usage, `Missing core fields on ${card.id}`);
    assert.ok(Array.isArray(card.examples) && card.examples.length >= 2, `Need >=2 examples on ${card.id}`);
    card.examples.forEach((ex) => {
      assert.ok(ex.zh && ex.pinyin && ex.vi, `Incomplete example on ${card.id}`);
    });
    assert.ok(card.quiz && card.quiz.prompt && Array.isArray(card.quiz.options) && card.quiz.options.length >= 2, `Incomplete quiz on ${card.id}`);
    assert.ok(typeof card.quiz.answer === 'number' && card.quiz.answer >= 0 && card.quiz.answer < card.quiz.options.length, `Invalid quiz answer index on ${card.id}`);
  });

  levels.forEach((lvl) => {
    assert.strictEqual(counts[lvl], 15, `Expected 15 grammar cards for ${lvl}, got ${counts[lvl]}`);
  });
}

module.exports = {
  name: 'Frontend / GrammarData (90 thẻ ngữ pháp HSK 1-6)',
  run
};
