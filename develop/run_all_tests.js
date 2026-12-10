/**
 * Master Node.js Test Runner - Chạy toàn bộ test Frontend & Architecture trong develop/
 * Lệnh chạy: node develop/run_all_tests.js
 */

'use strict';

const suites = [
  require('./frontend/test_pinyin.js'),
  require('./frontend/test_srs.js'),
  require('./frontend/test_dictation.js'),
  require('./frontend/test_ai_chat.js'),
  require('./frontend/test_grammar.js'),
  require('./frontend/test_exam.js'),
  require('./frontend/test_store.js'),
  require('./architecture/test_structure.js')
];

let passed = 0;
let failed = 0;

console.log('\n============================================================');
console.log(' DEVELOP TEST SUITE (FRONTEND & ARCHITECTURE)');
console.log('============================================================');

for (const suite of suites) {
  try {
    suite.run();
    passed++;
    console.log(`  [PASS] ${suite.name}`);
  } catch (err) {
    failed++;
    console.error(`  [FAIL] ${suite.name} -> ${err.message}`);
  }
}

console.log('------------------------------------------------------------');
console.log(` Kết quả JS/Architecture: ${passed}/${suites.length} ĐẠT (${failed} THẤT BẠI)`);
console.log('============================================================\n');

process.exit(failed > 0 ? 1 : 0);
