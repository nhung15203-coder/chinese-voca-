/**
 * CHINESE VOCABULARY MASTER - APPLICATION CONTROLLER (APP.JS)
 * Điều phối toàn bộ luồng giao diện, 4 chế độ học, chấm điểm, thống kê và quản lý giáo viên
 */

const App = (function () {
  'use strict';

  // Biến trạng thái toàn cục của phiên làm việc
  let currentView = 'dashboard';
  let activeVocabSet = null;
  let activeStudent = null;
  let isTeacherAuthenticated = false;
  let isTeacherPreviewMode = false;

  // Trạng thái Flashcard
  let flashcardList = [];
  let flashcardIndex = 0;
  let isCardFlipped = false;

  // Trạng thái Quiz (Kiểm tra)
  let quizMode = 'pinyin'; // 'pinyin' | 'hanzi' | 'mixed'
  let quizQueue = [];
  let quizIndex = 0;
  let quizStartTime = 0;
  let quizTimerInterval = null;
  let quizResults = {
    total: 0,
    correct: 0,
    wrong: 0,
    correctWords: [],
    wrongWords: [],
    durationSec: 0
  };
  let currentRetryCount = 0;
  let isCurrentAnswerChecked = false;

  // Tạm lưu dữ liệu xem trước khi nhập Excel / CSV
  let parsedImportWords = [];
  let currentImportResult = null;

  /**
   * Khởi chạy ứng dụng khi DOM tải xong
   */
  function init() {
    // Nạp dữ liệu học sinh và bộ từ
    DataStore.loadDatabase();
    activeStudent = DataStore.getCurrentStudent();
    
    const sets = DataStore.getVocabularySets();
    const currentSetId = DataStore.getState().currentSetId;
    activeVocabSet = DataStore.getVocabularySetById(currentSetId) || sets[0];

    // Kiểm tra xem có bộ từ vựng được chia sẻ qua URL link không
    checkUrlForSharedSet();

    // Cài đặt icon Lucide nếu có
    refreshIcons();

    // Render các thành phần
    renderStudentSelector();
    renderVocabSetSelects();
    renderDashboardStats();
    renderStudentHistory();
    renderVirtualKeyboard();

    // Thiết lập phím tắt
    setupKeyboardListeners();

    // Gắn sự kiện Live Tone Converter cho ô nhập Quiz
    setupLiveToneConverter();

    // Phân quyền khởi động
    const currentRole = DataStore.getCurrentRole();
    if (currentRole === 'none') {
      showRoleSelectionScreen();
    } else if (currentRole === 'admin') {
      isTeacherAuthenticated = true;
      applyRoleUI('admin');
      navigateTo('teacher');
    } else {
      applyRoleUI('student');
      navigateTo('dashboard');
    }
  }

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

  function showRoleSelectionScreen() {
    currentView = 'roleSelect';
    const views = [
      'viewRoleSelect',
      'viewDashboard', 
      'viewFlashcard', 
      'viewQuiz', 
      'viewResult', 
      'viewReviewNotebook', 
      'viewTeacher'
    ];
    views.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });

    const roleView = document.getElementById('viewRoleSelect');
    if (roleView) roleView.classList.remove('hidden');

    const navContainer = document.getElementById('headerNavContainer');
    if (navContainer) navContainer.classList.add('hidden');

    const banner = document.getElementById('teacherPreviewBanner');
    if (banner) banner.classList.add('hidden');

    renderRoleStudentOptions();
    updateRoleTeacherPinDisplay();
    refreshIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateRoleTeacherPinDisplay() {
    const hintLabel = document.getElementById('roleTeacherPinHintLabel');
    const infoText = document.getElementById('roleTeacherPinInfoText');
    const errEl = document.getElementById('roleTeacherPinError');
    if (errEl) errEl.classList.add('hidden');

    const isDefault = DataStore.isDefaultPin();
    if (hintLabel) {
      if (isDefault) {
        hintLabel.textContent = 'Mặc định: 1234';
        hintLabel.className = 'text-[10px] text-emerald-700 font-semibold font-mono';
      } else {
        hintLabel.textContent = '🔒 Đã đặt mã riêng';
        hintLabel.className = 'text-[10px] text-indigo-700 font-bold';
      }
    }
    if (infoText) {
      if (isDefault) {
        infoText.innerHTML = 'Mã PIN mặc định: <strong class="text-emerald-700 font-mono">1234</strong> (Đổi trong Cài đặt)';
      } else {
        infoText.innerHTML = '🔒 Mật khẩu Quản trị đã được bảo mật riêng';
      }
    }
  }

  function renderRoleStudentOptions() {
    const sel = document.getElementById('roleStudentSelect');
    if (!sel) return;
    const students = DataStore.getStudents();
    const curId = DataStore.getState().currentStudentId;

    let html = '';
    students.forEach(st => {
      const isSel = (st.id === curId) ? 'selected' : '';
      html += `<option value="${st.id}" ${isSel}>${st.name} (${st.code || 'HS'})</option>`;
    });
    html += `<option value="__new__">+ Nhập họ và tên học sinh mới...</option>`;
    sel.innerHTML = html;

    const newGroup = document.getElementById('roleNewStudentInputGroup');
    if (newGroup) newGroup.classList.add('hidden');
  }

  function handleRoleStudentSelectChange(val) {
    const newGroup = document.getElementById('roleNewStudentInputGroup');
    if (newGroup) {
      if (val === '__new__') {
        newGroup.classList.remove('hidden');
        const input = document.getElementById('roleNewStudentName');
        if (input) input.focus();
      } else {
        newGroup.classList.add('hidden');
      }
    }
  }

  function loginAsStudent() {
    const sel = document.getElementById('roleStudentSelect');
    const val = sel ? sel.value : '';

    if (val === '__new__') {
      const input = document.getElementById('roleNewStudentName');
      const name = (input ? input.value : '').trim();
      if (!name) {
        alert('Vui lòng nhập họ và tên của em để bắt đầu học.');
        if (input) input.focus();
        return;
      }
      const newStu = DataStore.createStudent(name);
      activeStudent = newStu;
      DataStore.setCurrentStudent(newStu.id);
    } else {
      DataStore.setCurrentStudent(val);
      activeStudent = DataStore.getCurrentStudent();
    }

    DataStore.setCurrentRole('student');
    applyRoleUI('student');
    navigateTo('dashboard');
  }

  function loginAsTeacher() {
    const input = document.getElementById('roleTeacherPinInput');
    const errEl = document.getElementById('roleTeacherPinError');
    const errText = document.getElementById('roleTeacherPinErrorText');
    const pin = (input ? input.value : '').trim();

    if (DataStore.verifyTeacherPin(pin)) {
      if (errEl) errEl.classList.add('hidden');
      if (input) input.value = '';
      isTeacherAuthenticated = true;
      DataStore.setCurrentRole('admin');
      applyRoleUI('admin');
      navigateTo('teacher');
    } else {
      if (errEl) errEl.classList.remove('hidden');
      if (errText) {
        if (DataStore.isDefaultPin()) {
          errText.textContent = 'Mã PIN chưa chính xác! Vui lòng thử lại (mặc định là 1234).';
        } else {
          errText.textContent = 'Mã PIN chưa chính xác! Nếu quên, bạn có thể bấm "Quên mã PIN?" bên dưới.';
        }
      }
      if (input) {
        input.focus();
        input.select();
      }
    }
  }

  function toggleTeacherPinVisibility() {
    const input = document.getElementById('roleTeacherPinInput');
    const icon = document.getElementById('roleTeacherPinEyeIcon');
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      if (icon) icon.setAttribute('data-lucide', 'eye-off');
    } else {
      input.type = 'password';
      if (icon) icon.setAttribute('data-lucide', 'eye');
    }
    refreshIcons();
  }

  function logout() {
    isTeacherAuthenticated = false;
    isTeacherPreviewMode = false;
    const banner = document.getElementById('teacherPreviewBanner');
    if (banner) banner.classList.add('hidden');
    DataStore.logout();
    showRoleSelectionScreen();
  }

  function applyRoleUI(role) {
    const navContainer = document.getElementById('headerNavContainer');
    if (navContainer) navContainer.classList.remove('hidden');

    const navBtnTea = document.getElementById('navBtnTeacher');
    const stuBadge = document.getElementById('studentAccountBadge');
    const teaBadge = document.getElementById('teacherAccountBadge');

    if (role === 'admin') {
      if (navBtnTea) navBtnTea.classList.remove('hidden');
      if (stuBadge) stuBadge.classList.add('hidden');
      if (teaBadge) teaBadge.classList.remove('hidden');
    } else {
      // ẨN TOÀN BỘ CÁC NÚT QUẢN TRỊ KHI LÀ HỌC SINH
      if (navBtnTea) navBtnTea.classList.add('hidden');
      if (stuBadge) stuBadge.classList.remove('hidden');
      if (teaBadge) teaBadge.classList.add('hidden');
    }

    renderStudentSelector();
    renderVocabSetSelects();
    renderDashboardStats();
    renderStudentHistory();
    refreshIcons();
  }

  function enterTeacherPreview() {
    isTeacherPreviewMode = true;
    const banner = document.getElementById('teacherPreviewBanner');
    if (banner) banner.classList.remove('hidden');
    navigateTo('dashboard');
  }

  function exitTeacherPreview() {
    isTeacherPreviewMode = false;
    const banner = document.getElementById('teacherPreviewBanner');
    if (banner) banner.classList.add('hidden');
    navigateTo('teacher');
  }

  function handleLogoClick() {
    const role = DataStore.getCurrentRole();
    if (role === 'none') {
      showRoleSelectionScreen();
      return;
    }
    navigateTo('dashboard');
  }

  // ==========================================
  // ĐIỀU HƯỚNG MÀN HÌNH (ROUTER)
  // ==========================================

  function navigateTo(viewName) {
    const currentRole = DataStore.getCurrentRole();
    if (currentRole === 'none') {
      showRoleSelectionScreen();
      return;
    }

    // Bảo vệ nghiêm ngặt: Học sinh tuyệt đối không vào được Teacher Area
    if (viewName === 'teacher' && currentRole !== 'admin') {
      alert('Khu vực này chỉ dành cho Giáo viên quản trị.');
      navigateTo('dashboard');
      return;
    }

    // Dọn dẹp âm thanh & ghi âm đang chạy khi chuyển màn hình
    AudioService.stopSpeaking();
    if (typeof isSpeakingRecording !== 'undefined' && isSpeakingRecording) {
      cancelSpeakingPractice();
    }

    currentView = viewName;

    // Ẩn tất cả view
    const views = [
      'viewRoleSelect',
      'viewDashboard', 
      'viewFlashcard', 
      'viewQuiz', 
      'viewDictation',
      'viewResult', 
      'viewReviewNotebook', 
      'viewTeacher'
    ];
    views.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });

    // Cập nhật tab điều hướng header
    const btnStu = document.getElementById('navBtnStudent');
    const btnDic = document.getElementById('navBtnDictation');
    const btnRev = document.getElementById('navBtnReviewNotebook');
    const btnTea = document.getElementById('navBtnTeacher');

    [btnStu, btnDic, btnRev, btnTea].forEach(btn => {
      if (btn) {
        btn.classList.remove('bg-white', 'text-indigo-600', 'shadow-sm');
        btn.classList.add('text-slate-600');
      }
    });

    if (viewName === 'dashboard') {
      document.getElementById('viewDashboard').classList.remove('hidden');
      if (btnStu) {
        btnStu.classList.add('bg-white', 'text-indigo-600', 'shadow-sm');
        btnStu.classList.remove('text-slate-600');
      }
      renderDashboardStats();
      renderStudentHistory();
    } else if (viewName === 'dictation') {
      const dictEl = document.getElementById('viewDictation');
      if (dictEl) dictEl.classList.remove('hidden');
      if (btnDic) {
        btnDic.classList.add('bg-white', 'text-indigo-600', 'shadow-sm');
        btnDic.classList.remove('text-slate-600');
      }
      initDictationView();
    } else if (viewName === 'flashcard') {
      document.getElementById('viewFlashcard').classList.remove('hidden');
    } else if (viewName === 'quiz') {
      document.getElementById('viewQuiz').classList.remove('hidden');
    } else if (viewName === 'result') {
      document.getElementById('viewResult').classList.remove('hidden');
    } else if (viewName === 'review-notebook') {
      document.getElementById('viewReviewNotebook').classList.remove('hidden');
      if (btnRev) {
        btnRev.classList.add('bg-white', 'text-indigo-600', 'shadow-sm');
        btnRev.classList.remove('text-slate-600');
      }
      renderReviewNotebook();
    } else if (viewName === 'teacher') {
      document.getElementById('viewTeacher').classList.remove('hidden');
      if (btnTea) {
        btnTea.classList.add('bg-white', 'text-indigo-600', 'shadow-sm');
        btnTea.classList.remove('text-slate-600');
      }
      renderTeacherArea();
    }

    refreshIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==========================================
  // DASHBOARD & QUẢN LÝ HỌC SINH
  // ==========================================

  function renderStudentSelector() {
    activeStudent = DataStore.getCurrentStudent();
    if (!activeStudent) return;

    const nameEl = document.getElementById('studentCurrentName');
    const avatarEl = document.getElementById('studentAvatar');
    const dashNameEl = document.getElementById('dashStudentName');

    if (nameEl) nameEl.textContent = activeStudent.name;
    if (dashNameEl) dashNameEl.textContent = activeStudent.name;
    if (avatarEl) {
      avatarEl.textContent = activeStudent.name.charAt(0).toUpperCase();
    }

    // Render danh sách trong dropdown
    const container = document.getElementById('studentListContainer');
    if (!container) return;

    const students = DataStore.getStudents();
    container.innerHTML = students.map(s => {
      const isSelected = s.id === activeStudent.id;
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
    activeStudent = DataStore.getCurrentStudent();
    renderStudentSelector();
    toggleStudentDropdown();
    renderDashboardStats();
    renderStudentHistory();
  }

  function renderVocabSetSelects() {
    const sets = DataStore.getVocabularySets();
    const select = document.getElementById('activeVocabSetSelect');
    const teacherSelect = document.getElementById('teacherSetSelect');

    const optionsHtml = sets.map(s => `
      <option value="${s.id}" ${activeVocabSet && s.id === activeVocabSet.id ? 'selected' : ''}>
        ${s.title} (${s.words.length} từ)
      </option>
    `).join('');

    if (select) select.innerHTML = optionsHtml;
    if (teacherSelect) teacherSelect.innerHTML = optionsHtml;
  }

  function handleSelectVocabSet(setId) {
    activeVocabSet = DataStore.getVocabularySetById(setId);
    DataStore.getState().currentSetId = setId;
    DataStore.saveDatabase();
    renderDashboardStats();
  }

  function renderDashboardStats() {
    if (!activeVocabSet || !activeStudent) return;

    const words = activeVocabSet.words || [];
    const stats = SRSEngine.getMemoryOverview(words, activeStudent.wordStats || {});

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
    if (!container || !activeStudent) return;

    const history = activeStudent.studyHistory || [];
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

  function startFlashcard() {
    if (!activeVocabSet || activeVocabSet.words.length === 0) {
      alert('Bộ từ vựng hiện tại chưa có từ nào. Giáo viên hãy thêm từ trước nhé!');
      return;
    }

    flashcardList = [...activeVocabSet.words];
    const settings = DataStore.getSettings();
    if (settings.randomOrder) {
      // Xáo trộn ngẫu nhiên
      for (let i = flashcardList.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [flashcardList[i], flashcardList[j]] = [flashcardList[j], flashcardList[i]];
      }
    }

    flashcardIndex = 0;
    isCardFlipped = false;
    navigateTo('flashcard');
    renderCurrentFlashcard();
  }

  function renderCurrentFlashcard() {
    if (flashcardList.length === 0) return;
    const word = flashcardList[flashcardIndex];
    const total = flashcardList.length;

    // Reset lật thẻ
    isCardFlipped = false;
    const inner = document.getElementById('flashcardInner');
    if (inner) inner.classList.remove('is-flipped');

    // Cập nhật tiến trình
    const progressText = document.getElementById('fcProgressText');
    const progressBar = document.getElementById('fcProgressBar');
    if (progressText) progressText.textContent = `Thẻ ${flashcardIndex + 1} / ${total}`;
    if (progressBar) progressBar.style.width = `${((flashcardIndex + 1) / total) * 100}%`;

    // Trạng thái SRS hiện tại của từ
    const stat = (activeStudent.wordStats || {})[word.id];
    const statusKey = stat ? stat.status : SRSEngine.STATUS.NEW;
    const statusMeta = SRSEngine.STATUS_LABELS[statusKey];
    const badge = document.getElementById('fcStatusBadge');
    if (badge) {
      badge.textContent = statusMeta.text;
      badge.className = `px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusMeta.bg}`;
    }

    // Mặt trước: Chữ Hán
    const frontHanzi = document.getElementById('fcFrontHanzi');
    if (frontHanzi) frontHanzi.textContent = word.hanzi;

    // Mặt sau: Chữ Hán, Pinyin, Nghĩa, Ví dụ
    const backHanzi = document.getElementById('fcBackHanzi');
    const backPinyin = document.getElementById('fcBackPinyin');
    const backMeaning = document.getElementById('fcBackMeaning');
    const backExample = document.getElementById('fcBackExample');
    const backExampleBox = document.getElementById('fcBackExampleBox');

    if (backHanzi) backHanzi.textContent = word.hanzi;
    if (backPinyin) backPinyin.textContent = word.pinyin;
    if (backMeaning) backMeaning.textContent = word.meaning;

    if (word.example && word.example.trim()) {
      if (backExample) backExample.textContent = word.example;
      if (backExampleBox) backExampleBox.classList.remove('hidden');
    } else {
      if (backExampleBox) backExampleBox.classList.add('hidden');
    }

    // Tự động phát âm nếu bật cài đặt
    const settings = DataStore.getSettings();
    if (settings.autoSpeak) {
      speakCurrentFlashcard();
    }
  }

  function flipFlashcard() {
    isCardFlipped = !isCardFlipped;
    const inner = document.getElementById('flashcardInner');
    if (inner) {
      inner.classList.toggle('is-flipped', isCardFlipped);
    }
  }

  function speakCurrentFlashcard(rate = 1.0) {
    if (flashcardList.length === 0) return;
    const word = flashcardList[flashcardIndex];
    AudioService.speakChinese(word.hanzi, rate);
  }

  function toggleFlashcardPinyin() {
    const el = document.getElementById('fcBackPinyin');
    if (el) el.classList.toggle('opacity-0');
  }

  function toggleFlashcardMeaning() {
    const el = document.getElementById('fcBackMeaning');
    if (el) el.classList.toggle('opacity-0');
  }

  function handleFlashcardAnswer(isKnown) {
    if (flashcardList.length === 0) return;
    const word = flashcardList[flashcardIndex];

    // Cập nhật SRS Memory
    const currentStat = (activeStudent.wordStats || {})[word.id];
    const newStat = SRSEngine.updateWordMemory(currentStat, isKnown);
    DataStore.updateStudentWordStat(activeStudent.id, word.id, newStat);

    if (isKnown) {
      AudioService.playCorrectSound();
    } else {
      AudioService.playWrongSound();
    }

    // Sang thẻ tiếp theo hoặc hoàn thành
    if (flashcardIndex < flashcardList.length - 1) {
      flashcardIndex++;
      renderCurrentFlashcard();
    } else {
      AudioService.playCompletionFanfare();
      alert('Chúc mừng! Bạn đã hoàn thành lượt học Flashcard này! 🎉');
      navigateTo('dashboard');
    }
  }

  function nextFlashcard() {
    if (flashcardIndex < flashcardList.length - 1) {
      flashcardIndex++;
      renderCurrentFlashcard();
    }
  }

  function prevFlashcard() {
    if (flashcardIndex > 0) {
      flashcardIndex--;
      renderCurrentFlashcard();
    }
  }

  // ==========================================
  // CHẾ ĐỘ 2, 3, 4: KIỂM TRA (QUIZ ENGINE)
  // ==========================================

  function startQuiz(mode = 'pinyin', reviewOnly = false) {
    if (!activeVocabSet || activeVocabSet.words.length === 0) {
      alert('Bộ từ vựng hiện tại chưa có từ nào. Giáo viên hãy thêm từ trước nhé!');
      return;
    }

    quizMode = mode;
    const settings = DataStore.getSettings();

    // Xây dựng hàng đợi câu hỏi thích ứng (Adaptive Spaced Repetition Queue)
    quizQueue = SRSEngine.buildAdaptiveQuizQueue(
      activeVocabSet.words,
      activeStudent.wordStats || {},
      {
        count: settings.questionCount,
        randomize: settings.randomOrder,
        reviewOnly: reviewOnly
      }
    );

    if (quizQueue.length === 0) {
      if (reviewOnly) {
        alert('Chúc mừng! Hiện tại bạn không có từ nào cần ôn tập trong bộ này!');
      } else {
        alert('Không có từ vựng nào để kiểm tra.');
      }
      return;
    }

    quizIndex = 0;
    quizStartTime = Date.now();
    quizResults = {
      total: quizQueue.length,
      correct: 0,
      wrong: 0,
      correctWords: [],
      wrongWords: [],
      durationSec: 0
    };

    navigateTo('quiz');
    renderCurrentQuizQuestion();
  }

  function renderCurrentQuizQuestion() {
    if (quizIndex >= quizQueue.length) {
      finishQuiz();
      return;
    }

    const currentItem = quizQueue[quizIndex];
    isCurrentAnswerChecked = false;
    currentRetryCount = 0;

    // Cập nhật Header & Tiến trình
    const currentNumEl = document.getElementById('quizCurrentNum');
    const totalNumEl = document.getElementById('quizTotalNum');
    const progressBar = document.getElementById('quizProgressBar');
    const modeBadge = document.getElementById('quizModeBadge');

    if (currentNumEl) currentNumEl.textContent = quizIndex + 1;
    if (totalNumEl) totalNumEl.textContent = quizQueue.length;
    if (progressBar) progressBar.style.width = `${((quizIndex) / quizQueue.length) * 100}%`;

    const modeTitles = {
      pinyin: 'Kiểm tra Pinyin ⭐',
      hanzi: 'Kiểm tra Chữ Hán',
      mixed: 'Kiểm tra Tổng hợp'
    };
    if (modeBadge) modeBadge.textContent = modeTitles[quizMode] || 'Kiểm tra';

    // Xác định kiểu câu hỏi thực tế (đặc biệt trong chế độ tổng hợp)
    let actualType = 'viet_to_pinyin';
    if (quizMode === 'pinyin') {
      actualType = 'viet_to_pinyin';
    } else if (quizMode === 'hanzi') {
      actualType = 'viet_to_hanzi';
    } else if (quizMode === 'mixed') {
      const types = ['viet_to_pinyin', 'hanzi_to_meaning', 'viet_to_hanzi', 'hanzi_to_pinyin'];
      actualType = types[quizIndex % types.length];
    }
    currentItem._actualType = actualType;

    // Thiết lập hiển thị câu hỏi dựa trên kiểu
    const hintEl = document.getElementById('quizQuestionTypeHint');
    const mainEl = document.getElementById('quizQuestionMain');
    const contextEl = document.getElementById('quizQuestionContext');
    const input = document.getElementById('quizAnswerInput');
    const inputLabel = document.getElementById('quizInputLabel');
    const checkBtn = document.getElementById('quizCheckBtn');
    const feedbackBox = document.getElementById('quizFeedbackBox');

    // Ẩn feedback của câu trước
    if (feedbackBox) feedbackBox.classList.add('hidden');
    if (input) {
      input.value = '';
      input.className = 'quiz-input w-full px-5 py-4 text-lg font-bold text-slate-800 bg-slate-50 border-2 border-slate-200 rounded-2xl transition placeholder:text-slate-400 placeholder:font-normal';
      input.disabled = false;
      input.focus();
    }
    if (checkBtn) {
      checkBtn.classList.remove('hidden');
    }

    if (actualType === 'viet_to_pinyin') {
      hintEl.innerHTML = '<span class="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-100 font-bold">Nghĩa tiếng Việt → Nhập Pinyin chuẩn</span>';
      mainEl.textContent = currentItem.meaning;
      inputLabel.textContent = 'Nhập Pinyin bằng bàn phím (có dấu hoặc số thanh):';
      input.placeholder = 'Ví dụ: lǎoshī (hoặc gõ số: lao3shi1)...';
    } else if (actualType === 'viet_to_hanzi') {
      hintEl.innerHTML = '<span class="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-100 font-bold">Nghĩa tiếng Việt → Nhập Chữ Hán (汉字)</span>';
      mainEl.textContent = currentItem.meaning;
      inputLabel.textContent = 'Gõ chữ Hán tương ứng:';
      input.placeholder = 'Gõ chữ Hán...';
    } else if (actualType === 'hanzi_to_pinyin') {
      hintEl.innerHTML = '<span class="bg-purple-50 text-purple-700 px-3 py-1 rounded-full border border-purple-100 font-bold">Chữ Hán → Nhập Pinyin chuẩn</span>';
      mainEl.innerHTML = `<span class="chinese-text text-5xl text-indigo-700 font-extrabold">${currentItem.hanzi}</span>`;
      inputLabel.textContent = 'Nhập Pinyin của chữ Hán trên:';
      input.placeholder = 'Ví dụ: xuéxí...';
    } else if (actualType === 'hanzi_to_meaning') {
      hintEl.innerHTML = '<span class="bg-amber-50 text-amber-700 px-3 py-1 rounded-full border border-amber-100 font-bold">Chữ Hán → Nhập Nghĩa tiếng Việt</span>';
      mainEl.innerHTML = `<span class="chinese-text text-5xl text-amber-700 font-extrabold">${currentItem.hanzi}</span>`;
      inputLabel.textContent = 'Nhập nghĩa tiếng Việt của từ:';
      input.placeholder = 'Ví dụ: Giáo viên...';
    }

    // Hiển thị câu ví dụ gợi ý ngữ cảnh nếu có
    if (currentItem.example && currentItem.example.trim()) {
      contextEl.textContent = `Gợi ý ngữ cảnh: ${currentItem.example}`;
      contextEl.classList.remove('hidden');
    } else {
      contextEl.classList.add('hidden');
    }

    // Cập nhật chỉ báo nghiêm ngặt dấu thanh
    const settings = DataStore.getSettings();
    const strictInd = document.getElementById('toneStrictIndicator');
    if (strictInd) {
      strictInd.textContent = settings.isStrictTone 
        ? 'Chấm nghiêm ngặt dấu thanh' 
        : 'Chấm linh hoạt dấu thanh';
    }

    // Phát âm gợi ý nếu cài đặt bật và là câu hỏi có chữ Hán
    if (settings.autoSpeak && (actualType === 'hanzi_to_meaning' || actualType === 'hanzi_to_pinyin')) {
      AudioService.speakChinese(currentItem.hanzi);
    }
  }

  /**
   * KIỂM TRA ĐÁP ÁN CỦA HỌC SINH (CHỨC NĂNG CỐT LÕI)
   */
  function checkCurrentAnswer() {
    if (isCurrentAnswerChecked) return;

    const currentItem = quizQueue[quizIndex];
    const input = document.getElementById('quizAnswerInput');
    const userAnswer = (input ? input.value : '').trim();

    if (!userAnswer) {
      alert('Vui lòng nhập câu trả lời của bạn!');
      if (input) input.focus();
      return;
    }

    const settings = DataStore.getSettings();
    const actualType = currentItem._actualType || 'viet_to_pinyin';
    let isCorrect = false;
    let feedbackTitle = '';
    let feedbackMsg = '';
    let feedbackType = 'correct';

    // 1. DẠNG BÀI: NHẬP PINYIN (Cốt lõi quan trọng nhất)
    if (actualType === 'viet_to_pinyin' || actualType === 'hanzi_to_pinyin') {
      const pinyinResult = PinyinUtils.verifyPinyin(userAnswer, currentItem.pinyin, settings.isStrictTone);
      isCorrect = pinyinResult.isValid;
      feedbackTitle = isCorrect ? 'Chính xác! Rất tốt! 🎉' : 'Chưa chính xác!';
      feedbackMsg = pinyinResult.message;
      feedbackType = pinyinResult.feedbackType;
    } 
    // 2. DẠNG BÀI: NHẬP CHỮ HÁN
    else if (actualType === 'viet_to_hanzi') {
      const cleanUser = userAnswer.trim();
      const cleanStandard = currentItem.hanzi.trim();
      isCorrect = (cleanUser === cleanStandard);
      feedbackTitle = isCorrect ? 'Chính xác! Rất tốt! 🎉' : 'Chưa chính xác!';
      feedbackMsg = isCorrect 
        ? 'Bạn đã viết đúng chữ Hán chuẩn!' 
        : `Chữ Hán chuẩn là: ${cleanStandard}`;
    } 
    // 3. DẠNG BÀI: NHẬP NGHĨA TIẾNG VIỆT
    else if (actualType === 'hanzi_to_meaning') {
      const normUser = userAnswer.toLowerCase().trim();
      const normStandard = currentItem.meaning.toLowerCase().trim();
      // So sánh tương đối hoặc chứa từ khóa
      isCorrect = normStandard.includes(normUser) || normUser.includes(normStandard);
      feedbackTitle = isCorrect ? 'Chính xác! Rất tốt! 🎉' : 'Chưa chính xác!';
      feedbackMsg = isCorrect 
        ? 'Bạn đã hiểu đúng nghĩa của từ!' 
        : `Nghĩa chuẩn là: ${currentItem.meaning}`;
    }

    isCurrentAnswerChecked = true;

    // Cập nhật thuật toán Spaced Repetition cho học sinh
    const currentStat = (activeStudent.wordStats || {})[currentItem.id];
    const newStat = SRSEngine.updateWordMemory(currentStat, isCorrect);
    DataStore.updateStudentWordStat(activeStudent.id, currentItem.id, newStat);

    // Xử lý giao diện phản hồi
    const feedbackBox = document.getElementById('quizFeedbackBox');
    const iconBox = document.getElementById('feedbackIconBox');
    const icon = document.getElementById('feedbackIcon');
    const titleEl = document.getElementById('feedbackTitle');
    const msgEl = document.getElementById('feedbackMessage');
    const retryBtn = document.getElementById('quizRetryBtn');
    const checkBtn = document.getElementById('quizCheckBtn');

    const hanziEl = document.getElementById('feedbackHanzi');
    const pinyinEl = document.getElementById('feedbackPinyin');
    const meaningEl = document.getElementById('feedbackMeaning');

    if (hanziEl) hanziEl.textContent = currentItem.hanzi;
    if (pinyinEl) pinyinEl.textContent = currentItem.pinyin;
    if (meaningEl) meaningEl.textContent = currentItem.meaning;

    if (titleEl) titleEl.textContent = feedbackTitle;
    if (msgEl) msgEl.textContent = feedbackMsg;

    if (isCorrect) {
      // ĐÚNG:
      AudioService.playCorrectSound();
      quizResults.correct++;
      quizResults.correctWords.push(currentItem);

      if (input) {
        input.classList.remove('quiz-input');
        input.classList.add('input-correct');
      }
      if (feedbackBox) {
        feedbackBox.className = 'rounded-2xl p-5 border bg-emerald-50/70 border-emerald-200 space-y-3';
      }
      if (iconBox) iconBox.className = 'w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white bg-emerald-600 shadow-md shadow-emerald-200';
      if (icon) icon.setAttribute('data-lucide', 'check');
      if (retryBtn) retryBtn.classList.add('hidden');
    } else {
      // SAI:
      AudioService.playWrongSound();
      quizResults.wrong++;
      quizResults.wrongWords.push({
        ...currentItem,
        userAnswer: userAnswer,
        feedbackMsg: feedbackMsg
      });

      // THUẬT TOÁN SRS: Đưa từ trả lời sai quay lại kiểm tra thêm lần nữa ở câu sau!
      quizQueue = SRSEngine.requeueFailedWord(quizQueue, quizIndex, currentItem);

      if (input) {
        input.classList.remove('quiz-input');
        input.classList.add('input-wrong');
      }
      if (feedbackBox) {
        feedbackBox.className = 'rounded-2xl p-5 border bg-rose-50/70 border-rose-200 space-y-3';
      }
      if (iconBox) iconBox.className = 'w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white bg-rose-600 shadow-md shadow-rose-200';
      if (icon) icon.setAttribute('data-lucide', 'alert-circle');

      // Cho phép thử lại nếu cấu hình có cho phép
      if (settings.allowRetryCount > 0 && currentRetryCount < settings.allowRetryCount) {
        if (retryBtn) retryBtn.classList.remove('hidden');
      } else {
        if (retryBtn) retryBtn.classList.add('hidden');
      }
    }

    if (checkBtn) checkBtn.classList.add('hidden');
    if (feedbackBox) feedbackBox.classList.remove('hidden');

    // Tự động phát âm chuẩn đáp án
    AudioService.speakChinese(currentItem.hanzi);
    refreshIcons();
  }

  function retryCurrentQuestion() {
    isCurrentAnswerChecked = false;
    currentRetryCount++;

    const input = document.getElementById('quizAnswerInput');
    const feedbackBox = document.getElementById('quizFeedbackBox');
    const checkBtn = document.getElementById('quizCheckBtn');
    const retryBtn = document.getElementById('quizRetryBtn');

    if (input) {
      input.value = '';
      input.className = 'quiz-input w-full px-5 py-4 text-lg font-bold text-slate-800 bg-slate-50 border-2 border-slate-200 rounded-2xl transition placeholder:text-slate-400 placeholder:font-normal';
      input.focus();
    }
    if (feedbackBox) feedbackBox.classList.add('hidden');
    if (checkBtn) checkBtn.classList.remove('hidden');
    if (retryBtn) retryBtn.classList.add('hidden');
  }

  function goToNextQuestion() {
    quizIndex++;
    renderCurrentQuizQuestion();
  }

  function speakQuizTargetWord() {
    const currentItem = quizQueue[quizIndex];
    if (currentItem) {
      AudioService.speakChinese(currentItem.hanzi);
    }
  }

  function confirmExitQuiz() {
    if (confirm('Bạn có chắc chắn muốn dừng bài kiểm tra hiện tại không?')) {
      navigateTo('dashboard');
    }
  }

  function finishQuiz() {
    quizResults.durationSec = Math.round((Date.now() - quizStartTime) / 1000);
    
    // Lưu lịch sử bài thi
    DataStore.saveQuizHistory(activeStudent.id, {
      setId: activeVocabSet.id,
      setName: activeVocabSet.title,
      mode: quizMode,
      score: quizResults.correct,
      total: quizResults.correct + quizResults.wrong,
      durationSec: quizResults.durationSec
    });

    AudioService.playCompletionFanfare();
    renderQuizResults();
    navigateTo('result');
  }

  function renderQuizResults() {
    const totalAttempted = quizResults.correct + quizResults.wrong;
    const accuracy = totalAttempted > 0 ? Math.round((quizResults.correct / totalAttempted) * 100) : 0;

    const accEl = document.getElementById('resAccuracyPercent');
    const corrEl = document.getElementById('resCorrectCount');
    const wrgEl = document.getElementById('resWrongCount');
    const durEl = document.getElementById('resDuration');
    const encEl = document.getElementById('resultEncouragement');
    const countMastered = document.getElementById('resCountMastered');
    const countWrong = document.getElementById('resCountWrong');
    const listCorr = document.getElementById('resListCorrect');
    const listWrg = document.getElementById('resListWrong');
    const practiceWeakBtn = document.getElementById('resPracticeWeakBtn');

    if (accEl) accEl.textContent = `${accuracy}%`;
    if (corrEl) corrEl.textContent = `${quizResults.correct}/${totalAttempted}`;
    if (wrgEl) wrgEl.textContent = `${quizResults.wrong}`;
    
    const minutes = Math.floor(quizResults.durationSec / 60);
    const seconds = quizResults.durationSec % 60;
    if (durEl) durEl.textContent = `${minutes > 0 ? minutes + 'm ' : ''}${seconds}s`;

    if (encEl) {
      if (accuracy >= 90) {
        encEl.textContent = 'Xuất sắc tuyệt đối! Bạn nắm rất vững Pinyin và chữ Hán!';
      } else if (accuracy >= 70) {
        encEl.textContent = 'Rất tốt! Bạn nhớ được đa số từ, hãy chú ý thêm dấu thanh điệu nhé!';
      } else {
        encEl.textContent = 'Cố gắng lên nhé! Hãy luyện tập lại các từ sai để khắc sâu ghi nhớ.';
      }
    }

    if (countMastered) countMastered.textContent = quizResults.correctWords.length;
    if (countWrong) countWrong.textContent = quizResults.wrongWords.length;

    // Render danh sách từ đúng
    if (listCorr) {
      if (quizResults.correctWords.length === 0) {
        listCorr.innerHTML = '<p class="text-xs text-slate-400 text-center py-4">Chưa có câu trả lời đúng.</p>';
      } else {
        listCorr.innerHTML = quizResults.correctWords.map(w => `
          <div class="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-center justify-between text-xs">
            <div class="flex items-center gap-2.5">
              <span class="font-extrabold text-base text-slate-900 chinese-text">${w.hanzi}</span>
              <span class="font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-md">${w.pinyin}</span>
              <span class="text-slate-600">${w.meaning}</span>
            </div>
            <button onclick="AudioService.speakChinese('${w.hanzi}')" class="text-emerald-700 hover:text-emerald-900 p-1">
              <i data-lucide="volume-2" class="w-4 h-4"></i>
            </button>
          </div>
        `).join('');
      }
    }

    // Render danh sách từ sai
    if (listWrg) {
      if (quizResults.wrongWords.length === 0) {
        listWrg.innerHTML = '<p class="text-xs text-emerald-600 text-center py-4 font-semibold">Tuyệt vời! Bạn không làm sai câu nào!</p>';
        if (practiceWeakBtn) practiceWeakBtn.classList.add('hidden');
      } else {
        if (practiceWeakBtn) practiceWeakBtn.classList.remove('hidden');
        listWrg.innerHTML = quizResults.wrongWords.map(w => `
          <div class="p-2.5 rounded-xl bg-rose-50/60 border border-rose-100 text-xs space-y-1">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="font-extrabold text-base text-slate-900 chinese-text">${w.hanzi}</span>
                <span class="font-bold text-indigo-700">${w.pinyin}</span>
                <span class="text-slate-600">(${w.meaning})</span>
              </div>
              <button onclick="AudioService.speakChinese('${w.hanzi}')" class="text-indigo-600 hover:text-indigo-800 p-1">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
              </button>
            </div>
            <div class="text-[11px] text-slate-500">
              <span>Bạn đã nhập: <code class="text-rose-600 font-bold bg-white px-1 py-0.5 rounded border border-rose-200">${w.userAnswer || '(trống)'}</code></span>
              <span class="block text-rose-600 font-medium">${w.feedbackMsg || ''}</span>
            </div>
          </div>
        `).join('');
      }
    }

    refreshIcons();
  }

  function restartQuiz() {
    startQuiz(quizMode);
  }

  function practiceWeakWordsFromQuiz() {
    if (quizResults.wrongWords.length === 0) return;
    quizQueue = [...quizResults.wrongWords];
    quizIndex = 0;
    quizStartTime = Date.now();
    quizResults = {
      total: quizQueue.length,
      correct: 0,
      wrong: 0,
      correctWords: [],
      wrongWords: [],
      durationSec: 0
    };
    navigateTo('quiz');
    renderCurrentQuizQuestion();
  }

  // ==========================================
  // SỔ TAY TỪ CẦN ÔN TẬP (REVIEW NOTEBOOK)
  // ==========================================

  const TABLE_PAGE_SIZE = 50;
  let reviewTablePage = 1;
  let teacherTablePage = 1;

  function renderPaginationBar(containerId, totalItems, currentPage, onPageChange) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const totalPages = Math.max(1, Math.ceil(totalItems / TABLE_PAGE_SIZE));
    if (totalItems <= TABLE_PAGE_SIZE) {
      container.innerHTML = `<span class="text-slate-400 font-medium">Hiển thị toàn bộ ${totalItems} từ</span>`;
      return;
    }
    const safePage = Math.min(Math.max(1, currentPage), totalPages);
    const startIdx = (safePage - 1) * TABLE_PAGE_SIZE + 1;
    const endIdx = Math.min(totalItems, safePage * TABLE_PAGE_SIZE);

    container.innerHTML = `
      <span class="text-slate-500 font-medium">Hiển thị <b>${startIdx}-${endIdx}</b> / <b>${totalItems}</b> từ</span>
      <div class="flex items-center gap-1.5">
        <button type="button" data-page="${safePage - 1}" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-100 disabled:opacity-40" ${safePage <= 1 ? 'disabled' : ''}>« Trước</button>
        <span class="px-2 font-bold text-indigo-700">Trang ${safePage} / ${totalPages}</span>
        <button type="button" data-page="${safePage + 1}" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-100 disabled:opacity-40" ${safePage >= totalPages ? 'disabled' : ''}>Sau »</button>
      </div>
    `;
    container.querySelectorAll('button[data-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextP = parseInt(btn.getAttribute('data-page'), 10);
        if (nextP >= 1 && nextP <= totalPages) onPageChange(nextP);
      });
    });
  }

  function renderReviewNotebook() {
    const tbody = document.getElementById('weakWordsTableBody');
    if (!tbody || !activeVocabSet || !activeStudent) return;

    const words = activeVocabSet.words || [];
    const statsMap = activeStudent.wordStats || {};
    const searchEl = document.getElementById('weakWordsSearchInput');
    const q = (searchEl ? searchEl.value : '').trim().toLowerCase();

    if (searchEl && !searchEl._bound) {
      searchEl._bound = true;
      searchEl.addEventListener('input', () => {
        reviewTablePage = 1;
        renderReviewNotebook();
      });
    }

    // Lọc và ánh xạ trạng thái
    const filtered = q
      ? words.filter(w => w.hanzi.includes(q) || (w.pinyin || '').toLowerCase().includes(q) || (w.meaning || '').toLowerCase().includes(q))
      : words;

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center py-6 text-slate-400">Không tìm thấy từ vựng phù hợp.</td></tr>';
      renderPaginationBar('weakWordsPagination', 0, 1, () => {});
      return;
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / TABLE_PAGE_SIZE));
    if (reviewTablePage > totalPages) reviewTablePage = 1;
    const start = (reviewTablePage - 1) * TABLE_PAGE_SIZE;
    const pageItems = filtered.slice(start, start + TABLE_PAGE_SIZE);

    tbody.innerHTML = pageItems.map(w => {
      const stat = statsMap[w.id] || SRSEngine.createInitialWordStat(w.id);
      const meta = SRSEngine.STATUS_LABELS[stat.status];
      return `
        <tr class="hover:bg-slate-50 transition">
          <td class="p-3.5 font-bold text-base chinese-text text-slate-900">${w.hanzi}</td>
          <td class="p-3.5 font-bold text-indigo-700">${w.pinyin}</td>
          <td class="p-3.5 font-medium text-slate-800">${w.meaning}</td>
          <td class="p-3.5 text-center">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${meta.bg}">
              ${meta.text}
            </span>
          </td>
          <td class="p-3.5 text-center font-bold text-rose-600">${stat.wrongCount}</td>
          <td class="p-3.5 text-right">
            <button onclick="AudioService.speakChinese('${w.hanzi}')" class="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg" title="Phát âm">
              <i data-lucide="volume-2" class="w-4 h-4"></i>
            </button>
          </td>
        </tr>
      `;
    }).join('');

    renderPaginationBar('weakWordsPagination', filtered.length, reviewTablePage, (nextP) => {
      reviewTablePage = nextP;
      renderReviewNotebook();
    });

    refreshIcons();
  }

  // ==========================================
  // BÀN PHÍM ẢO PINYIN & LIVE TONE CONVERTER
  // ==========================================

  function renderVirtualKeyboard() {
    const container = document.getElementById('virtualKeysContainer');
    if (!container || !PinyinUtils.VIRTUAL_KEYBOARD_KEYS) return;

    let html = '';
    PinyinUtils.VIRTUAL_KEYBOARD_KEYS.forEach(group => {
      group.chars.forEach(char => {
        html += `
          <button type="button" onclick="App.insertPinyinChar('${char}')" class="pinyin-key px-2.5 py-1.5 bg-white hover:bg-indigo-50 hover:text-indigo-600 text-slate-800 font-bold text-sm rounded-lg border border-slate-200 shadow-sm transition">
            ${char}
          </button>
        `;
      });
    });

    container.innerHTML = html;
  }

  function toggleVirtualKeyboard() {
    const container = document.getElementById('virtualKeysContainer');
    const btn = document.getElementById('toggleVkBtn');
    if (container && btn) {
      container.classList.toggle('hidden');
      btn.textContent = container.classList.contains('hidden') ? 'Hiện phím' : 'Ẩn bớt';
    }
  }

  function insertPinyinChar(char) {
    const input = document.getElementById('quizAnswerInput');
    if (!input) return;

    const start = input.selectionStart || input.value.length;
    const end = input.selectionEnd || input.value.length;
    const text = input.value;

    input.value = text.substring(0, start) + char + text.substring(end);
    input.selectionStart = input.selectionEnd = start + char.length;
    input.focus();
  }

  // ==========================================
  // CHẾ ĐỘ 5: LUYỆN NGHE CHÉP LẠI (DICTATION / 听写)
  // ==========================================

  let dictationQueue = [];
  let dictationIndex = 0;
  let dictationMode = 'hanzi'; // 'hanzi' | 'pinyin'
  let dictationSpeed = 1.0;    // 0.5 | 0.75 | 1.0 | 1.25
  let dictationListenCount = 0;
  let isDictationChecked = false;
  let isDictationAudioPlaying = false;
  let dictSessionScores = [];

  function updateDictationSessionStats() {
    const badge = document.getElementById('dictSessionStatsBadge');
    if (!badge) return;
    if (dictSessionScores.length === 0) {
      badge.classList.add('hidden');
      return;
    }
    const avg = Math.round(dictSessionScores.reduce((sum, s) => sum + s, 0) / dictSessionScores.length);
    badge.textContent = `Đã làm: ${dictSessionScores.length} • TB: ${avg}%`;
    badge.classList.remove('hidden');
  }

  function initDictationView() {
    dictSessionScores = [];
    updateDictationSessionStats();
    const levelSelect = document.getElementById('dictFilterLevel');
    const topicSelect = document.getElementById('dictFilterTopic');
    const selectedLevel = levelSelect ? levelSelect.value : 'Tất cả';
    const selectedTopic = topicSelect ? topicSelect.value : 'all';

    if (typeof DictationEngine === 'undefined') {
      console.warn('DictationEngine chưa được nạp.');
      return;
    }

    dictationQueue = DictationEngine.filterExercises({
      level: selectedLevel,
      topic: selectedTopic
    });

    if (dictationQueue.length === 0) {
      dictationQueue = DictationEngine.getAllExercises();
    }

    // Xáo trộn nhẹ để đa dạng
    dictationQueue = dictationQueue.sort(() => Math.random() - 0.5);

    dictationIndex = 0;
    renderDictationVirtualKeyboard();
    setupDictationLiveToneConverter();
    renderCurrentDictation();
    refreshIcons();
  }

  function handleDictationFilterChange() {
    initDictationView();
  }

  function setDictationMode(mode) {
    if (isSpeakingRecording) {
      cancelSpeakingPractice();
    }
    dictationMode = mode;
    const hanziBtn = document.getElementById('dictModeHanziBtn');
    const pinyinBtn = document.getElementById('dictModePinyinBtn');
    const speakBtn = document.getElementById('dictModeSpeakBtn');
    const inputLabel = document.getElementById('dictInputLabel');
    const inputHint = document.getElementById('dictInputModeHint');
    const vkContainer = document.getElementById('dictVirtualKeyboard');
    const input = document.getElementById('dictAnswerInput');

    const writingContainer = document.getElementById('dictWritingContainer');
    const speakingContainer = document.getElementById('dictSpeakingContainer');

    // Cập nhật kiểu nút bấm
    [hanziBtn, pinyinBtn, speakBtn].forEach(b => {
      if (b) b.className = 'flex-1 py-1.5 text-xs font-semibold text-slate-600 rounded-lg transition-all hover:text-slate-900 flex items-center justify-center gap-1 cursor-pointer';
    });

    if (mode === 'speaking') {
      if (speakBtn) {
        speakBtn.className = 'flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all bg-white text-rose-600 shadow-xs flex items-center justify-center gap-1 cursor-pointer';
      }
      if (writingContainer) writingContainer.classList.add('hidden');
      if (speakingContainer) speakingContainer.classList.remove('hidden');
      updateSpeakingSentenceDisplay();
    } else {
      if (speakingContainer) speakingContainer.classList.add('hidden');
      if (writingContainer) writingContainer.classList.remove('hidden');

      if (mode === 'hanzi') {
        if (hanziBtn) {
          hanziBtn.className = 'flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all bg-white text-indigo-700 shadow-xs cursor-pointer';
        }
        if (inputLabel) inputLabel.textContent = 'Gõ lại câu chữ Hán bạn vừa nghe được:';
        if (inputHint) inputHint.textContent = 'Nhập chữ Hán tương ứng';
        if (vkContainer) vkContainer.classList.add('hidden');
        if (input) input.placeholder = 'Lắng nghe âm thanh và gõ chữ Hán vào đây...';
      } else {
        if (pinyinBtn) {
          pinyinBtn.className = 'flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all bg-white text-indigo-700 shadow-xs cursor-pointer';
        }
        if (inputLabel) inputLabel.textContent = 'Gõ lại phiên âm Pinyin của câu bạn vừa nghe được:';
        if (inputHint) inputHint.textContent = 'Gõ Pinyin (có dấu hoặc số thanh như ni3 hao3)';
        if (vkContainer) vkContainer.classList.remove('hidden');
        if (input) input.placeholder = 'Ví dụ: nǐ hǎo (hoặc gõ số ni3 hao3)...';
      }

      if (!isDictationChecked && input) {
        input.focus();
      }
    }

    refreshIcons();
  }

  function setDictationSpeed(speed) {
    dictationSpeed = speed;
    const speedButtons = document.querySelectorAll('.dict-speed-btn');
    speedButtons.forEach(btn => {
      btn.className = 'dict-speed-btn px-3 py-1 text-xs font-bold rounded-xl transition text-slate-600 hover:text-slate-900 cursor-pointer';
    });

    const activeBtnId = `dictSpeedBtn_${String(speed).replace('.', '_')}`;
    const activeBtn = document.getElementById(activeBtnId);
    if (activeBtn) {
      activeBtn.className = 'dict-speed-btn px-3 py-1 text-xs font-bold rounded-xl transition bg-amber-600 text-white shadow-xs cursor-pointer';
    }
  }

  function renderCurrentDictation() {
    if (dictationQueue.length === 0) return;

    const exercise = dictationQueue[dictationIndex];
    isDictationChecked = false;
    dictationListenCount = 0;

    const currIdxEl = document.getElementById('dictCurrentIndex');
    const totalEl = document.getElementById('dictTotalCount');
    if (currIdxEl) currIdxEl.textContent = dictationIndex + 1;
    if (totalEl) totalEl.textContent = dictationQueue.length;

    const lvlEl = document.getElementById('dictExerciseLevelBadge');
    const topicTextEl = document.getElementById('dictExerciseTopicText');
    if (lvlEl) lvlEl.textContent = exercise.level || 'HSK 1';
    
    if (typeof DictationEngine !== 'undefined') {
      const topicMeta = DictationEngine.getTopicMeta(exercise.topic);
      if (topicTextEl) topicTextEl.textContent = topicMeta.name;
    }

    const playCountEl = document.getElementById('dictPlayCount');
    if (playCountEl) playCountEl.textContent = '0';

    const statusTextEl = document.getElementById('dictAudioStatusText');
    if (statusTextEl) {
      statusTextEl.innerHTML = '<span>Bấm nút loa để nghe câu phát âm chuẩn</span>';
    }

    const input = document.getElementById('dictAnswerInput');
    if (input) {
      input.value = '';
      input.disabled = false;
      input.className = 'w-full px-5 py-4 text-lg font-bold text-slate-900 bg-slate-50 border-2 border-slate-200 rounded-2xl transition focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-100 placeholder:text-slate-400 placeholder:font-normal resize-none';
      input.focus();
    }

    const resCard = document.getElementById('dictResultCard');
    if (resCard) resCard.classList.add('hidden');

    const checkBtn = document.getElementById('dictCheckBtn');
    if (checkBtn) checkBtn.classList.remove('hidden');

    updateSpeakingSentenceDisplay();
    const myVoiceBtn = document.getElementById('dictPlayMyVoiceBtn');
    const resultMyVoiceBtn = document.getElementById('dictResultMyVoiceBtn');
    if (myVoiceBtn) myVoiceBtn.classList.add('hidden');
    if (resultMyVoiceBtn) resultMyVoiceBtn.classList.add('hidden');
    const liveBox = document.getElementById('dictLiveTranscriptBox');
    if (liveBox) liveBox.classList.add('hidden');

    // Tự động phát âm lần đầu sau khi chuyển câu
    setTimeout(() => {
      playCurrentDictationAudio();
    }, 350);

    refreshIcons();
  }

  function playCurrentDictationAudio() {
    if (dictationQueue.length === 0) return;
    const exercise = dictationQueue[dictationIndex];
    if (!exercise) return;

    dictationListenCount++;
    const playCountEl = document.getElementById('dictPlayCount');
    if (playCountEl) playCountEl.textContent = dictationListenCount;

    const playBtn = document.getElementById('dictPlayBtn');
    const statusText = document.getElementById('dictAudioStatusText');

    if (playBtn) {
      playBtn.classList.add('animate-pulse', 'ring-4', 'ring-amber-300');
    }
    if (statusText) {
      statusText.innerHTML = '<span class="text-amber-700 font-extrabold flex items-center justify-center gap-1.5"><i data-lucide="radio" class="w-4 h-4 animate-pulse"></i> Đang phát âm câu mẫu (tốc độ ' + dictationSpeed + 'x)...</span>';
      refreshIcons();
    }

    AudioService.speakChinese(
      exercise.hanzi,
      dictationSpeed,
      () => {
        isDictationAudioPlaying = true;
      },
      () => {
        isDictationAudioPlaying = false;
        if (playBtn) {
          playBtn.classList.remove('animate-pulse', 'ring-4', 'ring-amber-300');
        }
        if (statusText) {
          statusText.innerHTML = '<span class="text-emerald-700 font-bold flex items-center justify-center gap-1"><i data-lucide="check" class="w-3.5 h-3.5"></i> Đã phát xong! Hãy gõ nội dung bạn nghe được.</span>';
          refreshIcons();
        }
      }
    );
  }

  /**
   * Hiển thị thẻ kết quả dùng chung cho cả Nghe Chép (Viết) và Luyện Nói (Speaking)
   */
  function renderDictationResultCard(evalResult, exercise, isSpeaking = false) {
    if (evalResult.accuracy >= 80) {
      AudioService.playCorrectSound();
    } else {
      AudioService.playWrongSound();
    }

    const resCard = document.getElementById('dictResultCard');
    const scoreBadge = document.getElementById('dictScoreBadge');
    const titleEl = document.getElementById('dictFeedbackTitle');
    const subEl = document.getElementById('dictFeedbackSub');
    const diffEl = document.getElementById('dictDiffContent');
    const hanziEl = document.getElementById('dictStandardHanzi');
    const pinyinEl = document.getElementById('dictStandardPinyin');
    const meaningEl = document.getElementById('dictStandardMeaning');

    if (scoreBadge) {
      scoreBadge.textContent = evalResult.accuracy + '%';
      if (evalResult.accuracy === 100) {
        scoreBadge.className = 'text-2xl font-black px-3.5 py-1 rounded-2xl text-white bg-emerald-600 shadow-md';
      } else if (evalResult.accuracy >= 80) {
        scoreBadge.className = 'text-2xl font-black px-3.5 py-1 rounded-2xl text-white bg-teal-600 shadow-md';
      } else if (evalResult.accuracy >= 60) {
        scoreBadge.className = 'text-2xl font-black px-3.5 py-1 rounded-2xl text-white bg-amber-600 shadow-md';
      } else {
        scoreBadge.className = 'text-2xl font-black px-3.5 py-1 rounded-2xl text-white bg-rose-600 shadow-md';
      }
    }

    if (titleEl) {
      if (isSpeaking) {
        if (evalResult.accuracy === 100) titleEl.textContent = 'Phát âm xuất sắc! (发音非常标准 🎉)';
        else if (evalResult.accuracy >= 80) titleEl.textContent = 'Rất tốt! (发音很好 ⭐)';
        else if (evalResult.accuracy >= 60) titleEl.textContent = 'Đạt yêu cầu! (及格 👍)';
        else titleEl.textContent = 'Cần luyện tập thêm! (加油 💪)';
      } else {
        if (evalResult.accuracy === 100) titleEl.textContent = 'Xuất sắc! (完美)';
        else if (evalResult.accuracy >= 80) titleEl.textContent = 'Rất tốt! (优秀)';
        else if (evalResult.accuracy >= 60) titleEl.textContent = 'Đạt yêu cầu! (及格)';
        else titleEl.textContent = 'Cần luyện tập thêm! (加油)';
      }
    }

    if (subEl) subEl.textContent = evalResult.feedbackMessage;
    if (diffEl) {
      if (isSpeaking && currentSpokenTranscript) {
        diffEl.innerHTML = `<div class="mb-2 text-xs font-semibold text-slate-500">Bạn đã phát âm: <span class="text-rose-600 font-bold bg-white px-2 py-0.5 rounded border border-rose-200">${escapeHtml(currentSpokenTranscript)}</span></div>` + evalResult.diffHtml;
      } else {
        diffEl.innerHTML = evalResult.diffHtml;
      }
    }
    if (hanziEl) hanziEl.textContent = exercise.hanzi;
    if (pinyinEl) pinyinEl.textContent = exercise.pinyin;
    if (meaningEl) meaningEl.textContent = exercise.meaning;

    if (resCard) {
      resCard.classList.remove('hidden');
      if (evalResult.accuracy >= 80) {
        resCard.className = 'rounded-3xl border-2 border-emerald-300 bg-emerald-50/40 p-5 sm:p-6 space-y-4 transition-all duration-300';
      } else {
        resCard.className = 'rounded-3xl border-2 border-amber-300 bg-amber-50/30 p-5 sm:p-6 space-y-4 transition-all duration-300';
      }
    }

    dictSessionScores.push(evalResult.accuracy);
    updateDictationSessionStats();
  }

  function checkDictationAnswer() {
    if (isDictationChecked || dictationQueue.length === 0) return;

    const exercise = dictationQueue[dictationIndex];
    const input = document.getElementById('dictAnswerInput');
    const userAnswer = (input ? input.value : '').trim();

    if (!userAnswer) {
      showToast('Vui lòng nhập câu bạn vừa nghe được trước khi kiểm tra!', 'warning');
      if (input) input.focus();
      return;
    }

    isDictationChecked = true;
    const target = dictationMode === 'pinyin' ? exercise.pinyin : exercise.hanzi;
    const evalResult = DictationEngine.evaluateAnswer(userAnswer, target, dictationMode);

    renderDictationResultCard(evalResult, exercise, false);

    if (input) {
      input.disabled = true;
    }

    DictationEngine.saveDictationResult({
      exerciseId: exercise.id,
      level: exercise.level,
      topic: exercise.topic,
      hanzi: exercise.hanzi,
      userAnswer: userAnswer,
      accuracy: evalResult.accuracy,
      mode: dictationMode,
      speed: dictationSpeed
    });

    refreshIcons();
  }

  function skipCurrentDictation() {
    if (dictationQueue.length === 0) return;
    const input = document.getElementById('dictAnswerInput');
    if (input) input.value = '(Đã xem đáp án)';
    checkDictationAnswer();
  }

  function nextDictationExercise() {
    if (dictationIndex < dictationQueue.length - 1) {
      dictationIndex++;
      renderCurrentDictation();
    } else {
      AudioService.playCompletionFanfare();
      const avg = dictSessionScores.length > 0
        ? Math.round(dictSessionScores.reduce((s, x) => s + x, 0) / dictSessionScores.length)
        : 100;
      showToast(`Chúc mừng! Bạn đã hoàn thành lượt nghe chép (Điểm TB: ${avg}%) 🎉`, 'success');
      navigateTo('dashboard');
    }
  }

  function renderDictationVirtualKeyboard() {
    const container = document.getElementById('dictVirtualKeysContainer');
    if (!container || typeof PinyinUtils === 'undefined') return;

    container.innerHTML = PinyinUtils.VIRTUAL_KEYBOARD_KEYS.map(group => `
      <div class="flex items-center gap-1 bg-white px-2 py-1 rounded-xl border border-slate-200 shadow-2xs">
        <span class="text-[10px] font-bold text-slate-400 mr-1">${group.label}:</span>
        ${group.chars.map(c => `
          <button type="button" onclick="App.insertDictationPinyinChar('${c}')" class="w-7 h-7 flex items-center justify-center font-bold text-xs bg-slate-50 hover:bg-amber-500 hover:text-white rounded-lg border border-slate-200 transition text-slate-800 cursor-pointer">
            ${c}
          </button>
        `).join('')}
      </div>
    `).join('');
  }

  function insertDictationPinyinChar(char) {
    const input = document.getElementById('dictAnswerInput');
    if (!input || input.disabled) return;

    const start = input.selectionStart || input.value.length;
    const end = input.selectionEnd || input.value.length;
    const val = input.value;
    input.value = val.substring(0, start) + char + val.substring(end);
    input.focus();
    input.selectionStart = input.selectionEnd = start + char.length;
  }


  // ==========================================
  // CHỨC NĂNG NÓI LẠI CÂU MẪU (SPEAKING / SHADOWING)
  // ==========================================

  let isSpeakingRecording = false;
  let currentSpokenTranscript = '';

  function updateSpeakingSentenceDisplay() {
    if (dictationQueue.length === 0) return;
    const exercise = dictationQueue[dictationIndex];
    if (!exercise) return;

    const hanziEl = document.getElementById('dictSpeakTargetHanzi');
    const pinyinEl = document.getElementById('dictSpeakTargetPinyin');
    const meaningEl = document.getElementById('dictSpeakTargetMeaning');

    if (hanziEl) hanziEl.textContent = exercise.hanzi;
    if (pinyinEl) pinyinEl.textContent = exercise.pinyin;
    if (meaningEl) meaningEl.textContent = exercise.meaning;
  }

  function toggleSpeakingRecording() {
    if (isSpeakingRecording) {
      stopSpeakingPracticeAndEvaluate();
    } else {
      startSpeakingPractice();
    }
  }

  function resetSpeakingUI(customStatusHtml = null, customSubHint = null) {
    const micBtn = document.getElementById('dictMicBtn');
    const statusText = document.getElementById('dictMicStatusText');
    const subHint = document.getElementById('dictMicSubHint');

    if (micBtn) {
      micBtn.className = 'w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 hover:from-rose-700 hover:to-pink-600 text-white flex items-center justify-center shadow-xl shadow-rose-300/60 hover:scale-105 active:scale-95 transition-all cursor-pointer';
    }
    if (statusText) {
      statusText.innerHTML = customStatusHtml || '<span>Nhấp nút Micro màu đỏ và đọc to câu tiếng Trung trên</span>';
    }
    if (subHint) {
      subHint.textContent = customSubHint || '(Hệ thống tự động nhận diện giọng nói & chấm điểm độ chuẩn xác)';
    }
    refreshIcons();
  }

  function cancelSpeakingPractice(customStatusHtml = null) {
    isSpeakingRecording = false;
    AudioService.stopSpeechRecognition();
    AudioService.stopAudioRecording();
    resetSpeakingUI(customStatusHtml);
  }

  function startSpeakingPractice() {
    if (dictationQueue.length === 0) return;

    // Nếu mở từ file://, dừng ngay trước khi bật mic và hướng dẫn mở Localhost
    if (window.location.protocol === 'file:') {
      showMicPermissionModal(true);
      return;
    }

    const micBtn = document.getElementById('dictMicBtn');
    const statusText = document.getElementById('dictMicStatusText');
    const subHint = document.getElementById('dictMicSubHint');
    const transcriptBox = document.getElementById('dictLiveTranscriptBox');
    const transcriptText = document.getElementById('dictLiveTranscriptText');

    isSpeakingRecording = true;
    currentSpokenTranscript = '';

    if (micBtn) {
      micBtn.className = 'w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-2xl shadow-rose-500/80 animate-pulse ring-8 ring-rose-200 cursor-pointer';
    }
    if (statusText) {
      statusText.innerHTML = '<span class="text-rose-600 font-extrabold flex items-center gap-1.5"><i data-lucide="radio" class="w-4 h-4 animate-pulse"></i> Đang lắng nghe... Hãy đọc to câu tiếng Trung!</span>';
    }
    if (subHint) {
      subHint.textContent = 'Bấm lại nút Micro khi bạn đã nói xong để chấm điểm';
    }
    if (transcriptBox) {
      transcriptBox.classList.remove('hidden');
    }
    if (transcriptText) {
      transcriptText.textContent = 'Đang thu âm giọng nói...';
    }

    // Bắt đầu ghi âm qua MediaRecorder (để học sinh nghe lại giọng)
    AudioService.startAudioRecording({
      onError: (err) => {
        console.warn('startAudioRecording error:', err);
        if (err && err.isNotAllowed) {
          cancelSpeakingPractice('<span class="text-rose-600 font-bold flex items-center justify-center gap-1.5"><i data-lucide="alert-triangle" class="w-4 h-4"></i> Chưa cấp quyền Micro! Bấm vào nút bên dưới để cấp quyền.</span>');
          showMicPermissionModal();
        }
      }
    });

    // Bắt đầu nhận diện giọng nói tiếng Trung
    AudioService.startSpeechRecognition({
      lang: 'zh-CN',
      onStart: () => {},
      onResult: (res) => {
        currentSpokenTranscript = res.transcript;
        if (transcriptText) {
          transcriptText.textContent = currentSpokenTranscript || 'Đang thu âm...';
        }
      },
      onError: (err) => {
        console.warn('SpeechRecognition error:', err);
        const isNotAllowed = (err === 'not-allowed') || (err && (err.isNotAllowed || err.error === 'not-allowed'));
        if (isNotAllowed) {
          cancelSpeakingPractice('<span class="text-rose-600 font-bold flex items-center justify-center gap-1.5"><i data-lucide="alert-triangle" class="w-4 h-4"></i> Chưa cấp quyền Micro! Bấm vào nút bên dưới để cấp quyền.</span>');
          showMicPermissionModal();
        } else {
          cancelSpeakingPractice('<span class="text-amber-700 font-bold">Chưa nhận diện rõ giọng nói. Bạn hãy kiểm tra lại Micro và thử nói lại nhé!</span>');
        }
      },
      onEnd: () => {
        if (isSpeakingRecording) {
          stopSpeakingPracticeAndEvaluate();
        }
      }
    });

    refreshIcons();
  }

  function stopSpeakingPracticeAndEvaluate() {
    isSpeakingRecording = false;
    AudioService.stopSpeechRecognition();
    AudioService.stopAudioRecording();

    resetSpeakingUI(
      '<span class="text-slate-800 font-bold">Đã thu âm xong! Đang chấm điểm phát âm...</span>',
      'Nhấp nút Micro màu đỏ để nói lại lần nữa'
    );

    // Đợi 250ms để đảm bảo blob ghi âm sẵn sàng
    setTimeout(() => {
      evaluateSpokenResult();
    }, 250);
  }

  function evaluateSpokenResult() {
    if (dictationQueue.length === 0) return;
    const exercise = dictationQueue[dictationIndex];

    const evalResult = DictationEngine.evaluateSpeechAnswer(currentSpokenTranscript, exercise.hanzi);

    const myVoiceBtn = document.getElementById('dictPlayMyVoiceBtn');
    const resultMyVoiceBtn = document.getElementById('dictResultMyVoiceBtn');
    if (myVoiceBtn) myVoiceBtn.classList.remove('hidden');
    if (resultMyVoiceBtn) resultMyVoiceBtn.classList.remove('hidden');

    renderDictationResultCard(evalResult, exercise, true);

    DictationEngine.saveDictationResult({
      exerciseId: exercise.id,
      level: exercise.level,
      topic: exercise.topic,
      hanzi: exercise.hanzi,
      userAnswer: currentSpokenTranscript || '(Nói lại câu)',
      accuracy: evalResult.accuracy,
      mode: 'speaking',
      speed: dictationSpeed
    });

    refreshIcons();
  }

  function playRecordedStudentVoice() {
    const success = AudioService.playRecordedVoice();
    if (!success) {
      showToast('Chưa có bản ghi âm giọng nói của bạn hoặc micro chưa được cấp quyền.', 'warning');
    }
  }

  /**
   * Gắn bộ chuyển đổi thanh điệu trực tiếp (ví dụ: lao3 -> lǎo) và phím Enter dùng chung
   */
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
        if (isDictationChecked) nextDictationExercise();
        else checkDictationAnswer();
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
        if (isCurrentAnswerChecked) goToNextQuestion();
        else checkCurrentAnswer();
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
        if (currentView === 'dictation') {
          e.preventDefault();
          playCurrentDictationAudio();
          return;
        } else if (currentView === 'quiz') {
          e.preventDefault();
          speakQuizTargetWord();
          return;
        } else if (currentView === 'flashcard') {
          e.preventDefault();
          speakCurrentFlashcard();
          return;
        }
      }

      if (isTypingInInput) return;

      // Khi đang học Flashcard
      if (currentView === 'flashcard') {
        if (e.code === 'Space') {
          e.preventDefault();
          flipFlashcard();
        } else if (e.key === 'ArrowRight') {
          nextFlashcard();
        } else if (e.key === 'ArrowLeft') {
          prevFlashcard();
        } else if (e.key === '1') {
          handleFlashcardAnswer(false);
        } else if (e.key === '2') {
          handleFlashcardAnswer(true);
        }
      }
    });
  }

  // ==========================================
  // KHU VỰC GIÁO VIÊN (TEACHER MANAGEMENT)
  // ==========================================

  function renderTeacherArea() {
    renderVocabSetSelects();
    renderTeacherVocabTable();
    loadTeacherSettings();
    renderTeacherStudents();
  }

  function switchTeacherTab(tabName) {
    const tabs = ['vocab', 'settings', 'students', 'backup'];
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

    refreshIcons();
  }

  function handleTeacherSetChange(setId) {
    teacherTablePage = 1;
    handleSelectVocabSet(setId);
    renderTeacherVocabTable();
  }

  function renderTeacherVocabTable() {
    const tbody = document.getElementById('teacherWordsTableBody');
    const countEl = document.getElementById('teacherWordCount');
    if (!tbody || !activeVocabSet) return;

    const words = activeVocabSet.words || [];
    if (countEl) countEl.textContent = `${words.length.toLocaleString('vi-VN')} từ vựng`;

    const searchEl = document.getElementById('teacherWordsSearchInput');
    const q = (searchEl ? searchEl.value : '').trim().toLowerCase();

    if (searchEl && !searchEl._bound) {
      searchEl._bound = true;
      searchEl.addEventListener('input', () => {
        teacherTablePage = 1;
        renderTeacherVocabTable();
      });
    }

    const filtered = q
      ? words.filter(w => w.hanzi.includes(q) || (w.pinyin || '').toLowerCase().includes(q) || (w.meaning || '').toLowerCase().includes(q))
      : words;

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center py-6 text-slate-400">Không tìm thấy từ vựng phù hợp trong bộ này.</td></tr>';
      renderPaginationBar('teacherWordsPagination', 0, 1, () => {});
      return;
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / TABLE_PAGE_SIZE));
    if (teacherTablePage > totalPages) teacherTablePage = 1;
    const start = (teacherTablePage - 1) * TABLE_PAGE_SIZE;
    const pageItems = filtered.slice(start, start + TABLE_PAGE_SIZE);

    tbody.innerHTML = pageItems.map((w, idx) => `
      <tr class="hover:bg-slate-50 transition">
        <td class="p-3.5 text-center text-slate-400 font-semibold">${start + idx + 1}</td>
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

    renderPaginationBar('teacherWordsPagination', filtered.length, teacherTablePage, (nextP) => {
      teacherTablePage = nextP;
      renderTeacherVocabTable();
    });

    refreshIcons();
  }

  function deleteWord(wordId) {
    if (confirm('Bạn có chắc muốn xóa từ vựng này khỏi bộ?')) {
      DataStore.deleteWordFromSet(activeVocabSet.id, wordId);
      renderTeacherVocabTable();
      renderDashboardStats();
    }
  }

  function deleteCurrentSet() {
    if (confirm(`Bạn có chắc chắn muốn xóa bộ từ vựng "${activeVocabSet.title}"?`)) {
      if (DataStore.deleteVocabularySet(activeVocabSet.id)) {
        activeVocabSet = DataStore.getVocabularySets()[0];
        renderVocabSetSelects();
        renderTeacherVocabTable();
        renderDashboardStats();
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
    const word = activeVocabSet.words.find(w => w.id === wordId);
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
      DataStore.updateWordInSet(activeVocabSet.id, editId, hanzi, pinyin, meaning, example);
    } else {
      DataStore.addWordToSet(activeVocabSet.id, hanzi, pinyin, meaning, example);
    }

    closeWordModal();
    renderTeacherVocabTable();
    renderDashboardStats();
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
    activeVocabSet = newSet;
    DataStore.getState().currentSetId = newSet.id;
    DataStore.saveDatabase();

    closeCreateSetModal();
    renderVocabSetSelects();
    renderTeacherVocabTable();
    renderDashboardStats();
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
      destCurrentDisplay.textContent = activeVocabSet ? activeVocabSet.title : 'Bộ từ hiện tại';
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

    refreshIcons();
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
      refreshIcons();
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
    
    refreshIcons();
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
    let targetSet = activeVocabSet;

    if (isNewSet) {
      const titleInput = document.getElementById('importNewSetTitleInput');
      const newTitle = (titleInput ? titleInput.value : '').trim() || ('Bộ từ mới ' + new Date().toLocaleDateString('vi-VN'));
      targetSet = DataStore.createVocabularySet(newTitle, 'Bộ từ vựng được tạo tự động từ file tải lên.', parsedImportWords);
      activeVocabSet = targetSet;
      DataStore.getState().currentSetId = targetSet.id;
      DataStore.saveDatabase();
      alert(`🎉 Đã tạo thành công bộ từ mới "${targetSet.title}" với ${parsedImportWords.length} từ vựng!`);
    } else {
      if (!targetSet) {
        const sets = DataStore.getVocabularySets();
        targetSet = sets[0] || DataStore.createVocabularySet('Bộ từ vựng tiếng Trung', '', []);
        activeVocabSet = targetSet;
      }
      const added = DataStore.batchAddWordsToSet(targetSet.id, parsedImportWords);
      alert(`🎉 Đã thêm thành công ${added} từ vựng vào bộ "${targetSet.title}"!`);
    }

    closeImportModal();
    renderVocabSetSelects();
    renderTeacherVocabTable();
    renderDashboardStats();
  }

  // Tải file Excel mẫu chuẩn (.xlsx)
  function downloadRealExcelTemplate() {
    const link = document.createElement('a');
    link.href = 'mau_tu_vung_tieng_trung.xlsx';
    link.download = 'mau_tu_vung_tieng_trung.xlsx';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function exportCurrentSetToXLSX() {
    if (!activeVocabSet) return;
    DataStore.exportSetToXLSX(activeVocabSet.id);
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
    DataStore.exportSetToCSV(activeVocabSet.id);
  }

  // Cài đặt giáo viên
  function loadTeacherSettings() {
    const s = DataStore.getSettings();
    document.getElementById('cfgQuestionCount').value = s.questionCount || 0;
    document.getElementById('cfgStrictTone').checked = !!s.isStrictTone;
    document.getElementById('cfgLiveToneConvert').checked = !!s.liveToneConvert;
    document.getElementById('cfgAutoSpeak').checked = !!s.autoSpeak;
    document.getElementById('cfgRandomOrder').checked = !!s.randomOrder;
    document.getElementById('cfgAllowRetry').value = s.allowRetryCount || 0;

    const pinCheck = document.getElementById('cfgRequirePin');
    if (pinCheck) pinCheck.checked = DataStore.isPinRequired();

    renderAdminPinSettingsCard();
  }

  function renderAdminPinSettingsCard() {
    const badge = document.getElementById('adminPinStatusBadge');
    const updatedTime = document.getElementById('adminPinUpdatedTime');
    if (!badge) return;

    const isDefault = DataStore.isDefaultPin();
    if (isDefault) {
      badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200';
      badge.innerHTML = '<i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-amber-600"></i><span>Đang dùng mã mặc định (1234) - Khuyến nghị đổi</span>';
    } else {
      badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200';
      badge.innerHTML = '<i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-600"></i><span>Đã thiết lập mã PIN bảo mật riêng</span>';
    }

    if (updatedTime) {
      const lastUp = DataStore.getPinLastUpdated();
      if (lastUp) {
        try {
          const d = new Date(lastUp);
          updatedTime.textContent = `Cập nhật: ${d.toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})} ngày ${d.toLocaleDateString('vi-VN')}`;
        } catch (e) {
          updatedTime.textContent = 'Đã cập nhật gần đây';
        }
      } else {
        updatedTime.textContent = isDefault ? 'Chưa thay đổi lần nào' : 'Đã lưu trên thiết bị';
      }
    }
    refreshIcons();
  }

  function saveTeacherSettings() {
    const newSettings = {
      questionCount: parseInt(document.getElementById('cfgQuestionCount').value, 10),
      isStrictTone: document.getElementById('cfgStrictTone').checked,
      liveToneConvert: document.getElementById('cfgLiveToneConvert').checked,
      autoSpeak: document.getElementById('cfgAutoSpeak').checked,
      randomOrder: document.getElementById('cfgRandomOrder').checked,
      allowRetryCount: parseInt(document.getElementById('cfgAllowRetry').value, 10)
    };
    DataStore.updateSettings(newSettings);

    const pinCheck = document.getElementById('cfgRequirePin');
    if (pinCheck) {
      DataStore.setPinRequired(pinCheck.checked);
    }

    alert('Đã lưu cấu hình bài kiểm tra thành công!');
  }

  // ==========================================
  // QUẢN LÝ MẬT KHẨU & BẢO MẬT ADMIN
  // ==========================================

  function showChangePinModal() {
    const cur = document.getElementById('inputCurrentAdminPin');
    const n = document.getElementById('inputNewAdminPin');
    const c = document.getElementById('inputConfirmAdminPin');
    const alertMsg = document.getElementById('changePinAlertMsg');
    const matchText = document.getElementById('pinMatchStatusText');
    const strengthBar = document.getElementById('pinStrengthBar');
    const strengthText = document.getElementById('pinStrengthText');

    if (cur) cur.value = '';
    if (n) n.value = '';
    if (c) c.value = '';
    if (alertMsg) {
      alertMsg.className = 'hidden';
      alertMsg.textContent = '';
    }
    if (matchText) {
      matchText.className = 'hidden';
      matchText.textContent = '';
    }
    if (strengthBar) {
      strengthBar.className = 'h-full w-0 bg-rose-500 transition-all duration-300';
      strengthBar.style.width = '0%';
    }
    if (strengthText) {
      strengthText.textContent = 'Chưa nhập';
      strengthText.className = 'text-[10px] font-bold text-slate-400';
    }

    const modal = document.getElementById('modalChangeAdminPin');
    if (modal) modal.classList.remove('hidden');
    refreshIcons();
    if (cur) setTimeout(() => cur.focus(), 100);
  }

  function closeChangePinModal() {
    const modal = document.getElementById('modalChangeAdminPin');
    if (modal) modal.classList.add('hidden');
  }

  function toggleInputVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      if (icon) icon.setAttribute('data-lucide', 'eye-off');
    } else {
      input.type = 'password';
      if (icon) icon.setAttribute('data-lucide', 'eye');
    }
    refreshIcons();
  }

  function checkNewPinStrength(val) {
    const strengthBar = document.getElementById('pinStrengthBar');
    const strengthText = document.getElementById('pinStrengthText');
    if (!strengthBar || !strengthText) return;

    const trimmed = (val || '').trim();
    if (!trimmed) {
      strengthBar.style.width = '0%';
      strengthBar.className = 'h-full w-0 bg-slate-300 transition-all duration-300';
      strengthText.textContent = 'Chưa nhập';
      strengthText.className = 'text-[10px] font-bold text-slate-400';
      return;
    }

    let score = 0;
    if (trimmed.length >= 4) score += 1;
    if (trimmed.length >= 6) score += 1;
    if (/\d/.test(trimmed) && /[a-zA-Z]/.test(trimmed)) score += 1;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(trimmed)) score += 1;

    if (trimmed.length < 4) {
      strengthBar.style.width = '25%';
      strengthBar.className = 'h-full bg-rose-500 transition-all duration-300';
      strengthText.textContent = 'Quá ngắn (< 4 ký tự)';
      strengthText.className = 'text-[10px] font-bold text-rose-600';
    } else if (score <= 1) {
      strengthBar.style.width = '40%';
      strengthBar.className = 'h-full bg-amber-500 transition-all duration-300';
      strengthText.textContent = 'Bình thường (4-5 số)';
      strengthText.className = 'text-[10px] font-bold text-amber-600';
    } else if (score === 2) {
      strengthBar.style.width = '75%';
      strengthBar.className = 'h-full bg-indigo-500 transition-all duration-300';
      strengthText.textContent = 'Khá tốt';
      strengthText.className = 'text-[10px] font-bold text-indigo-600';
    } else {
      strengthBar.style.width = '100%';
      strengthBar.className = 'h-full bg-emerald-500 transition-all duration-300';
      strengthText.textContent = 'Rất mạnh & An toàn';
      strengthText.className = 'text-[10px] font-bold text-emerald-600';
    }

    checkPinConfirmationMatch();
  }

  function checkPinConfirmationMatch() {
    const newPin = (document.getElementById('inputNewAdminPin')?.value || '').trim();
    const confirmPin = (document.getElementById('inputConfirmAdminPin')?.value || '').trim();
    const matchText = document.getElementById('pinMatchStatusText');
    if (!matchText) return;

    if (!confirmPin) {
      matchText.classList.add('hidden');
      return;
    }

    matchText.classList.remove('hidden');
    if (newPin === confirmPin) {
      matchText.className = 'text-[10px] font-bold text-emerald-600 mt-1';
      matchText.textContent = '✓ Mật khẩu xác nhận trùng khớp!';
    } else {
      matchText.className = 'text-[10px] font-bold text-rose-600 mt-1';
      matchText.textContent = '✗ Mật khẩu xác nhận chưa khớp!';
    }
  }

  function submitChangeAdminPin() {
    const cur = (document.getElementById('inputCurrentAdminPin')?.value || '').trim();
    const n = (document.getElementById('inputNewAdminPin')?.value || '').trim();
    const c = (document.getElementById('inputConfirmAdminPin')?.value || '').trim();
    const alertMsg = document.getElementById('changePinAlertMsg');

    const res = DataStore.changeTeacherPin(cur, n, c);

    if (alertMsg) {
      alertMsg.classList.remove('hidden');
      if (res.success) {
        alertMsg.className = 'px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800';
        alertMsg.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600"></i><span>${res.message}</span>`;
        refreshIcons();

        renderAdminPinSettingsCard();
        updateRoleTeacherPinDisplay();

        setTimeout(() => {
          closeChangePinModal();
        }, 1200);
      } else {
        alertMsg.className = 'px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 bg-rose-50 border border-rose-200 text-rose-800';
        alertMsg.innerHTML = `<i data-lucide="alert-circle" class="w-4 h-4 text-rose-600"></i><span>${res.message}</span>`;
        refreshIcons();
      }
    }
  }

  function confirmResetAdminPin() {
    const confirmed = confirm('Bạn có chắc chắn muốn đặt lại mật khẩu Quản trị viên về mặc định là 1234 không?');
    if (confirmed) {
      const res = DataStore.resetTeacherPinToDefault();
      alert(res.message);
      renderAdminPinSettingsCard();
      updateRoleTeacherPinDisplay();
    }
  }

  function showForgotPinModal() {
    const modal = document.getElementById('modalForgotPin');
    if (modal) modal.classList.remove('hidden');
    refreshIcons();
  }

  function closeForgotPinModal() {
    const modal = document.getElementById('modalForgotPin');
    if (modal) modal.classList.add('hidden');
  }

  function executeResetAdminPinFromModal() {
    DataStore.resetTeacherPinToDefault();
    closeForgotPinModal();
    updateRoleTeacherPinDisplay();
    alert('Đã khôi phục mã PIN Quản trị viên về 1234 thành công! Bạn có thể nhập 1234 để đăng nhập ngay bây giờ.');
    const pinInput = document.getElementById('roleTeacherPinInput');
    if (pinInput) {
      pinInput.value = '1234';
      pinInput.focus();
    }
  }

  // Quản lý học sinh trong giáo viên
  function renderTeacherStudents() {
    const container = document.getElementById('teacherStudentList');
    if (!container) return;

    const students = DataStore.getStudents();
    container.innerHTML = students.map(s => {
      const isSelected = s.id === activeStudent.id;
      return `
        <div onclick="App.selectStudentForTeacher('${s.id}')" class="p-3 rounded-xl border cursor-pointer transition flex items-center justify-between ${isSelected ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 hover:bg-slate-50'}">
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
              ${s.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <h5 class="font-bold text-slate-800 text-xs">${s.name}</h5>
              <span class="text-[11px] text-slate-400">Mã: ${s.code || 'HS'}</span>
            </div>
          </div>
          <button onclick="event.stopPropagation(); App.deleteStudent('${s.id}')" class="text-slate-400 hover:text-rose-600 p-1">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      `;
    }).join('');

    renderTeacherStudentDetail();
    refreshIcons();
  }

  function selectStudentForTeacher(studentId) {
    selectStudent(studentId);
    renderTeacherStudents();
  }

  function renderTeacherStudentDetail() {
    if (!activeStudent) return;
    const nameEl = document.getElementById('teacherStudentDetailName');
    const codeEl = document.getElementById('teacherStudentDetailCode');
    const histTable = document.getElementById('teacherStudentHistoryTable');
    const weakBox = document.getElementById('teacherStudentWeakWords');

    if (nameEl) nameEl.textContent = activeStudent.name;
    if (codeEl) codeEl.textContent = `Mã học sinh: ${activeStudent.code || 'HS'}`;

    // Lịch sử thi
    const history = activeStudent.studyHistory || [];
    if (histTable) {
      if (history.length === 0) {
        histTable.innerHTML = '<p class="text-slate-400 py-3 text-center">Học sinh này chưa có lịch sử làm bài.</p>';
      } else {
        histTable.innerHTML = history.map(item => {
          const dateStr = new Date(item.timestamp).toLocaleDateString('vi-VN');
          return `
            <div class="py-2 flex items-center justify-between">
              <div>
                <span class="font-bold text-slate-800">${item.setName || 'Bộ từ'}</span>
                <span class="text-slate-400 block text-[11px]">${dateStr} • ${item.mode}</span>
              </div>
              <span class="font-extrabold text-indigo-600">${item.score}/${item.total} câu</span>
            </div>
          `;
        }).join('');
      }
    }

    // Các từ hay sai
    if (weakBox) {
      const statsMap = activeStudent.wordStats || {};
      const weakItems = Object.keys(statsMap)
        .map(id => {
          const word = (activeVocabSet.words || []).find(w => w.id === id);
          return word ? { ...word, wrongCount: statsMap[id].wrongCount } : null;
        })
        .filter(w => w && w.wrongCount > 0)
        .sort((a, b) => b.wrongCount - a.wrongCount);

      if (weakItems.length === 0) {
        weakBox.innerHTML = '<span class="text-slate-400 text-xs">Em này chưa có từ nào bị sai nhiều.</span>';
      } else {
        weakBox.innerHTML = weakItems.map(w => `
          <span class="px-2.5 py-1 bg-rose-50 text-rose-700 font-semibold rounded-lg border border-rose-200">
            ${w.hanzi} (${w.pinyin}) • Sai ${w.wrongCount} lần
          </span>
        `).join('');
      }
    }
  }

  function deleteStudent(studentId) {
    if (confirm('Bạn có chắc muốn xóa học sinh này và toàn bộ lịch sử thi?')) {
      if (DataStore.deleteStudent(studentId)) {
        activeStudent = DataStore.getCurrentStudent();
        renderStudentSelector();
        renderTeacherStudents();
      }
    }
  }

  // Modal: Thêm học sinh
  function showCreateStudentModal() {
    document.getElementById('modalStudentName').value = '';
    document.getElementById('modalStudentCode').value = '';
    document.getElementById('modalCreateStudent').classList.remove('hidden');
    document.getElementById('modalStudentName').focus();
  }

  function closeCreateStudentModal() {
    document.getElementById('modalCreateStudent').classList.add('hidden');
  }

  function confirmCreateStudent() {
    const name = document.getElementById('modalStudentName').value.trim();
    const code = document.getElementById('modalStudentCode').value.trim();
    if (!name) {
      alert('Vui lòng nhập tên học sinh!');
      return;
    }

    const newStu = DataStore.createStudent(name, code);
    activeStudent = newStu;
    DataStore.setCurrentStudent(newStu.id);

    closeCreateStudentModal();
    renderStudentSelector();
    renderTeacherStudents();
    renderDashboardStats();
  }

  // Sao lưu & Phục hồi
  function exportBackup() {
    DataStore.exportDatabaseJSON();
  }

  function handleRestoreFile(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      if (DataStore.restoreDatabaseJSON(e.target.result)) {
        alert('Khôi phục dữ liệu thành công!');
        window.location.reload();
      }
    };
    reader.readAsText(file, 'UTF-8');
  }

  function resetToDefaultSample() {
    if (confirm('Khôi phục lại dữ liệu mẫu gốc 36 từ HSK 1 - HSK 2? Toàn bộ dữ liệu hiện tại sẽ được thay bằng dữ liệu ban đầu.')) {
      localStorage.removeItem('CHINESE_VOCAB_MASTER_DB_V2');
      DataStore.loadDatabase();
      alert('Đã khôi phục dữ liệu mẫu gốc!');
      window.location.reload();
    }
  }

  // ==========================================
  // CHIA SẺ BÀI HỌC QUA LINK & MÃ QR
  // ==========================================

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
        activeVocabSet = imported;
        DataStore.getState().currentSetId = imported.id;
        DataStore.saveDatabase();
        setTimeout(() => {
          alert(`🎉 Chào mừng bạn! Bạn vừa nhận được bộ từ vựng: "${imported.title}" từ Thầy/Cô. Hãy cùng bắt đầu học ngay nhé!`);
        }, 400);
      }
    }
  }

  function showShareCurrentSetModal() {
    if (!activeVocabSet) return;

    const code = DataStore.exportSetToShareableCode(activeVocabSet.id);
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
      subTitle.textContent = `Bộ từ: "${activeVocabSet.title}" (${activeVocabSet.words.length} từ vựng)`;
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
    refreshIcons();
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
          refreshIcons();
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

  function showTeacherPinModal() {
    const input = document.getElementById('inputTeacherPin');
    const err = document.getElementById('pinErrorMsg');
    if (input) input.value = '';
    if (err) err.classList.add('hidden');
    document.getElementById('modalTeacherPin').classList.remove('hidden');
    if (input) input.focus();
  }

  function closeTeacherPinModal() {
    document.getElementById('modalTeacherPin').classList.add('hidden');
  }

  function confirmTeacherPin() {
    const input = document.getElementById('inputTeacherPin');
    const err = document.getElementById('pinErrorMsg');
    const entered = (input ? input.value : '').trim();
    const correctPin = DataStore.getTeacherPin();

    if (entered === correctPin) {
      isTeacherAuthenticated = true;
      closeTeacherPinModal();
      navigateTo('teacher');
    } else {
      if (err) err.classList.remove('hidden');
      if (input) {
        input.value = '';
        input.focus();
      }
    }
  }

  // ==========================================
  // BÁO CÁO KẾT QUẢ GỬI THẦY / CÔ (ZALO)
  // ==========================================

  function shareQuizResultToTeacher() {
    if (!activeStudent || !activeVocabSet) return;

    const totalAttempted = quizResults.correct + quizResults.wrong;
    const accuracy = totalAttempted > 0 ? Math.round((quizResults.correct / totalAttempted) * 100) : 0;
    const modeLabel = {
      pinyin: 'Kiểm tra Pinyin ⭐',
      hanzi: 'Kiểm tra Chữ Hán',
      mixed: 'Kiểm tra Tổng hợp'
    }[quizMode] || 'Kiểm tra';

    const minutes = Math.floor(quizResults.durationSec / 60);
    const seconds = quizResults.durationSec % 60;
    const timeStr = `${minutes > 0 ? minutes + ' phút ' : ''}${seconds} giây`;

    let weakWordsStr = 'Không có (Làm đúng 100%!)';
    if (quizResults.wrongWords.length > 0) {
      weakWordsStr = quizResults.wrongWords.map(w => `${w.hanzi} (${w.pinyin})`).join(', ');
    }

    const message = `🎓 BÁO CÁO KẾT QUẢ HỌC TIẾNG TRUNG
👤 Học sinh: ${activeStudent.name} (${activeStudent.code || 'HS'})
📚 Bài học: ${activeVocabSet.title}
🎯 Chế độ: ${modeLabel}
🏆 Điểm số: ${quizResults.correct}/${totalAttempted} câu đúng
📈 Tỷ lệ chính xác: ${accuracy}%
⏱️ Thời gian: ${timeStr}
⚠️ Các từ cần chú ý ôn lại: ${weakWordsStr}
-------------------------
(Phần mềm Chinese Vocabulary Master)`;

    const textarea = document.getElementById('shareResultTextArea');
    if (textarea) textarea.value = message;

    document.getElementById('modalShareResult').classList.remove('hidden');
  }

  function closeShareResultModal() {
    document.getElementById('modalShareResult').classList.add('hidden');
  }

  function copyResultToClipboard() {
    const textarea = document.getElementById('shareResultTextArea');
    if (!textarea) return;

    textarea.select();
    textarea.setSelectionRange(0, 99999);
    const textToShare = textarea.value;

    if (navigator.share) {
      navigator.share({
        title: 'Báo cáo kết quả kiểm tra tiếng Trung',
        text: textToShare
      }).catch(() => {
        doCopyText(textToShare);
      });
    } else {
      doCopyText(textToShare);
    }
  }

  function doCopyText(text) {
    navigator.clipboard.writeText(text).then(() => {
      const toast = document.getElementById('copiedToast');
      if (toast) {
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 2500);
      }
      alert('Đã sao chép tin nhắn kết quả! Bạn hãy mở Zalo và Dán (Paste) để gửi cho Thầy/Cô nhé.');
    }).catch(() => {
      document.execCommand('copy');
      alert('Đã sao chép tin nhắn kết quả vào bộ nhớ tạm!');
    });
  }

  // Khởi động khi tài liệu sẵn sàng
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // ==========================================
  // HƯỚNG DẪN & CẤP QUYỀN MICRO (MICROPHONE PERMISSION)
  // ==========================================

  function showMicPermissionModal(forceProtocolAlert = false) {
    const modal = document.getElementById('modalMicPermission');
    if (!modal) return;
    const alertEl = document.getElementById('micProtocolAlert');
    const isFileProtocol = (window.location.protocol === 'file:') || forceProtocolAlert;
    if (alertEl) {
      if (isFileProtocol) {
        alertEl.classList.remove('hidden');
      } else {
        alertEl.classList.add('hidden');
      }
    }
    const feedbackEl = document.getElementById('micStatusFeedback');
    if (feedbackEl) {
      feedbackEl.classList.add('hidden');
      feedbackEl.textContent = '';
    }
    modal.classList.remove('hidden');
    refreshIcons();
  }

  function closeMicPermissionModal() {
    const modal = document.getElementById('modalMicPermission');
    if (modal) modal.classList.add('hidden');
  }

  function openLocalhostServer() {
    window.location.href = 'http://localhost:8080';
  }

  function requestMicPermissionDirectly() {
    const btn = document.getElementById('btnRequestMicDirectly');
    const feedbackEl = document.getElementById('micStatusFeedback');
    if (btn) btn.disabled = true;

    if (feedbackEl) {
      feedbackEl.classList.remove('hidden');
      feedbackEl.className = 'p-3 rounded-2xl text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-2';
      feedbackEl.innerHTML = '<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i> Đang kết nối yêu cầu quyền Micro từ trình duyệt...';
      refreshIcons();
    }

    AudioService.requestMicrophoneAccess()
      .then(() => {
        if (feedbackEl) {
          feedbackEl.className = 'p-3 rounded-2xl text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-2';
          feedbackEl.innerHTML = '<i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600"></i> Cấp quyền Micro thành công! Micro đã sẵn sàng.';
          refreshIcons();
        }
        showToast('✅ Đã cấp quyền Micro thành công! Bạn có thể luyện nói ngay.');
        setTimeout(() => {
          closeMicPermissionModal();
          if (btn) btn.disabled = false;
        }, 1200);
      })
      .catch((err) => {
        if (btn) btn.disabled = false;
        if (feedbackEl) {
          feedbackEl.className = 'p-3 rounded-2xl text-xs font-semibold bg-rose-50 text-rose-800 border border-rose-200 flex items-start gap-2';
          const isFile = (window.location.protocol === 'file:');
          const msg = isFile 
            ? 'Không thể bật Micro trực tiếp trên file://. Vui lòng bấm "Mở qua Localhost" hoặc chạy KHOI_DONG.bat!'
            : 'Trình duyệt đang chặn Micro. Bạn hãy bấm vào biểu tượng Ổ khóa 🔒 ở góc trái thanh địa chỉ để chuyển sang "Cho phép" (Allow)!';
          feedbackEl.innerHTML = `<i data-lucide="alert-circle" class="w-4 h-4 text-rose-600 shrink-0 mt-0.5"></i> <div>${msg}</div>`;
          refreshIcons();
        }
      });
  }

  return {
    init,
    navigateTo,
    handleLogoClick,
    // Phân quyền & Vai trò (Role Management)
    showRoleSelectionScreen,
    handleRoleStudentSelectChange,
    loginAsStudent,
    loginAsTeacher,
    toggleTeacherPinVisibility,
    logout,
    enterTeacherPreview,
    exitTeacherPreview,
    // Học sinh
    toggleStudentDropdown,
    selectStudent,
    handleSelectVocabSet,
    showCreateStudentModal,
    closeCreateStudentModal,
    confirmCreateStudent,
    // Flashcard
    startFlashcard,
    flipFlashcard,
    speakCurrentFlashcard,
    toggleFlashcardPinyin,
    toggleFlashcardMeaning,
    handleFlashcardAnswer,
    nextFlashcard,
    prevFlashcard,
    // Quiz
    startQuiz,
    checkCurrentAnswer,
    retryCurrentQuestion,
    goToNextQuestion,
    speakQuizTargetWord,
    confirmExitQuiz,
    restartQuiz,
    practiceWeakWordsFromQuiz,
    // Pinyin Keyboard
    insertPinyinChar,
    toggleVirtualKeyboard,
    // Giáo viên
    switchTeacherTab,
    handleTeacherSetChange,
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
    handleFileDrop,
    pasteFromClipboard,
    handleImportFromGoogleDrive,
    handleImportFileSelect,
    handleImportSheetChange,
    handleImportDestChange,
    previewPastedData,
    confirmImportData,
    downloadExcelTemplate,
    downloadRealExcelTemplate,
    exportCurrentSet,
    exportCurrentSetToXLSX,
    handleColumnMappingChange,
    saveTeacherSettings,
    selectStudentForTeacher,
    deleteStudent,
    exportBackup,
    handleRestoreFile,
    resetToDefaultSample,
    // Chia sẻ & Bảo mật Mật khẩu Admin
    showShareCurrentSetModal,
    closeShareModal,
    copyShareLink,
    showTeacherPinModal,
    closeTeacherPinModal,
    confirmTeacherPin,
    showChangePinModal,
    closeChangePinModal,
    toggleInputVisibility,
    checkNewPinStrength,
    checkPinConfirmationMatch,
    submitChangeAdminPin,
    confirmResetAdminPin,
    showForgotPinModal,
    closeForgotPinModal,
    executeResetAdminPinFromModal,
    updateRoleTeacherPinDisplay,
    shareQuizResultToTeacher,
    closeShareResultModal,
    copyResultToClipboard,
    // Chế độ Nghe Chép Lại (Dictation)
    initDictationView,
    handleDictationFilterChange,
    setDictationMode,
    setDictationSpeed,
    renderCurrentDictation,
    playCurrentDictationAudio,
    checkDictationAnswer,
    skipCurrentDictation,
    nextDictationExercise,
    insertDictationPinyinChar,
    // Luyện nói lại câu mẫu (Speaking Practice)
    toggleSpeakingRecording,
    playRecordedStudentVoice,
    showMicPermissionModal,
    closeMicPermissionModal,
    openLocalhostServer,
    requestMicPermissionDirectly
  };
})();
