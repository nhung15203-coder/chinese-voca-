'use strict';

const assert = require('assert');
const path = require('path');

const PinyinUtils = require(path.resolve(__dirname, '../../frontend/js/core/pinyin-utils.js'));

function run() {
  assert.strictEqual(PinyinUtils.numberedToAccented('ni3 hao3'), 'nǐ hǎo');
  assert.strictEqual(PinyinUtils.numberedToAccented('lao3shi1'), 'lǎoshī');
  assert.strictEqual(PinyinUtils.numberedToAccented('lv4'), 'lǜ');

  const r1 = PinyinUtils.verifyPinyin('nǐ hǎo', 'nǐ hǎo', true);
  assert.ok(r1.isValid && r1.isExactMatch, 'Phải khớp hoàn toàn');

  const r2 = PinyinUtils.verifyPinyin('ni3 hao3', 'nǐ hǎo', true);
  assert.ok(r2.isValid && r2.isToneMatch, 'Nhập số thanh điệu phải khớp');

  const r3 = PinyinUtils.verifyPinyin('ni hao', 'nǐ hǎo', true);
  assert.ok(!r3.isValid && !r3.isToneMatch, 'Thiếu thanh điệu ở chế độ nghiêm ngặt phải báo lỗi');

  const r4 = PinyinUtils.verifyPinyin('ni hao', 'nǐ hǎo', false);
  assert.ok(r4.isValid && r4.isSyllableMatch, 'Chế độ không nghiêm ngặt phải cho phép bỏ dấu');
}

module.exports = {
  name: 'Frontend / PinyinUtils',
  run
};
