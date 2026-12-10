/**
 * Teacher Vocabulary Management, Import/Export & Share Feature
 */
(function (root) {
  'use strict';
  root.AppState = root.AppState || {
    currentView: 'dashboard',
    activeVocabSet: null,
    activeStudent: null,
    isTeacherAuthenticated: false,
    isTeacherPreviewMode: false
  };
  root.AppRegistry = root.AppRegistry || {};
  const AppState = root.AppState;
  const R = root.AppRegistry;

  let parsedImportWords = [];
  let currentImportResult = null;

  function renderTeacherArea() {
    R.renderVocabSetSelects();
    renderTeacherVocabTable();
    R.loadTeacherSettings();
    R.renderTeacherStudents();
  }

  function switchTeacherTab(tabName) {
    const tabs = ['vocab', 'settings', 'exams', 'students', 'accounts', 'backup'];
    tabs.forEach(t => {
      const viewEl = document.getElementById('teacherSubView' + t.charAt(0).toUpperCase() + t.slice(1));
      const btnEl = document.getElementById('teacherTab' + t.charAt(0).toUpperCase() + t.slice(1));

      if (viewEl) viewEl.classList.add('hidden');
      if (btnEl) {
        btnEl.classList.remove('border-indigo-600', 'text-indigo-600');
        btnEl.classList.add('border-transparent', 'text-slate-500');
      }
    });

    const activeView = document.getElementById('teacherSubView' + tabName.charAt(0).toUpperCase() + tabName.slice(1));
    const activeBtn = document.getElementById('teacherTab' + tabName.charAt(0).toUpperCase() + tabName.slice(1));

    if (activeView) activeView.classList.remove('hidden');
    if (activeBtn) {
      activeBtn.classList.add('border-indigo-600', 'text-indigo-600');
      activeBtn.classList.remove('border-transparent', 'text-slate-500');
    }

    const tabTitles = {
      vocab: 'Quản lý Từ vựng',
      settings: 'Cài đặt Đề thi',
      exams: 'Phát bài thi & Bảng điểm',
      students: 'Học sinh & Tiến độ',
      accounts: 'Tài khoản & Mật khẩu',
      backup: 'Sao lưu & Phục hồi'
    };
    const titleEl = document.getElementById('topbarViewTitle');
    if (titleEl && tabTitles[tabName]) {
      titleEl.textContent = tabTitles[tabName];
    }
    document.querySelectorAll('#appSidebar .nav-btn').forEach(btn => {
      btn.classList.remove('nav-active');
      if (btn.getAttribute('data-nav') === 'teacher-' + tabName) {
        btn.classList.add('nav-active');
      }
    });

    if (tabName === 'accounts' && R.renderAccountsTab) {
      R.renderAccountsTab();
    } else if (tabName === 'exams' && R.renderTeacherExamsTab) {
      R.renderTeacherExamsTab();
    } else if (tabName === 'students') {
      R.renderTeacherStudents();
    }

    R.refreshIcons();
  }

  function handleTeacherSetChange(setId) {
    R.handleSelectVocabSet(setId);
    renderTeacherVocabTable();
  }

  function renderTeacherVocabTable() {
    const tbody = document.getElementById('teacherWordsTableBody');
    const countEl = document.getElementById('teacherWordCount');
    if (!tbody || !AppState.activeVocabSet) return;

    const words = AppState.activeVocabSet.words || [];
    if (countEl) countEl.textContent = `${words.length} từ vựng`;

    if (words.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center py-6 text-slate-400">Bộ từ vựng này chưa có từ nào. Hãy bấm "Thêm từ đơn lẻ" hoặc "Tải file Excel" để thêm!</td></tr>';
      return;
    }

    tbody.innerHTML = words.map((w, idx) => `
      <tr class="hover:bg-slate-50 transition">
        <td class="p-3.5 text-center text-slate-400 font-semibold">${idx + 1}</td>
        <td class="p-3.5 font-extrabold text-base chinese-text text-slate-900">${w.hanzi}</td>
        <td class="p-3.5 font-bold text-indigo-700">${w.pinyin}</td>
        <td class="p-3.5 font-medium text-slate-800">${w.meaning}</td>
        <td class="p-3.5 text-slate-500 italic text-[11px]">${w.example || '-'}</td>
        <td class="p-3.5 text-right space-x-1">
          <button onclick="AudioService.speakChinese('${w.hanzi}')" class="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg" title="Phát âm">
            <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
          </button>
          <button onclick="App.editWord('${w.id}')" class="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg" title="Sửa từ">
            <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
          </button>
          <button onclick="App.deleteWord('${w.id}')" class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg" title="Xóa từ">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </td>
      </tr>
    `).join('');

    R.refreshIcons();
  }

  function deleteWord(wordId) {
    if (confirm('Bạn có chắc muốn xóa từ vựng này khỏi bộ?')) {
      DataStore.deleteWordFromSet(AppState.activeVocabSet.id, wordId);
      renderTeacherVocabTable();
      R.renderDashboardStats();
    }
  }

  function deleteCurrentSet() {
    if (confirm(`Bạn có chắc chắn muốn xóa bộ từ vựng "${AppState.activeVocabSet.title}"?`)) {
      if (DataStore.deleteVocabularySet(AppState.activeVocabSet.id)) {
        AppState.activeVocabSet = DataStore.getVocabularySets()[0];
        R.renderVocabSetSelects();
        renderTeacherVocabTable();
        R.renderDashboardStats();
      }
    }
  }

  // Modal: Thêm / Sửa từ
  function showAddWordModal() {
    document.getElementById('modalWordTitle').textContent = 'Thêm từ vựng mới';
    document.getElementById('modalWordEditId').value = '';
    document.getElementById('modalInputHanzi').value = '';
    document.getElementById('modalInputPinyin').value = '';
    document.getElementById('modalInputMeaning').value = '';
    document.getElementById('modalInputExample').value = '';
    document.getElementById('modalWord').classList.remove('hidden');
    document.getElementById('modalInputHanzi').focus();
  }

  function editWord(wordId) {
    const word = AppState.activeVocabSet.words.find(w => w.id === wordId);
    if (!word) return;

    document.getElementById('modalWordTitle').textContent = 'Chỉnh sửa từ vựng';
    document.getElementById('modalWordEditId').value = word.id;
    document.getElementById('modalInputHanzi').value = word.hanzi;
    document.getElementById('modalInputPinyin').value = word.pinyin;
    document.getElementById('modalInputMeaning').value = word.meaning;
    document.getElementById('modalInputExample').value = word.example || '';
    document.getElementById('modalWord').classList.remove('hidden');
    document.getElementById('modalInputHanzi').focus();
  }

  function closeWordModal() {
    document.getElementById('modalWord').classList.add('hidden');
  }

  function saveWordModal() {
    const editId = document.getElementById('modalWordEditId').value;
    const hanzi = document.getElementById('modalInputHanzi').value.trim();
    let pinyin = document.getElementById('modalInputPinyin').value.trim();
    const meaning = document.getElementById('modalInputMeaning').value.trim();
    const example = document.getElementById('modalInputExample').value.trim();

    if (!hanzi || !pinyin || !meaning) {
      alert('Vui lòng nhập đầy đủ 3 trường bắt buộc: Chữ Hán, Pinyin và Nghĩa tiếng Việt!');
      return;
    }

    // Tự động chuyển đổi nếu giáo viên nhập số thanh điệu (lao3shi1)
    if (/[1-5]/.test(pinyin)) {
      pinyin = PinyinUtils.numberedToAccented(pinyin);
    }

    if (editId) {
      DataStore.updateWordInSet(AppState.activeVocabSet.id, editId, hanzi, pinyin, meaning, example);
    } else {
      DataStore.addWordToSet(AppState.activeVocabSet.id, hanzi, pinyin, meaning, example);
    }

    closeWordModal();
    renderTeacherVocabTable();
    R.renderDashboardStats();
  }

  // Modal: Tạo bộ từ mới
  function showCreateSetModal() {
    document.getElementById('modalSetName').value = '';
    document.getElementById('modalSetDesc').value = '';
    document.getElementById('modalCreateSet').classList.remove('hidden');
    document.getElementById('modalSetName').focus();
  }

  function closeCreateSetModal() {
    document.getElementById('modalCreateSet').classList.add('hidden');
  }

  function confirmCreateSet() {
    const name = document.getElementById('modalSetName').value.trim();
    const desc = document.getElementById('modalSetDesc').value.trim();
    if (!name) {
      alert('Vui lòng đặt tên cho bộ từ vựng!');
      return;
    }

    const newSet = DataStore.createVocabularySet(name, desc, []);
    AppState.activeVocabSet = newSet;
    DataStore.getState().currentSetId = newSet.id;
    DataStore.saveDatabase();

    closeCreateSetModal();
    R.renderVocabSetSelects();
    renderTeacherVocabTable();
    R.renderDashboardStats();
  }

  // Modal: Nhập file Excel / CSV / Google Drive / Clipboard
  function showImportModal() {
    parsedImportWords = [];
    currentImportResult = null;
    
    const pasteArea = document.getElementById('importPasteArea');
    if (pasteArea) pasteArea.value = '';
    const fileInput = document.getElementById('importFileInput');
    if (fileInput) fileInput.value = '';
    const gdriveInput = document.getElementById('gdriveUrlInput');
    if (gdriveInput) gdriveInput.value = '';

    const previewContainer = document.getElementById('importPreviewContainer');
    if (previewContainer) previewContainer.classList.add('hidden');
    const confirmBtn = document.getElementById('importConfirmBtn');
    if (confirmBtn) confirmBtn.disabled = true;

    // Hiển thị tên bộ đang chọn
    const destCurrentDisplay = document.getElementById('importCurrentSetNameDisplay');
    if (destCurrentDisplay) {
      destCurrentDisplay.textContent = AppState.activeVocabSet ? AppState.activeVocabSet.title : 'Bộ từ hiện tại';
    }

    const radCurrent = document.getElementById('importDestCurrent');
    if (radCurrent) radCurrent.checked = true;
    handleImportDestChange();

    // Mặc định mở tab File Excel (.xlsx) vì là nhu cầu phổ biến nhất của giáo viên
    switchImportTab('file');
    document.getElementById('modalImport').classList.remove('hidden');
  }

  function closeImportModal() {
    document.getElementById('modalImport').classList.add('hidden');
  }

  function switchImportTab(tabName) {
    const tabs = ['file', 'gdrive', 'paste'];
    tabs.forEach(t => {
      const btn = document.getElementById('importTab' + t.charAt(0).toUpperCase() + t.slice(1));
      const view = document.getElementById('importView' + t.charAt(0).toUpperCase() + t.slice(1));
      if (view) view.classList.add('hidden');
      if (btn) {
        btn.className = 'px-3.5 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100 font-semibold text-xs flex items-center gap-1.5 transition';
      }
    });

    const activeBtn = document.getElementById('importTab' + tabName.charAt(0).toUpperCase() + tabName.slice(1));
    const activeView = document.getElementById('importView' + tabName.charAt(0).toUpperCase() + tabName.slice(1));

    if (activeView) activeView.classList.remove('hidden');
    if (activeBtn) {
      if (tabName === 'file') {
        activeBtn.className = 'px-3.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 font-bold text-xs flex items-center gap-1.5 border border-emerald-200 transition';
      } else if (tabName === 'gdrive') {
        activeBtn.className = 'px-3.5 py-1.5 rounded-lg bg-sky-50 text-sky-800 font-bold text-xs flex items-center gap-1.5 border border-sky-200 transition';
      } else {
        activeBtn.className = 'px-3.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-800 font-bold text-xs flex items-center gap-1.5 border border-indigo-200 transition';
      }
    }

    R.refreshIcons();
  }

  function handleImportDestChange() {
    const isNew = document.getElementById('importDestNew') && document.getElementById('importDestNew').checked;
    const newGroup = document.getElementById('importNewSetInputGroup');
    const btnText = document.getElementById('importConfirmBtnText');

    if (newGroup) {
      if (isNew) {
        newGroup.classList.remove('hidden');
        const input = document.getElementById('importNewSetTitleInput');
        if (input) input.focus();
      } else {
        newGroup.classList.add('hidden');
      }
    }

    if (btnText) {
      btnText.textContent = isNew ? 'Tạo bộ mới & Lưu từ vựng' : 'Lưu vào bộ từ vựng';
    }
  }

  // Xử lý kéo thả file từ Desktop
  function handleFileDrop(event) {
    event.preventDefault();
    const zone = document.getElementById('fileDropZone');
    if (zone) zone.classList.remove('border-emerald-500', 'bg-emerald-100/50');

    if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      processUploadedFile(event.dataTransfer.files[0]);
    }
  }

  // Xử lý khi chọn file qua hộp thoại Open File
  function handleImportFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
      processUploadedFile(file);
      event.target.value = ''; // Reset để có thể chọn lại file đó
    }
  }

  // Hàm trung tâm xử lý file tải lên (hỗ trợ .xlsx, .xls, .xlsm, .csv, .txt)
  function processUploadedFile(file) {
    if (!file) return;

    const fileName = file.name;
    const isExcel = /\.(xlsx|xls|xlsm|xlsb)$/i.test(fileName);

    // Tự động gợi ý tên bộ mới theo tên file
    const cleanTitle = fileName.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
    const newSetInput = document.getElementById('importNewSetTitleInput');
    if (newSetInput && !newSetInput.value) {
      newSetInput.value = cleanTitle;
    }

    if (isExcel) {
      const reader = new FileReader();
      reader.onload = function (e) {
        try {
          const buffer = e.target.result;
          const result = DataStore.parseExcelArrayBuffer(buffer);
          displayImportResult(result);
        } catch (err) {
          console.error('Lỗi phân tích file Excel:', err);
          alert('Không thể đọc file Excel: ' + err.message + '\nThầy/Cô hãy kiểm tra lại file hoặc đảm bảo lưu dạng .xlsx chuẩn.');
        }
      };
      reader.onerror = function () {
        alert('Lỗi đọc file từ máy tính.');
      };
      reader.readAsArrayBuffer(file);
    } else {
      // CSV hoặc Text
      const reader = new FileReader();
      reader.onload = function (e) {
        try {
          const content = e.target.result;
          processImportedText(content);
        } catch (err) {
          console.error('Lỗi phân tích file CSV:', err);
          alert('Không thể đọc file CSV: ' + err.message);
        }
      };
      reader.readAsText(file, 'UTF-8');
    }
  }

  // 1-Click dán từ Clipboard (siêu nhanh cho giáo viên copy từ Excel/Sheets)
  async function pasteFromClipboard() {
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        // Fallback mở tab dán
        switchImportTab('paste');
        alert('Trình duyệt bảo mật yêu cầu dán thủ công: Thầy/Cô hãy nhấn Ctrl + V vào ô bên dưới nhé.');
        return;
      }

      const text = await navigator.clipboard.readText();
      if (!text || !text.trim()) {
        switchImportTab('paste');
        alert('Bộ nhớ tạm (Clipboard) đang trống!\nThầy/Cô hãy bôi đen các ô trong Excel hoặc Google Sheets rồi bấm Ctrl + C (sao chép) trước nhé.');
        return;
      }

      const pasteArea = document.getElementById('importPasteArea');
      if (pasteArea) pasteArea.value = text;
      processImportedText(text);
    } catch (err) {
      console.warn('Lỗi đọc clipboard:', err);
      switchImportTab('paste');
      alert('Không thể đọc bộ nhớ tạm tự động (chưa được cấp quyền). Thầy/Cô hãy bấm Ctrl + V vào ô bên dưới để dán nhé.');
    }
  }

  async function handleImportFromGoogleDrive() {
    const input = document.getElementById('gdriveUrlInput');
    const btn = document.getElementById('btnFetchGdrive');
    const url = (input ? input.value : '').trim();

    if (!url) {
      alert('Vui lòng dán đường link bảng tính Google Sheets hoặc Google Drive vào ô nhập.');
      if (input) input.focus();
      return;
    }

    const originalBtnHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="inline-block animate-spin mr-1">⌛</span><span>Đang tải từ Google Drive...</span>';

    try {
      const result = await DataStore.fetchGoogleSheetData(url);
      displayImportResult(result);
    } catch (err) {
      console.error('Lỗi tải Google Drive:', err);
      alert(`⚠️ Thông báo:\n${err.message}`);
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalBtnHtml;
      R.refreshIcons();
    }
  }

  function previewPastedData() {
    const text = document.getElementById('importPasteArea').value;
    processImportedText(text);
  }

  function processImportedText(rawText) {
    if (!rawText || !rawText.trim()) {
      alert('Vui lòng dán dữ liệu hoặc chọn file trước.');
      return;
    }
    const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    const sampleLine = lines[0] || '';
    let delimiter = '\t';
    if (!sampleLine.includes('\t')) {
      if (sampleLine.includes(';') && !sampleLine.includes(',')) delimiter = ';';
      else if (sampleLine.includes(',')) delimiter = ',';
    }

    const rawRows = lines.map(line => line.split(delimiter).map(c => c.trim().replace(/^"|"$/g, '')));
    const result = DataStore.extractWordsFromRows(rawRows);
    displayImportResult(result);
  }

  function displayImportResult(result) {
    currentImportResult = result;
    parsedImportWords = result.words || [];

    const container = document.getElementById('importPreviewContainer');
    const countEl = document.getElementById('importPreviewCount');
    const confirmBtn = document.getElementById('importConfirmBtn');

    // Hiển thị chọn Sheet nếu file Excel có nhiều trang tính
    const sheetGroup = document.getElementById('importSheetSelectGroup');
    const sheetSelect = document.getElementById('importSheetSelect');
    if (sheetGroup && sheetSelect && result.sheetNames && result.sheetNames.length > 1) {
      sheetGroup.classList.remove('hidden');
      sheetSelect.innerHTML = result.sheetNames.map(s => 
        `<option value="${s}" ${s === result.activeSheetName ? 'selected' : ''}>${s}</option>`
      ).join('');
    } else if (sheetGroup) {
      sheetGroup.classList.add('hidden');
    }

    if (countEl) countEl.textContent = parsedImportWords.length;

    // Thiết lập dropdown chọn cột (Column Mapping)
    setupColumnMappingDropdowns(result);

    // Render bảng xem trước
    renderPreviewTable(parsedImportWords);

    if (container) container.classList.remove('hidden');
    
    // Nút Lưu chỉ bật khi đã có từ vựng
    if (confirmBtn) {
      confirmBtn.disabled = (parsedImportWords.length === 0);
    }
    
    R.refreshIcons();
  }

  function handleImportSheetChange(sheetName) {
    if (!currentImportResult || !currentImportResult.allSheetsData) return;
    const rawRows = currentImportResult.allSheetsData[sheetName] || [];
    const newRes = DataStore.extractWordsFromRows(rawRows);
    newRes.sheetNames = currentImportResult.sheetNames;
    newRes.activeSheetName = sheetName;
    newRes.allSheetsData = currentImportResult.allSheetsData;
    displayImportResult(newRes);
  }

  function setupColumnMappingDropdowns(result) {
    const numCols = result.numCols || Math.max(...(result.rawRows || []).map(r => r.length), 4);
    const headers = result.headers || [];
    const detected = result.detectedCols || { hanziCol: 0, pinyinCol: 1, meaningCol: 2, exampleCol: -1 };

    const getOptionsHtml = (selectedCol) => {
      let opts = '';
      for (let i = 0; i < numCols; i++) {
        const colLetter = String.fromCharCode(65 + i);
        const headerName = headers[i] ? ` (${headers[i]})` : '';
        const isSel = (i === selectedCol) ? 'selected' : '';
        opts += `<option value="${i}" ${isSel}>Cột ${colLetter}${headerName}</option>`;
      }
      return opts;
    };

    const selHanzi = document.getElementById('mapColHanzi');
    const selPinyin = document.getElementById('mapColPinyin');
    const selMeaning = document.getElementById('mapColMeaning');
    const selExample = document.getElementById('mapColExample');

    if (selHanzi) selHanzi.innerHTML = getOptionsHtml(detected.hanziCol);
    if (selPinyin) selPinyin.innerHTML = getOptionsHtml(detected.pinyinCol);
    if (selMeaning) selMeaning.innerHTML = getOptionsHtml(detected.meaningCol);
    if (selExample) {
      let exampleOpts = `<option value="-1" ${detected.exampleCol === -1 ? 'selected' : ''}>-- Không có --</option>`;
      for (let i = 0; i < numCols; i++) {
        const colLetter = String.fromCharCode(65 + i);
        const headerName = headers[i] ? ` (${headers[i]})` : '';
        const isSel = (i === detected.exampleCol) ? 'selected' : '';
        exampleOpts += `<option value="${i}" ${isSel}>Cột ${colLetter}${headerName}</option>`;
      }
      selExample.innerHTML = exampleOpts;
    }
  }

  function handleColumnMappingChange() {
    if (!currentImportResult || !currentImportResult.rawRows) return;

    const hanziCol = parseInt(document.getElementById('mapColHanzi').value, 10);
    const pinyinCol = parseInt(document.getElementById('mapColPinyin').value, 10);
    const meaningCol = parseInt(document.getElementById('mapColMeaning').value, 10);
    const exampleCol = parseInt(document.getElementById('mapColExample').value, 10);

    const isHeader = currentImportResult.headers && currentImportResult.headers.length > 0;
    const startIdx = isHeader ? 1 : 0;
    const remappedWords = [];

    for (let i = startIdx; i < currentImportResult.rawRows.length; i++) {
      const row = currentImportResult.rawRows[i];
      const hanzi = String(row[hanziCol] || '').trim();
      let pinyin = String(row[pinyinCol] || '').trim();
      const meaning = String(row[meaningCol] || '').trim();
      const example = exampleCol !== -1 ? String(row[exampleCol] || '').trim() : '';

      if (PinyinUtils && /[1-5]/.test(pinyin)) {
        pinyin = PinyinUtils.numberedToAccented(pinyin);
      }

      if (hanzi && (pinyin || meaning)) {
        remappedWords.push({
          hanzi,
          pinyin: pinyin || hanzi,
          meaning: meaning || 'Chưa có nghĩa',
          example
        });
      }
    }

    parsedImportWords = remappedWords;
    const countEl = document.getElementById('importPreviewCount');
    if (countEl) countEl.textContent = parsedImportWords.length;
    renderPreviewTable(parsedImportWords);

    const confirmBtn = document.getElementById('importConfirmBtn');
    if (confirmBtn) {
      confirmBtn.disabled = (parsedImportWords.length === 0);
    }
  }

  function renderPreviewTable(words) {
    const tbody = document.getElementById('importPreviewTableBody');
    if (!tbody) return;

    if (!words || words.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="p-4 text-center text-slate-400 italic">
            ⚠️ Chưa có từ vựng nào được nhận diện. Vui lòng chọn đúng các cột Chữ Hán, Pinyin và Nghĩa ở 4 ô phía trên!
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = words.slice(0, 50).map((w, idx) => `
      <tr class="hover:bg-slate-50">
        <td class="p-2 text-center text-slate-400 font-semibold">${idx + 1}</td>
        <td class="p-2 font-black chinese-text text-slate-900 text-sm">${w.hanzi}</td>
        <td class="p-2 font-bold text-indigo-700">${w.pinyin}</td>
        <td class="p-2 text-slate-800 font-medium">${w.meaning}</td>
        <td class="p-2 italic text-slate-500 text-[11px]">${w.example || '-'}</td>
      </tr>
    `).join('');

    if (words.length > 50) {
      tbody.innerHTML += `<tr><td colspan="5" class="p-2 text-center text-slate-400 italic font-semibold">... và ${words.length - 50} từ vựng khác</td></tr>`;
    }
  }

  function confirmImportData() {
    if (parsedImportWords.length === 0) {
      alert('Vui lòng chọn các cột hợp lệ để có danh sách từ vựng trước khi lưu.');
      return;
    }

    const isNewSet = document.getElementById('importDestNew') && document.getElementById('importDestNew').checked;
    let targetSet = AppState.activeVocabSet;

    if (isNewSet) {
      const titleInput = document.getElementById('importNewSetTitleInput');
      const newTitle = (titleInput ? titleInput.value : '').trim() || ('Bộ từ mới ' + new Date().toLocaleDateString('vi-VN'));
      targetSet = DataStore.createVocabularySet(newTitle, 'Bộ từ vựng được tạo tự động từ file tải lên.', parsedImportWords);
      AppState.activeVocabSet = targetSet;
      DataStore.getState().currentSetId = targetSet.id;
      DataStore.saveDatabase();
      alert(`🎉 Đã tạo thành công bộ từ mới "${targetSet.title}" với ${parsedImportWords.length} từ vựng!`);
    } else {
      if (!targetSet) {
        const sets = DataStore.getVocabularySets();
        targetSet = sets[0] || DataStore.createVocabularySet('Bộ từ vựng tiếng Trung', '', []);
        AppState.activeVocabSet = targetSet;
      }
      const added = DataStore.batchAddWordsToSet(targetSet.id, parsedImportWords);
      alert(`🎉 Đã thêm thành công ${added} từ vựng vào bộ "${targetSet.title}"!`);
    }

    closeImportModal();
    R.renderVocabSetSelects();
    renderTeacherVocabTable();
    R.renderDashboardStats();
  }

  // Tải file Excel mẫu chuẩn (.xlsx)
  function downloadRealExcelTemplate() {
    const link = document.createElement('a');
    link.href = 'templates/mau_tu_vung_tieng_trung.xlsx';
    link.download = 'templates/mau_tu_vung_tieng_trung.xlsx';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function exportCurrentSetToXLSX() {
    if (!AppState.activeVocabSet) return;
    DataStore.exportSetToXLSX(AppState.activeVocabSet.id);
  }

  // Tải file Excel mẫu chuẩn (CSV)
  function downloadExcelTemplate() {
    const BOM = '\uFEFF';
    const csvContent = BOM + `Chữ Hán,Pinyin,Nghĩa tiếng Việt,Ví dụ minh họa
学习,xuéxí,Học tập,我喜欢学习汉语。(Tôi thích học tiếng Trung.)
老师,lǎoshī,Giáo viên,李老师很热心。(Thầy Lý rất nhiệt tình.)
学生,xuésheng,Học sinh,我们都是好学生。(Chúng tôi đều là học sinh chăm.)
朋友,péngyou,Bạn bè,他是我的好朋友。(Cậu ấy là bạn tốt của tôi.)
学校,xuéxiào,Trường học,我们的学校很漂亮。(Trường của chúng tôi rất đẹp.)`;

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mau_tu_vung_tieng_trung.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function exportCurrentSet() {
    DataStore.exportSetToCSV(AppState.activeVocabSet.id);
  }

  // Cài đặt giáo viên

  function checkUrlForSharedSet() {
    let hash = window.location.hash || '';
    let search = window.location.search || '';
    let code = null;

    if (hash && hash.includes('share=')) {
      code = hash.split('share=')[1];
    } else if (search && search.includes('share=')) {
      const params = new URLSearchParams(search);
      code = params.get('share');
    }

    if (code) {
      code = decodeURIComponent(code.split('&')[0]);
      const imported = DataStore.importSetFromShareableCode(code);
      if (imported) {
        AppState.activeVocabSet = imported;
        DataStore.getState().currentSetId = imported.id;
        DataStore.saveDatabase();
        setTimeout(() => {
          alert(`🎉 Chào mừng bạn! Bạn vừa nhận được bộ từ vựng: "${imported.title}" từ Thầy/Cô. Hãy cùng bắt đầu học ngay nhé!`);
        }, 400);
      }
    }
  }

  function showShareCurrentSetModal() {
    if (!AppState.activeVocabSet) return;

    const code = DataStore.exportSetToShareableCode(AppState.activeVocabSet.id);
    if (!code) {
      alert('Không thể tạo mã chia sẻ cho bộ từ này.');
      return;
    }

    // Tạo link đầy đủ
    const baseUrl = window.location.href.split('#')[0].split('?')[0];
    const shareUrl = `${baseUrl}#share=${encodeURIComponent(code)}`;

    const linkInput = document.getElementById('shareLinkInput');
    const subTitle = document.getElementById('shareModalSubtitle');
    const copyBtn = document.getElementById('copyShareLinkBtn');

    if (subTitle) {
      subTitle.textContent = `Bộ từ: "${AppState.activeVocabSet.title}" (${AppState.activeVocabSet.words.length} từ vựng)`;
    }
    if (linkInput) {
      linkInput.value = shareUrl;
    }
    if (copyBtn) {
      copyBtn.innerHTML = '<i data-lucide="copy" class="w-4 h-4"></i><span>Sao chép Link</span>';
    }

    // Hiển thị mã QR Code
    if (window.QRCodeHelper) {
      QRCodeHelper.renderQRToElement('shareQrContainer', shareUrl);
    }

    document.getElementById('modalShareSet').classList.remove('hidden');
    R.refreshIcons();
  }

  function closeShareModal() {
    document.getElementById('modalShareSet').classList.add('hidden');
  }

  function copyShareLink() {
    const input = document.getElementById('shareLinkInput');
    if (!input) return;

    input.select();
    input.setSelectionRange(0, 99999);
    const link = input.value;

    navigator.clipboard.writeText(link).then(() => {
      const copyBtn = document.getElementById('copyShareLinkBtn');
      if (copyBtn) {
        copyBtn.innerHTML = '<i data-lucide="check" class="w-4 h-4 text-emerald-300"></i><span>Đã sao chép!</span>';
        setTimeout(() => {
          copyBtn.innerHTML = '<i data-lucide="copy" class="w-4 h-4"></i><span>Sao chép Link</span>';
          R.refreshIcons();
        }, 2000);
      }
      alert('Đã sao chép Link bài học! Bạn hãy gửi qua Zalo hoặc Facebook cho học sinh nhé.');
    }).catch(() => {
      document.execCommand('copy');
      alert('Đã sao chép Link bài học vào bộ nhớ tạm!');
    });
  }

  // ==========================================
  // XÁC THỰC MÃ PIN GIÁO VIÊN
  // ==========================================


  Object.assign(R, {
    renderTeacherArea,
    switchTeacherTab,
    handleTeacherSetChange,
    renderTeacherVocabTable,
    deleteWord,
    deleteCurrentSet,
    showAddWordModal,
    editWord,
    closeWordModal,
    saveWordModal,
    showCreateSetModal,
    closeCreateSetModal,
    confirmCreateSet,
    showImportModal,
    closeImportModal,
    switchImportTab,
    handleImportDestChange,
    handleFileDrop,
    handleImportFileSelect,
    processUploadedFile,
    pasteFromClipboard,
    handleImportFromGoogleDrive,
    previewPastedData,
    processImportedText,
    displayImportResult,
    handleImportSheetChange,
    setupColumnMappingDropdowns,
    handleColumnMappingChange,
    renderPreviewTable,
    confirmImportData,
    downloadRealExcelTemplate,
    exportCurrentSetToXLSX,
    downloadExcelTemplate,
    exportCurrentSet,
    checkUrlForSharedSet,
    showShareCurrentSetModal,
    closeShareModal,
    copyShareLink
  });
})(typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this));
