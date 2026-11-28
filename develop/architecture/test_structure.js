'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT_DIR = path.resolve(__dirname, '../..');

function checkLineLimits() {
  const MAX_LINES = 1000;
  const violations = [];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '__pycache__') continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (fullPath.includes(path.join('frontend', 'js', 'vendor'))) continue;
        walk(fullPath);
      } else if (/\.(py|js|html|css)$/i.test(entry.name)) {
        const lineCount = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/).length;
        if (lineCount > MAX_LINES) {
          violations.push(`${path.relative(ROOT_DIR, fullPath)} (${lineCount} dòng)`);
        }
      }
    }
  }

  walk(ROOT_DIR);
  assert.strictEqual(violations.length, 0, 'File vượt quá 1000 dòng: ' + violations.join(', '));
}

function checkHtmlReferences() {
  const checkHtml = (relHtmlPath) => {
    const htmlPath = path.join(ROOT_DIR, relHtmlPath);
    const htmlDir = path.dirname(htmlPath);
    const content = fs.readFileSync(htmlPath, 'utf8');
    const matches = [...content.matchAll(/<(?:script[^>]+src|link[^>]+href)="([^"]+)"/g)];
    for (const m of matches) {
      const ref = m[1];
      if (/^https?:\/\//i.test(ref)) continue;
      const target = path.resolve(htmlDir, ref);
      assert.ok(fs.existsSync(target), `Thiếu file tham chiếu trong ${relHtmlPath}: ${ref}`);
      if (target.endsWith('.js') && !target.includes(path.join('frontend', 'js', 'vendor'))) {
        new vm.Script(fs.readFileSync(target, 'utf8'), { filename: target });
      }
    }
  };

  checkHtml(path.join('frontend', 'index.html'));
  checkHtml(path.join('develop', 'frontend', 'test_suite.html'));
}

function checkBatchAndRootLayout() {
  const required = [
    'AGENTS.md',
    'KHOI_DONG.bat',
    'backend/server.py',
    'backend/config.py',
    'backend/storage.py',
    'backend/auth_service.py',
    'backend/api_routes.py',
    'backend/http_handler.py',
    'frontend/index.html',
    'scripts/CHIA_SE_MANG_NOI_BO.bat',
    'scripts/CHAY_KIEM_THU.bat',
    'scripts/DAY_LEN_GITHUB.bat',
    'templates/mau_tu_vung_tieng_trung.xlsx',
    'docs/HUONG_DAN_SU_DUNG.html'
  ];
  for (const rel of required) {
    assert.ok(fs.existsSync(path.join(ROOT_DIR, rel)), `Thiếu file: ${rel}`);
  }

  // Tuyệt đối không cho phép file mã nguồn (.py, .js, .html, .css) nằm ở thư mục gốc
  const rootEntries = fs.readdirSync(ROOT_DIR, { withFileTypes: true });
  const forbiddenRootFiles = rootEntries
    .filter(e => e.isFile() && /\.(py|js|html|css)$/i.test(e.name))
    .map(e => e.name);
  assert.strictEqual(
    forbiddenRootFiles.length,
    0,
    'Tuyệt đối không để file mã nguồn ở thư mục gốc: ' + forbiddenRootFiles.join(', ')
  );

  const batFiles = [
    'KHOI_DONG.bat',
    'scripts/CHIA_SE_MANG_NOI_BO.bat',
    'scripts/CHAY_KIEM_THU.bat',
    'scripts/DAY_LEN_GITHUB.bat'
  ];
  for (const rel of batFiles) {
    const buf = fs.readFileSync(path.join(ROOT_DIR, rel));
    assert.ok(!(buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF), `${rel} không được chứa UTF-8 BOM`);
    const text = buf.toString('utf8');
    assert.ok(text.includes('\r\n'), `${rel} phải dùng xuống dòng CRLF`);
    assert.ok(!/echo\s+.*(<<|>>)/i.test(text), `${rel} chứa << hoặc >> chưa escape trong echo`);
  }
}

function run() {
  checkLineLimits();
  checkHtmlReferences();
  checkBatchAndRootLayout();
}

module.exports = {
  name: 'Architecture / Structure, Line Limits & Integrity',
  run
};
