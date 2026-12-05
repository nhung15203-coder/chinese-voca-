'use strict';

const assert = require('assert');
const path = require('path');

function setupMockEnv() {
  const store = new Map();
  global.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear()
  };
  global.window = global;
  global.alert = () => {};
  global.PinyinUtils = require(path.resolve(__dirname, '../../frontend/js/core/pinyin-utils.js'));
}

function run() {
  setupMockEnv();
  const DataStore = require(path.resolve(__dirname, '../../frontend/js/store/data-store.js'));

  assert.strictEqual(DataStore.DEFAULT_SAMPLE_WORDS.length, 1741, 'Phải có đúng 1741 từ HSK 1-6');
  assert.ok(DataStore.getVocabularySets().length >= 7, 'Phải có ít nhất 7 bộ từ mặc định (HSK 1-6 & Tổng hợp)');
  assert.strictEqual(DataStore.getVocabularySetById('set_hsk5').words.length, 300, 'HSK 5 phải có 300 từ');
  assert.strictEqual(DataStore.getVocabularySetById('set_hsk6').words.length, 300, 'HSK 6 phải có 300 từ');

  // CRUD Bộ từ & Từ vựng
  const newSet = DataStore.createVocabularySet('Bộ Test', 'Mô tả test');
  assert.ok(newSet && newSet.id);
  const word = DataStore.addWordToSet(newSet.id, '茶', 'chá', 'Trà', '请喝茶');
  assert.strictEqual(word.hanzi, '茶');
  DataStore.updateWordInSet(newSet.id, word.id, '茶', 'chá', 'Nước trà', '');
  assert.strictEqual(DataStore.getVocabularySetById(newSet.id).words[0].meaning, 'Nước trà');
  DataStore.deleteWordFromSet(newSet.id, word.id);
  assert.strictEqual(DataStore.getVocabularySetById(newSet.id).words.length, 0);
  DataStore.deleteVocabularySet(newSet.id);

  // Import/Export CSV & Shareable URL
  const parsedCsv = DataStore.parseCSVText('Chữ Hán,Pinyin,Nghĩa,Ví dụ\n水,shui3,Nước,喝水');
  assert.strictEqual(parsedCsv.length, 1);
  assert.strictEqual(parsedCsv[0].pinyin, 'shuǐ');

  const extracted = DataStore.extractWordsFromRows([
    ['Hanzi', 'Pinyin', 'Nghĩa'],
    ['书', 'shu1', 'Sách']
  ]);
  assert.strictEqual(extracted.words.length, 1);
  assert.strictEqual(extracted.words[0].pinyin, 'shū');

  const code = DataStore.exportSetToShareableCode('set_hsk1');
  assert.ok(typeof code === 'string' && code.length > 20);
  const imported = DataStore.importSetFromShareableCode(code);
  assert.strictEqual(imported.words.length, 250);

  // Lưu nội dung đã học & checkpoint của học sinh
  const stu = DataStore.getCurrentStudent();
  const learnedRec = DataStore.recordLearnedContent(stu.id, {
    mode: 'flashcard',
    setId: 'set_hsk4',
    setName: 'HSK 4',
    title: 'Học Flashcard (2 từ)',
    accuracy: 100,
    durationSec: 25,
    items: [
      { hanzi: '安排', pinyin: 'ānpái', meaning: 'Sắp xếp', correct: true },
      { hanzi: '安全', pinyin: 'ānquán', meaning: 'An toàn', correct: true }
    ]
  });
  assert.ok(learnedRec && learnedRec.id);
  const logs = DataStore.getLearnedContent(stu.id);
  assert.ok(logs.length >= 1 && logs[0].items.length === 2);

  DataStore.saveLearningCheckpoint(stu.id, 'flashcard_set_hsk4', { index: 12, total: 240 });
  assert.strictEqual(DataStore.getLearningCheckpoint(stu.id, 'flashcard_set_hsk4').index, 12);
  DataStore.clearLearningCheckpoint(stu.id, 'flashcard_set_hsk4');
  assert.strictEqual(DataStore.getLearningCheckpoint(stu.id, 'flashcard_set_hsk4'), null);

  // AuthStore PIN
  assert.strictEqual(DataStore.verifyTeacherPin('1234'), true);
  assert.strictEqual(DataStore.changeTeacherPin('0000', '5678', '5678').success, false);
  assert.strictEqual(DataStore.changeTeacherPin('1234', '5678', '5678').success, true);
  assert.strictEqual(DataStore.verifyTeacherPin('5678'), true);
  DataStore.resetTeacherPinToDefault();
  assert.strictEqual(DataStore.verifyTeacherPin('1234'), true);

  // Đăng nhập cục bộ & fallback khi static host trả về 405
  global.window = { location: { protocol: 'https:' } };
  global.fetch = async () => ({
    ok: false,
    status: 405,
    headers: { get: () => 'text/html' },
    json: async () => { throw new Error('Not JSON'); }
  });
  DataStore.loginWithCredentials('admin', '1234').then(res => {
    assert.strictEqual(res.ok, true);
    assert.strictEqual(res.account.role, 'admin');
  });
  DataStore.loginWithCredentials('hs01', '123456').then(res => {
    assert.strictEqual(res.ok, true);
    assert.strictEqual(res.account.role, 'student');
  });

  // Cập nhật tài khoản, tạo tài khoản, reset mật khẩu & khóa/mở khóa khi không có API backend
  DataStore.updateAdminProfile({
    accountId: 'acc_admin_01',
    username: 'admin',
    displayName: 'Cô Lan Admin',
    currentPassword: '1234',
    newPassword: ''
  }).then(res => {
    assert.strictEqual(res.ok, true);
    assert.strictEqual(res.account.displayName, 'Cô Lan Admin');
  });
  DataStore.createAccount({
    username: 'hs_test99',
    role: 'student',
    displayName: 'Học sinh Test 99',
    password: 'password99'
  }).then(res => {
    assert.strictEqual(res.ok, true);
    assert.strictEqual(res.account.username, 'hs_test99');
  });
}

module.exports = {
  name: 'Frontend / DataStore, ImportExport & AuthStore',
  run
};
