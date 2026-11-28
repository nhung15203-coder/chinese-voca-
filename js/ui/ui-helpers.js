/**
 * UI Helpers, Dashboard Stats, Live Tone Converter & Keyboard Shortcuts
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

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /**
   * Chống chèn mã HTML khi hiển thị dữ liệu người dùng nhập hoặc giọng nói
   */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Hiển thị thông báo nổi nhẹ nhàng (Toast) thay cho alert() gây gián đoạn
   */
  function showToast(message, type = 'success') {
    let container = document.getElementById('appToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'appToastContainer';
      container.className = 'fixed top-4 right-4 z-[9999] flex flex-col gap-2 max-w-sm pointer-events-none';
      document.body.appendChild(container);
    }

    const palette = {
      success: 'bg-emerald-600 text-white border-emerald-500 shadow-emerald-200',
      warning: 'bg-amber-600 text-white border-amber-500 shadow-amber-200',
      error: 'bg-rose-600 text-white border-rose-500 shadow-rose-200',
      info: 'bg-indigo-600 text-white border-indigo-500 shadow-indigo-200'
    };

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto px-4 py-3 rounded-2xl border shadow-lg text-xs font-bold flex items-center gap-2 transition-all duration-300 translate-x-4 opacity-0 ${palette[type] || palette.success}`;
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-x-4', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('translate-x-4', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // ==========================================
  // HỆ THỐNG PHÂN QUYỀN VAI TRÒ (ROLE MANAGEMENT)
  // ==========================================


  function renderStudentSelector() {
    AppState.activeStudent = DataStore.getCurrentStudent();
    if (!AppState.activeStudent) return;

    const nameEl = document.getElementById('studentCurrentName');
    const avatarEl = document.getElementById('studentAvatar');
    const dashNameEl = document.getElementById('dashStudentName');

    if (nameEl) nameEl.textContent = AppState.activeStudent.name;
    if (dashNameEl) dashNameEl.textContent = AppState.activeStudent.name;
    if (avatarEl) {
      avatarEl.textContent = AppState.activeStudent.name.charAt(0).toUpperCase();
    }

    // Render danh sách trong dropdown
    const container = document.getElementById('studentListContainer');
    if (!container) return;

    const students = DataStore.getStudents();
    container.innerHTML = students.map(s => {
      const isSelected = s.id === AppState.activeStudent.id;
      return `
        <button onclick="App.selectStudent('${s.id}')" class="w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition ${isSelected ? 'bg-indigo-50 text-indigo-700 font-bold' : 'hover:bg-slate-50 text-slate-700'}">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-md bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-[10px]">
              ${s.name.charAt(0).toUpperCase()}
            </span>
            <span>${s.name} (${s.code || 'HS'})</span>
          </div>
          ${isSelected ? '<i data-lucide="check" class="w-3.5 h-3.5 text-indigo-600"></i>' : ''}
        </button>
      `;
    }).join('');

    refreshIcons();
  }

  function toggleStudentDropdown() {
    const menu = document.getElementById('studentDropdownMenu');
    if (menu) menu.classList.toggle('hidden');
  }

  function selectStudent(studentId) {
    DataStore.setCurrentStudent(studentId);
    AppState.activeStudent = DataStore.getCurrentStudent();
    renderStudentSelector();
    toggleStudentDropdown();
    renderDashboardStats();
    renderStudentHistory();
  }

  function renderVocabSetSelects() {
    const sets = DataStore.getVocabularySets();
    const select = document.getElementById('activeVocabSetSelect');
    const teacherSelect = document.getElementById('teacherSetSelect');

    const optionsHtml = sets.map(s => {
      const hasCount = /\(\d+\s*từ\)/i.test(s.title || '');
      const label = hasCount ? s.title : `${s.title} (${s.words.length} từ)`;
      return `
        <option value="${s.id}" ${AppState.activeVocabSet && s.id === AppState.activeVocabSet.id ? 'selected' : ''}>
          ${label}
        </option>
      `;
    }).join('');

    if (select) select.innerHTML = optionsHtml;
    if (teacherSelect) teacherSelect.innerHTML = optionsHtml;
  }

  function handleSelectVocabSet(setId) {
    AppState.activeVocabSet = DataStore.getVocabularySetById(setId);
    DataStore.getState().currentSetId = setId;
    DataStore.saveDatabase();
    renderDashboardStats();
  }

  function renderDashboardStats() {
    if (!AppState.activeVocabSet) return;
    const stu = AppState.activeStudent || DataStore.getCurrentStudent();
    const acc = typeof DataStore.getCurrentAccount === 'function' ? DataStore.getCurrentAccount() : null;
    const dashName = document.getElementById('dashStudentName');
    if (dashName) {
      if (acc && acc.role === 'admin' && !AppState.isTeacherPreviewMode) {
        dashName.textContent = acc.displayName || 'Quản trị viên';
      } else if (stu) {
        dashName.textContent = stu.name;
      }
    }

    const words = AppState.activeVocabSet.words || [];
    const stats = SRSEngine.getMemoryOverview(words, (stu && stu.wordStats) || {});

    const totalEl = document.getElementById('statTotalWords');
    const masteredEl = document.getElementById('statMasteredWords');
    const reviewEl = document.getElementById('statReviewWords');
    const quickAlert = document.getElementById('quickReviewAlert');

    if (totalEl) totalEl.textContent = `${words.length} từ`;
    if (masteredEl) masteredEl.textContent = `${stats.masteredPercent}%`;
    if (reviewEl) reviewEl.textContent = `${stats.counts[SRSEngine.STATUS.REVIEW]} từ`;

    // Nếu có từ cần ôn tập, hiện banner gợi ý
    if (quickAlert) {
      if (stats.counts[SRSEngine.STATUS.REVIEW] > 0) {
        quickAlert.classList.remove('hidden');
      } else {
        quickAlert.classList.add('hidden');
      }
    }
  }

  function renderStudentHistory() {
    const container = document.getElementById('studentHistoryList');
    const countBadge = document.getElementById('historyCountBadge');
    if (!container || !AppState.activeStudent) return;

    const history = AppState.activeStudent.studyHistory || [];
    if (countBadge) countBadge.textContent = `${history.length} bài đã hoàn thành`;

    if (history.length === 0) {
      container.innerHTML = '<p class="text-xs text-slate-400 py-4 text-center">Chưa có lượt kiểm tra nào. Hãy chọn một chế độ để bắt đầu nhé!</p>';
      return;
    }

    container.innerHTML = history.slice(0, 5).map(item => {
      const dateStr = new Date(item.timestamp).toLocaleString('vi-VN', {
        hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit'
      });
      const modeLabel = {
        pinyin: 'Kiểm tra Pinyin',
        hanzi: 'Kiểm tra Chữ Hán',
        mixed: 'Kiểm tra Tổng hợp',
        flashcard: 'Học Flashcard'
      }[item.mode] || 'Kiểm tra';

      const percent = Math.round((item.score / item.total) * 100);
      const isGood = percent >= 80;

      return `
        <div class="py-3 flex items-center justify-between text-xs">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-xl ${isGood ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'} flex items-center justify-center font-bold">
              ${percent}%
            </div>
            <div>
              <h5 class="font-bold text-slate-800">${modeLabel} - ${item.setName || 'Bộ từ'}</h5>
              <p class="text-slate-400 text-[11px]">${dateStr} • Làm trong ${item.durationSec || 0}s</p>
            </div>
          </div>
          <div class="text-right">
            <span class="font-extrabold ${isGood ? 'text-emerald-600' : 'text-amber-600'}">${item.score}/${item.total} câu đúng</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================
  // CHẾ ĐỘ 1: HỌC FLASHCARD
  // ==========================================


  function attachLiveToneConverter(inputId, shouldConvertFn, onEnterFn) {
    const input = document.getElementById(inputId);
    if (!input || input._toneListenerAttached) return;
    input._toneListenerAttached = true;

    input.addEventListener('input', function () {
      if (shouldConvertFn && !shouldConvertFn()) return;
      const settings = DataStore.getSettings();
      if (!settings.liveToneConvert) return;

      const val = input.value;
      if (/[a-zA-ZüÜ]+[1-5]/.test(val)) {
        const cursor = input.selectionStart;
        const converted = PinyinUtils.numberedToAccented(val);
        if (converted !== val) {
          input.value = converted;
          input.selectionStart = input.selectionEnd = Math.min(cursor, converted.length);
        }
      }
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (onEnterFn) onEnterFn();
      }
    });
  }

  function setupDictationLiveToneConverter() {
    attachLiveToneConverter(
      'dictAnswerInput',
      () => dictationMode === 'pinyin',
      () => {
        if (isDictationChecked) R.nextDictationExercise();
        else R.checkDictationAnswer();
      }
    );
  }

  /**
   * Tự động chuyển đổi số thanh thành dấu ngay khi học sinh đang gõ
   * Ví dụ: gõ "lao3" -> biến thành "lǎo"!
   */
  function setupLiveToneConverter() {
    attachLiveToneConverter(
      'quizAnswerInput',
      () => true,
      () => {
        if (isCurrentAnswerChecked) R.goToNextQuestion();
        else R.checkCurrentAnswer();
      }
    );
  }

  function setupKeyboardListeners() {
    document.addEventListener('keydown', function (e) {
      // Bỏ qua phím tắt toàn cục nếu đang mở modal
      if (document.querySelector('[id^="modal"]:not(.hidden)')) return;

      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      const isTypingInInput = (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT');

      // Phím tắt phát lại âm thanh (hoạt động cả khi đang focus trong ô nhập liệu)
      if ((e.code === 'Space' && (e.ctrlKey || e.metaKey)) || e.key === 'F2') {
        if (AppState.currentView === 'dictation') {
          e.preventDefault();
          R.playCurrentDictationAudio();
          return;
        } else if (AppState.currentView === 'quiz') {
          e.preventDefault();
          R.speakQuizTargetWord();
          return;
        } else if (AppState.currentView === 'flashcard') {
          e.preventDefault();
          R.speakCurrentFlashcard();
          return;
        }
      }

      if (isTypingInInput) return;

      // Khi đang học Flashcard
      if (AppState.currentView === 'flashcard') {
        if (e.code === 'Space') {
          e.preventDefault();
          R.flipFlashcard();
        } else if (e.key === 'ArrowRight') {
          R.nextFlashcard();
        } else if (e.key === 'ArrowLeft') {
          R.prevFlashcard();
        } else if (e.key === '1') {
          R.handleFlashcardAnswer(false);
        } else if (e.key === '2') {
          R.handleFlashcardAnswer(true);
        }
      }
    });
  }

  // ==========================================
  // KHU VỰC GIÁO VIÊN (TEACHER MANAGEMENT)
  // ==========================================


  Object.assign(R, {
    refreshIcons,
    escapeHtml,
    showToast,
    renderStudentSelector,
    toggleStudentDropdown,
    selectStudent,
    renderVocabSetSelects,
    handleSelectVocabSet,
    renderDashboardStats,
    renderStudentHistory,
    attachLiveToneConverter,
    setupDictationLiveToneConverter,
    setupLiveToneConverter,
    setupKeyboardListeners
  });
})(typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this));
