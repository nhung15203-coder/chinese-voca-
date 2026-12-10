'use strict';

const assert = require('assert');
const path = require('path');

const ExamGenerator = require(path.resolve(__dirname, '../../frontend/js/core/exam-generator.js'));
global.GrammarData = [];
require(path.resolve(__dirname, '../../frontend/js/data/grammar_hsk1_2.js'));

const sampleVocab = [
  { id: 'v1', hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'Xin chào' },
  { id: 'v2', hanzi: '谢谢', pinyin: 'xièxie', meaning: 'Cảm ơn' },
  { id: 'v3', hanzi: '再见', pinyin: 'zàijiàn', meaning: 'Tạm biệt' },
  { id: 'v4', hanzi: '老师', pinyin: 'lǎoshī', meaning: 'Giáo viên' },
  { id: 'v5', hanzi: '学生', pinyin: 'xuésheng', meaning: 'Học sinh' },
  { id: 'v6', hanzi: '朋友', pinyin: 'péngyou', meaning: 'Bạn bè' }
];

function run() {
  const cfg = {
    id: 'exam_test_1',
    title: 'Kiểm tra HSK 1 mẫu',
    totalQuestions: 12,
    durationMin: 15,
    types: ['hanzi_to_vi', 'pinyin_to_hanzi', 'listen_to_meaning', 'grammar'],
    grammarLevels: ['HSK 1'],
    seed: 'seed_abc_123'
  };

  const q1 = ExamGenerator.generateExamQuestions(cfg, sampleVocab, global.GrammarData);
  const q2 = ExamGenerator.generateExamQuestions(cfg, sampleVocab, global.GrammarData);
  assert.strictEqual(q1.length, 12, 'Must generate exact requested question count');
  assert.deepStrictEqual(q1.map((x) => x.prompt), q2.map((x) => x.prompt), 'Same seed must produce deterministic questions');

  q1.forEach((q) => {
    assert.ok(q.prompt && Array.isArray(q.options) && q.options.length >= 2);
    assert.ok(q.answer >= 0 && q.answer < q.options.length);
  });

  const answers = {};
  q1.forEach((q, idx) => {
    answers[idx] = idx < 9 ? q.answer : (q.answer + 1) % q.options.length;
  });
  const result = ExamGenerator.gradeExam(q1, answers);
  assert.strictEqual(result.correctCount, 9);
  assert.strictEqual(result.totalCount, 12);
  assert.strictEqual(result.score100, 75);
  assert.strictEqual(result.score10, 7.5);
  assert.strictEqual(result.passed, true);

  const token = ExamGenerator.encodeExamConfig(cfg);
  const decoded = ExamGenerator.decodeExamConfig(token);
  assert.strictEqual(decoded.id, cfg.id);
  assert.strictEqual(decoded.title, cfg.title);
}

module.exports = {
  name: 'Frontend / ExamGenerator (Sinh đề & Chấm điểm tự động)',
  run
};
