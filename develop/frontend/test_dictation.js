'use strict';

const assert = require('assert');
const path = require('path');

global.PinyinUtils = require(path.resolve(__dirname, '../../frontend/js/core/pinyin-utils.js'));
const DictationEngine = require(path.resolve(__dirname, '../../frontend/js/core/dictation-engine.js'));

function run() {
  const hanziRes = DictationEngine.evaluateAnswer('你好老师', '你好，老师！', 'hanzi');
  assert.strictEqual(hanziRes.isPerfect, true);
  assert.strictEqual(hanziRes.accuracy, 100);

  const pinyinRes = DictationEngine.evaluateAnswer('ni3 hao3 lao3shi1', 'nǐ hǎo, lǎoshī!', 'pinyin');
  assert.strictEqual(pinyinRes.isPerfect, true);
  assert.strictEqual(pinyinRes.accuracy, 100);

  const speechRes = DictationEngine.evaluateSpeechAnswer('你好老师', '你好，老师！');
  assert.strictEqual(speechRes.accuracy, 100);
}

module.exports = {
  name: 'Frontend / DictationEngine',
  run
};
