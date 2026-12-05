'use strict';

const assert = require('assert');
const path = require('path');

const AiChatEngine = require(path.resolve(__dirname, '../../frontend/js/core/ai-chat-engine.js'));

function run() {
  const scenarios = AiChatEngine.getScenarios();
  assert.strictEqual(scenarios.length, 12, 'Phải có đủ 12 chủ đề giao tiếp AI (HSK 1-6)');

  const greeting = AiChatEngine.getScenarioById('greeting');
  assert.ok(greeting && greeting.opening && greeting.opening.hanzi);

  const r1 = AiChatEngine.generateReply('你好，我叫安！', 'greeting', 0);
  assert.strictEqual(r1.matched, true);
  assert.ok(r1.reply.hanzi.length > 0 && r1.reply.pinyin.length > 0 && r1.reply.meaning.length > 0);
  assert.ok(Array.isArray(r1.suggestions) && r1.suggestions.length >= 3);

  const r2 = AiChatEngine.generateReply('请给我看一下菜单', 'restaurant', 0);
  assert.strictEqual(r2.matched, true);
  assert.ok(r2.reply.hanzi.includes('菜单'));

  const r3 = AiChatEngine.generateReply('', 'work', 0);
  assert.strictEqual(r3.matched, false);
  assert.ok(r3.reply.hanzi.length > 0);

  // Hỏi đáp tự nhiên (thời gian, cảm ơn, hỏi cách học)
  const rTime = AiChatEngine.generateReply('现在几点？', 'greeting', 0);
  assert.strictEqual(rTime.matched, true);
  assert.ok(rTime.reply.hanzi.includes('点'));

  const rThanks = AiChatEngine.generateReply('谢谢', 'restaurant', 0);
  assert.strictEqual(rThanks.matched, true);
  assert.ok(rThanks.reply.hanzi.includes('不客气'));
}

module.exports = {
  name: 'Frontend / AiChatEngine (Giao tiếp AI HSK 1-4)',
  run
};
