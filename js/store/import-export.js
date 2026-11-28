/**
 * CHINESE VOCABULARY MASTER - IMPORT / EXPORT & SHARE MODULE
 * Xử lý nhập/xuất Excel (.xlsx), CSV, Google Sheets, sao lưu JSON và chia sẻ qua URL
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ImportExportStore = factory();
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this), function () {
  'use strict';

  function createImportExport(deps) {
    const {
      getState,
      getVocabularySetById,
      createVocabularySet,
      saveDatabase,
      replaceDatabaseState,
      getRoot
    } = deps;

    /**
     * Tự động nhận diện các cột Chữ Hán, Pinyin, Nghĩa, Ví dụ từ ma trận dữ liệu Excel/CSV
     */
    function extractWordsFromRows(rawRows) {
      if (!rawRows || !Array.isArray(rawRows) || rawRows.length === 0) {
        return { words: [], headers: [], detectedCols: { hanziCol: 0, pinyinCol: 1, meaningCol: 2, exampleCol: -1 }, rawRows: [], numCols: 4 };
      }

      const validRows = rawRows.filter(row =>
        Array.isArray(row) && row.some(cell => cell !== null && cell !== undefined && String(cell).trim().length > 0)
      );

      if (validRows.length === 0) {
        return { words: [], headers: [], detectedCols: { hanziCol: 0, pinyinCol: 1, meaningCol: 2, exampleCol: -1 }, rawRows: [], numCols: 4 };
      }

      const numCols = Math.max(...validRows.map(r => (Array.isArray(r) ? r.length : 0)), 4);

      let isHeader = false;
      let headerRowIndex = -1;
      let hanziCol = -1;
      let pinyinCol = -1;
      let meaningCol = -1;
      let exampleCol = -1;

      const maxScanHeaders = Math.min(validRows.length, 7);
      for (let r = 0; r < maxScanHeaders; r++) {
        const row = validRows[r];
        let matches = 0;
        let tempHanzi = -1, tempPinyin = -1, tempMeaning = -1, tempExample = -1;

        row.forEach((cell, idx) => {
          const text = String(cell || '').trim().toLowerCase();
          if (!text) return;

          if (/^(chữ\s*hán|hán\s*tự|hanzi|tiếng\s*trung|chinese|character|từ\s*vựng|từ\s*mới|mặt\s*chữ|word|simplified|characters)$/i.test(text) ||
              /(chữ\s*hán|hán\s*tự|hanzi|tiếng\s*trung)/i.test(text)) {
            tempHanzi = idx;
            matches++;
          } else if (/^(pinyin|phiên\s*âm|bính\s*âm|cách\s*đọc|phát\s*âm|pronunciation)$/i.test(text) ||
                     /(pinyin|phiên\s*âm|bính\s*âm)/i.test(text)) {
            tempPinyin = idx;
            matches++;
          } else if (/^(nghĩa|tiếng\s*việt|dịch\s*nghĩa|ý\s*nghĩa|giải\s*thích|meaning|vietnamese|dịch|definition|translation)$/i.test(text) ||
                     /(nghĩa|tiếng\s*việt|dịch)/i.test(text)) {
            tempMeaning = idx;
            matches++;
          } else if (/^(ví\s*dụ|câu\s*ví\s*dụ|minh\s*họa|example|sentence|đặt\s*câu|ghi\s*chú|note)$/i.test(text) ||
                     /(ví\s*dụ|example)/i.test(text)) {
            tempExample = idx;
          }
        });

        if (matches >= 2 || (matches >= 1 && (tempHanzi !== -1 || tempPinyin !== -1))) {
          headerRowIndex = r;
          isHeader = true;
          hanziCol = tempHanzi;
          pinyinCol = tempPinyin;
          meaningCol = tempMeaning;
          exampleCol = tempExample;
          break;
        }
      }

      const dataStartRow = isHeader ? (headerRowIndex + 1) : 0;
      const headers = isHeader ? validRows[headerRowIndex].map(c => String(c || '').trim()) : [];

      if (hanziCol === -1 || pinyinCol === -1 || meaningCol === -1) {
        const sampleRows = validRows.slice(dataStartRow, Math.min(validRows.length, dataStartRow + 20));
        const colScores = [];

        for (let c = 0; c < numCols; c++) {
          let hanziScore = 0;
          let pinyinScore = 0;
          let vietnameseScore = 0;

          sampleRows.forEach(row => {
            const val = String(row[c] || '').trim();
            if (!val) return;

            const hanziChars = (val.match(/[\u4e00-\u9fa5]/g) || []).length;
            if (hanziChars > 0) {
              hanziScore += /^[\u4e00-\u9fa5]{1,8}$/.test(val) ? 6 : 3;
            }

            if (/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/i.test(val) || /[a-z]+[1-5]/i.test(val) || /^[a-zA-Z\s:'’]+$/.test(val)) {
              if (/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/i.test(val) || /[a-z]+[1-5]/i.test(val)) {
                pinyinScore += 6;
              } else if (!/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(val) && val.length < 30) {
                pinyinScore += 2;
              }
            }

            if (/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(val)) {
              vietnameseScore += 5;
            } else if (val.length > 1 && !/[\u4e00-\u9fa5]/.test(val) && !/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/.test(val)) {
              vietnameseScore += 1;
            }
          });

          colScores.push({ colIndex: c, hanziScore, pinyinScore, vietnameseScore });
        }

        if (hanziCol === -1) {
          const bestHanzi = [...colScores].sort((a, b) => b.hanziScore - a.hanziScore)[0];
          if (bestHanzi && bestHanzi.hanziScore > 0) hanziCol = bestHanzi.colIndex;
        }
        if (pinyinCol === -1) {
          const bestPinyin = [...colScores].filter(c => c.colIndex !== hanziCol).sort((a, b) => b.pinyinScore - a.pinyinScore)[0];
          if (bestPinyin && bestPinyin.pinyinScore > 0) pinyinCol = bestPinyin.colIndex;
        }
        if (meaningCol === -1) {
          const bestMeaning = [...colScores].filter(c => c.colIndex !== hanziCol && c.colIndex !== pinyinCol).sort((a, b) => b.vietnameseScore - a.vietnameseScore)[0];
          if (bestMeaning && bestMeaning.vietnameseScore > 0) meaningCol = bestMeaning.colIndex;
        }

        if (hanziCol === -1) hanziCol = 0;
        if (pinyinCol === -1) pinyinCol = (hanziCol === 0 ? 1 : 0);
        if (meaningCol === -1) {
          meaningCol = [0, 1, 2, 3].find(idx => idx !== hanziCol && idx !== pinyinCol) || 2;
        }
        if (exampleCol === -1) {
          exampleCol = [0, 1, 2, 3, 4].find(idx => idx !== hanziCol && idx !== pinyinCol && idx !== meaningCol) || -1;
        }
      }

      const rootRef = getRoot();
      const words = [];
      for (let i = dataStartRow; i < validRows.length; i++) {
        const row = validRows[i];
        const hanzi = String(row[hanziCol] || '').trim();
        let pinyin = String(row[pinyinCol] || '').trim();
        const meaning = String(row[meaningCol] || '').trim();
        const example = exampleCol !== -1 ? String(row[exampleCol] || '').trim() : '';

        if (/^(chữ\s*hán|hanzi|pinyin|nghĩa|stt)$/i.test(hanzi)) continue;

        if (rootRef.PinyinUtils && /[1-5]/.test(pinyin)) {
          pinyin = rootRef.PinyinUtils.numberedToAccented(pinyin);
        }

        if (hanzi && (pinyin || meaning)) {
          words.push({
            hanzi,
            pinyin: pinyin || hanzi,
            meaning: meaning || 'Chưa có nghĩa',
            example
          });
        }
      }

      return {
        words,
        headers,
        detectedCols: { hanziCol, pinyinCol, meaningCol, exampleCol },
        rawRows: validRows,
        numCols
      };
    }

    /**
     * Đọc và phân tích mảng nhị phân từ file Excel (.xlsx / .xls / .xlsm / .xlsb)
     */
    function parseExcelArrayBuffer(arrayBuffer) {
      if (typeof XLSX === 'undefined') {
        throw new Error('Thư viện SheetJS (XLSX) chưa được nạp. Vui lòng kiểm tra file js/vendor/xlsx.full.min.js.');
      }

      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
        throw new Error('File Excel không có trang tính (Sheet) nào.');
      }

      const sheetNames = workbook.SheetNames;
      const allSheetsData = {};
      let bestSheetName = sheetNames[0];
      let maxHanziCount = -1;

      sheetNames.forEach(sName => {
        const sheet = workbook.Sheets[sName];
        if (!sheet) return;
        const rawRows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
        allSheetsData[sName] = rawRows;

        let hanziCount = 0;
        rawRows.forEach(row => {
          if (Array.isArray(row)) {
            row.forEach(cell => {
              const str = String(cell || '');
              const match = str.match(/[\u4e00-\u9fa5]/g);
              if (match) hanziCount += match.length;
            });
          }
        });

        if (hanziCount > maxHanziCount) {
          maxHanziCount = hanziCount;
          bestSheetName = sName;
        }
      });

      const activeRawRows = allSheetsData[bestSheetName] || [];
      const result = extractWordsFromRows(activeRawRows);
      result.sheetNames = sheetNames;
      result.activeSheetName = bestSheetName;
      result.allSheetsData = allSheetsData;

      return result;
    }

    function exportSetToXLSX(setId) {
      const setObj = getVocabularySetById(setId);
      if (!setObj) return;

      if (typeof XLSX === 'undefined') {
        exportSetToCSV(setId);
        return;
      }

      const data = [['Chữ Hán', 'Pinyin', 'Nghĩa tiếng Việt', 'Ví dụ minh họa']];
      setObj.words.forEach(w => {
        data.push([w.hanzi || '', w.pinyin || '', w.meaning || '', w.example || '']);
      });

      const worksheet = XLSX.utils.aoa_to_sheet(data);
      worksheet['!cols'] = [{ wch: 15 }, { wch: 20 }, { wch: 30 }, { wch: 45 }];

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Từ vựng tiếng Trung');

      const cleanTitle = setObj.title.replace(/[^a-zA-Z0-9_\u00C0-\u024F\u1E00-\u1EFF]/g, '_');
      XLSX.writeFile(workbook, `${cleanTitle}.xlsx`);
    }

    function extractGoogleId(url) {
      if (!url) return null;
      url = url.trim();

      const sheetMatch = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      if (sheetMatch && sheetMatch[1]) return { type: 'sheet', id: sheetMatch[1] };

      const driveFileMatch = url.match(/\/file\/d\/([a-zA-Z0-9-_]+)/);
      if (driveFileMatch && driveFileMatch[1]) return { type: 'drive_file', id: driveFileMatch[1] };

      const paramMatch = url.match(/[?&]id=([a-zA-Z0-9-_]+)/);
      if (paramMatch && paramMatch[1]) return { type: 'drive_file', id: paramMatch[1] };

      if (/^[a-zA-Z0-9-_]{20,}$/.test(url)) return { type: 'sheet', id: url };

      return null;
    }

    async function fetchGoogleSheetData(url) {
      const extracted = extractGoogleId(url);
      if (!extracted) {
        throw new Error('Đường link Google Drive / Google Sheets không đúng định dạng. Vui lòng kiểm tra lại đường link!');
      }

      const gvizUrl = `https://docs.google.com/spreadsheets/d/${extracted.id}/gviz/tq?tqx=out:csv`;
      const exportUrl = `https://docs.google.com/spreadsheets/d/${extracted.id}/export?format=csv`;

      let csvText = null;
      if (typeof window !== 'undefined' && window.location && window.location.protocol && window.location.protocol.startsWith('http')) {
        try {
          const proxyResp = await fetch('/api/google-sheet?url=' + encodeURIComponent(url));
          if (proxyResp.ok) {
            const proxyData = await proxyResp.json();
            if (proxyData && proxyData.ok && proxyData.csv) {
              csvText = proxyData.csv;
            }
          }
        } catch (eProxy) {
          // Fallback sang gọi trực tiếp
        }
      }

      if (!csvText) {
        try {
          const resp = await fetch(gvizUrl);
          if (resp.ok) csvText = await resp.text();
          else throw new Error(`HTTP ${resp.status}`);
      } catch (e1) {
        try {
          const resp2 = await fetch(exportUrl);
          if (resp2.ok) csvText = await resp2.text();
          else throw new Error(`HTTP ${resp2.status}`);
        } catch (e2) {
          // Fallback failed
        }
      }
      }

      if (!csvText) {
        if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
          throw new Error('Bạn đang mở phần mềm trực tiếp từ máy tính (giao thức file://), nên trình duyệt chặn kết nối trực tiếp đến Google.\n\n👉 Cách xử lý siêu nhanh (1 giây):\n1. Mở trang Google Sheets của Thầy/Cô, bấm Ctrl + A (chọn tất cả) rồi Ctrl + C (sao chép).\n2. Sang phần mềm bấm nút "📋 Dán nhanh từ bộ nhớ tạm (Clipboard)" là xong ngay lập tức!');
        }
        throw new Error('Không thể tải dữ liệu tự động. Vui lòng đảm bảo bảng tính Google Sheets đã được chia sẻ ở chế độ: "Bất kỳ ai có đường liên kết đều có thể xem" (Anyone with the link can view).\n\n💡 Mẹo nhanh nhất: Thầy/Cô có thể bấm Ctrl+A rồi Ctrl+C trên Google Sheets, sau đó bấm nút "Dán nhanh từ Clipboard" vào đây!');
      }

      const lines = csvText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
      const rawRows = lines.map(line => {
        const re = /(?:,|\n|^)("(?:(?:"")*[^"]*)*"|[^",\n]*|(?:\n|$))/g;
        let match;
        const cols = [];
        while ((match = re.exec(line)) !== null && match.index < line.length) {
          let val = match[1] || '';
          if (val.startsWith('"') && val.endsWith('"')) {
            val = val.substring(1, val.length - 1).replace(/""/g, '"');
          }
          cols.push(val.trim());
        }
        return cols;
      });

      const result = extractWordsFromRows(rawRows);
      if (!result.words || result.words.length === 0) {
        throw new Error('Đã tải được Google Sheets nhưng không nhận diện được từ vựng hợp lệ. Hãy kiểm tra các cột Chữ Hán, Pinyin và Nghĩa.');
      }

      return result;
    }

    function exportDatabaseJSON() {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(getState(), null, 2));
      const downloadAnchor = document.createElement('a');
      const filename = `Chinese_Vocab_Master_Backup_${new Date().toISOString().slice(0, 10)}.json`;
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', filename);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    }

    function restoreDatabaseJSON(jsonString) {
      try {
        const parsed = JSON.parse(jsonString);
        if (!parsed.vocabularySets || !Array.isArray(parsed.vocabularySets)) {
          throw new Error('Định dạng file sao lưu không hợp lệ.');
        }
        replaceDatabaseState(parsed);
        saveDatabase();
        return true;
      } catch (e) {
        console.error('Lỗi khôi phục sao lưu:', e);
        if (typeof alert === 'function') {
          alert('File sao lưu không hợp lệ hoặc bị lỗi: ' + e.message);
        }
        return false;
      }
    }

    function exportSetToCSV(setId) {
      const setObj = getVocabularySetById(setId);
      if (!setObj) return;

      const BOM = '\uFEFF';
      let csvContent = BOM + 'Chữ Hán,Pinyin,Nghĩa tiếng Việt,Ví dụ minh họa\r\n';

      setObj.words.forEach(w => {
        const hanzi = `"${(w.hanzi || '').replace(/"/g, '""')}"`;
        const pinyin = `"${(w.pinyin || '').replace(/"/g, '""')}"`;
        const meaning = `"${(w.meaning || '').replace(/"/g, '""')}"`;
        const example = `"${(w.example || '').replace(/"/g, '""')}"`;
        csvContent += `${hanzi},${pinyin},${meaning},${example}\r\n`;
      });

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `${setObj.title.replace(/[^a-zA-Z0-9_\u00C0-\u024F\u1E00-\u1EFF]/g, '_')}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    }

    function parseCSVText(text) {
      if (!text) return [];
      if (text.charCodeAt(0) === 0xFEFF) {
        text = text.substr(1);
      }

      const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
      if (lines.length === 0) return [];

      const results = [];
      let isFirstLineHeader = false;

      const sampleLine = lines[0];
      let delimiter = ',';
      if (sampleLine.includes('\t')) delimiter = '\t';
      else if (sampleLine.includes(';') && !sampleLine.includes(',')) delimiter = ';';

      const firstLower = sampleLine.toLowerCase();
      if (firstLower.includes('chữ hán') || firstLower.includes('hanzi') || firstLower.includes('pinyin') || firstLower.includes('nghĩa')) {
        isFirstLineHeader = true;
      }

      const startIndex = isFirstLineHeader ? 1 : 0;
      const rootRef = getRoot();

      for (let i = startIndex; i < lines.length; i++) {
        const line = lines[i];
        let cols = [];

        if (delimiter === ',') {
          const re = /(?:,|\n|^)("(?:(?:"")*[^"]*)*"|[^",\n]*|(?:\n|$))/g;
          let match;
          while ((match = re.exec(line)) !== null && match.index < line.length) {
            let val = match[1] || '';
            if (val.startsWith('"') && val.endsWith('"')) {
              val = val.substring(1, val.length - 1).replace(/""/g, '"');
            }
            cols.push(val.trim());
          }
        } else {
          cols = line.split(delimiter).map(c => c.trim().replace(/^"|"$/g, ''));
        }

        if (cols.length >= 3) {
          const hanzi = cols[0];
          let pinyin = cols[1];
          const meaning = cols[2];
          const example = cols[3] || '';

          if (rootRef.PinyinUtils && /[1-5]/.test(pinyin)) {
            pinyin = rootRef.PinyinUtils.numberedToAccented(pinyin);
          }

          if (hanzi && pinyin && meaning) {
            results.push({ hanzi, pinyin, meaning, example });
          }
        }
      }

      return results;
    }

    function utf8ToBase64(str) {
      if (typeof btoa === 'function') {
        return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function (match, p1) {
          return String.fromCharCode('0x' + p1);
        }));
      }
      return Buffer.from(str, 'utf8').toString('base64');
    }

    function base64ToUtf8(str) {
      if (typeof atob === 'function') {
        return decodeURIComponent(Array.prototype.map.call(atob(str), function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
      }
      return Buffer.from(str, 'base64').toString('utf8');
    }

    function exportSetToShareableCode(setId) {
      const setObj = getVocabularySetById(setId);
      if (!setObj) return null;

      const payload = {
        t: setObj.title,
        d: setObj.description || '',
        w: setObj.words.map(w => [w.hanzi, w.pinyin, w.meaning, w.example || ''])
      };

      try {
        return utf8ToBase64(JSON.stringify(payload));
      } catch (e) {
        console.error('Lỗi mã hóa dữ liệu chia sẻ:', e);
        return null;
      }
    }

    function importSetFromShareableCode(codeStr) {
      try {
        const payload = JSON.parse(base64ToUtf8(codeStr));
        if (!payload.t || !Array.isArray(payload.w)) {
          throw new Error('Dữ liệu bộ từ chia sẻ không hợp lệ.');
        }

        const existing = getState().vocabularySets.find(s => s.title === payload.t);
        if (existing) return existing;

        const newWords = payload.w.map(arr => ({
          id: 'w_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
          hanzi: arr[0] || '',
          pinyin: arr[1] || '',
          meaning: arr[2] || '',
          example: arr[3] || ''
        }));

        return createVocabularySet(payload.t, payload.d || 'Bộ từ được chia sẻ từ giáo viên', newWords);
      } catch (e) {
        console.error('Lỗi giải mã bộ từ:', e);
        return null;
      }
    }

    return {
      exportDatabaseJSON,
      restoreDatabaseJSON,
      exportSetToCSV,
      exportSetToXLSX,
      parseExcelArrayBuffer,
      extractWordsFromRows,
      parseCSVText,
      extractGoogleId,
      fetchGoogleSheetData,
      exportSetToShareableCode,
      importSetFromShareableCode
    };
  }

  return { createImportExport };
});
