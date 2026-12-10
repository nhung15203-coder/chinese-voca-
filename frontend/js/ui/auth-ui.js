/**
 * Unified Auth UI, App Shell Sidebar & Navigation Controller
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

  const VIEW_TITLES = {
    dashboard: 'Tổng quan học tập',
    flashcard: 'Học Flashcard 3D',
    quiz: 'Kiểm tra Pinyin & Chữ Hán',
    dictation: 'Nghe chép & Luyện nói',
    'ai-chat': 'Giao tiếp với AI (AI 会话)',
    grammar: 'Thẻ học Ngữ pháp HSK 1–6',
    exam: 'Phòng Thi & Kiểm tra Tự động',
    'review-notebook': 'Sổ tay từ cần ôn tập',
    review: 'Sổ tay từ cần ôn tập',
    'learned-content': 'Kho nội dung đã học',
    result: 'Kết quả kiểm tra',
    teacher: 'Khu vực Quản trị & Giáo viên'
  };

  function showRoleSelectionScreen() {
    AppState.currentView = 'roleSelect';
    const appShell = document.getElementById('appShell');
    if (appShell) appShell.classList.add('hidden');

    const roleView = document.getElementById('viewRoleSelect');
    if (roleView) {
      roleView.classList.remove('hidden', 'login-scene-leaving');
    }

    const errBox = document.getElementById('loginErrorBox');
    if (errBox) errBox.classList.add('hidden');

    const pwdInput = document.getElementById('loginPassword');
    if (pwdInput) pwdInput.value = '';

    if (R.initLoginEffects) {
      R.initLoginEffects();
    }
    R.refreshIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function loginWithCredentials() {
    const userInput = document.getElementById('loginUsername');
    const pwdInput = document.getElementById('loginPassword');
    const errBox = document.getElementById('loginErrorBox');
    const errText = document.getElementById('loginErrorText');
    const btn = document.getElementById('btnLoginSubmit');

    const username = userInput ? userInput.value.trim() : '';
    const password = pwdInput ? pwdInput.value : '';

    if (btn) btn.disabled = true;
    try {
      const res = await DataStore.loginWithCredentials(username, password);
      if (!res.ok) {
        if (errBox) errBox.classList.remove('hidden');
        if (errText) errText.textContent = res.error || 'Đăng nhập thất bại.';
        if (pwdInput) {
          pwdInput.focus();
          pwdInput.select();
        }
        return;
      }

      if (errBox) errBox.classList.add('hidden');
      if (pwdInput) pwdInput.value = '';

      const acc = res.account;
      DataStore.setCurrentAccount(acc);

      // Hiệu ứng chuyển cảnh 3D mượt trước khi vào giao diện chính
      const loginScene = document.getElementById('viewRoleSelect');
      if (loginScene) {
        loginScene.classList.add('login-scene-leaving');
        await new Promise(resolve => setTimeout(resolve, 350));
      }

      if (acc.role === 'admin') {
        AppState.isTeacherAuthenticated = true;
        DataStore.setCurrentRole('admin');
        applyRoleUI('admin');
        navigateTo('dashboard');
      } else {
        AppState.isTeacherAuthenticated = false;
        if (acc.studentId) {
          DataStore.setCurrentStudent(acc.studentId);
        }
        AppState.activeStudent = DataStore.getCurrentStudent();
        DataStore.setCurrentRole('student');
        applyRoleUI('student');
        navigateTo('dashboard');
      }
    } catch (err) {
      console.error('Lỗi đăng nhập:', err);
      if (errBox) errBox.classList.remove('hidden');
      if (errText) errText.textContent = 'Không thể kết nối xác thực. Vui lòng thử lại.';
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function toggleLoginPasswordVisibility() {
    const input = document.getElementById('loginPassword');
    const icon = document.getElementById('loginPasswordEyeIcon');
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      if (icon) icon.setAttribute('data-lucide', 'eye-off');
    } else {
      input.type = 'password';
      if (icon) icon.setAttribute('data-lucide', 'eye');
    }
    R.refreshIcons();
  }

  let isSidebarExpanded = false;
  let isSidebarTooltipBound = false;

  function setSidebarExpanded(expanded) {
    isSidebarExpanded = Boolean(expanded);
    const sidebar = document.getElementById('appSidebar');
    const tooltip = document.getElementById('sidebarFloatingTooltip');
    if (!sidebar) return;

    if (isSidebarExpanded) {
      sidebar.classList.remove('sidebar-collapsed');
      sidebar.classList.add('sidebar-expanded');
      if (tooltip) tooltip.classList.add('hidden');
    } else {
      sidebar.classList.remove('sidebar-expanded');
      sidebar.classList.add('sidebar-collapsed');
    }
  }

  function toggleSidebarMode() {
    setSidebarExpanded(!isSidebarExpanded);
  }

  function initSidebarTooltips() {
    if (isSidebarTooltipBound) return;
    const sidebar = document.getElementById('appSidebar');
    const tooltip = document.getElementById('sidebarFloatingTooltip');
    if (!sidebar || !tooltip) return;
    isSidebarTooltipBound = true;

    sidebar.addEventListener('mouseover', (e) => {
      if (isSidebarExpanded || window.innerWidth < 1024) {
        tooltip.classList.add('hidden');
        return;
      }
      const target = e.target.closest('[data-tooltip]');
      if (!target) {
        tooltip.classList.add('hidden');
        return;
      }
      const text = target.getAttribute('data-tooltip');
      if (!text) return;
      const rect = target.getBoundingClientRect();
      tooltip.textContent = text;
      tooltip.style.left = `${rect.right + 12}px`;
      tooltip.style.top = `${rect.top + rect.height / 2}px`;
      tooltip.classList.remove('hidden');
    });

    sidebar.addEventListener('mouseleave', () => {
      tooltip.classList.add('hidden');
    });
  }

  function toggleMobileSidebar(forceOpen) {
    const sidebar = document.getElementById('appSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (!sidebar) return;

    const shouldOpen = typeof forceOpen === 'boolean'
      ? forceOpen
      : sidebar.classList.contains('-translate-x-full');

    if (shouldOpen) {
      sidebar.classList.remove('-translate-x-full');
      if (backdrop) backdrop.classList.remove('hidden');
    } else {
      sidebar.classList.add('-translate-x-full');
      if (backdrop) backdrop.classList.add('hidden');
    }
  }

  function logout() {
    AppState.isTeacherAuthenticated = false;
    AppState.isTeacherPreviewMode = false;
    const banner = document.getElementById('teacherPreviewBanner');
    if (banner) banner.classList.add('hidden');
    toggleMobileSidebar(false);
    DataStore.logout();
    showRoleSelectionScreen();
  }

  function applyRoleUI(role) {
    const roleView = document.getElementById('viewRoleSelect');
    if (roleView) roleView.classList.add('hidden');

    const appShell = document.getElementById('appShell');
    if (appShell) appShell.classList.remove('hidden');

    const sidebar = document.getElementById('appSidebar');
    if (sidebar) {
      sidebar.classList.remove('hidden');
      sidebar.classList.add('flex');
    }

    const topbar = document.getElementById('appTopbar');
    if (topbar) topbar.classList.remove('hidden');

    const adminNav = document.getElementById('sidebarAdminNav');
    const previewBtn = document.getElementById('btnTeacherPreview');
    const crownEl = document.getElementById('sidebarAdminCrown');
    if (role === 'admin') {
      if (adminNav) adminNav.classList.remove('hidden');
      if (previewBtn) previewBtn.classList.remove('hidden');
      if (crownEl) {
        crownEl.classList.remove('hidden');
        crownEl.classList.add('flex');
      }
    } else {
      if (adminNav) adminNav.classList.add('hidden');
      if (previewBtn) previewBtn.classList.add('hidden');
      if (crownEl) {
        crownEl.classList.add('hidden');
        crownEl.classList.remove('flex');
      }
    }

    setSidebarExpanded(false);
    initSidebarTooltips();
    const avatarWrap = document.getElementById('sidebarAvatarWrapper');
    if (avatarWrap) {
      avatarWrap.setAttribute('data-tooltip', `${displayName} (${username})`);
    }

    const acc = typeof DataStore.getCurrentAccount === 'function' ? DataStore.getCurrentAccount() : null;
    const displayName = (acc && acc.displayName) || (role === 'admin' ? 'Quản trị viên' : (AppState.activeStudent && AppState.activeStudent.name) || 'Học sinh');
    const username = (acc && acc.username) ? `@${acc.username}` : (role === 'admin' ? '@admin' : '@student');

    const nameEl = document.getElementById('sidebarUserName');
    const roleEl = document.getElementById('sidebarUserRole');
    const avatarEl = document.getElementById('sidebarUserAvatar');
    if (nameEl) nameEl.textContent = displayName;
    if (roleEl) roleEl.textContent = `${username} • ${role === 'admin' ? 'Admin' : 'Học sinh'}`;
    if (avatarEl) avatarEl.textContent = displayName.trim().slice(0, 2).toUpperCase();

    R.renderStudentSelector();
    R.renderVocabSetSelects();
    R.renderDashboardStats();
    R.renderStudentHistory();
    if (typeof DataStore.checkServerHealth === 'function') {
      DataStore.checkServerHealth();
    }
    R.refreshIcons();
  }

  function enterTeacherPreview() {
    AppState.isTeacherPreviewMode = true;
    const banner = document.getElementById('teacherPreviewBanner');
    if (banner) banner.classList.remove('hidden');
    navigateTo('dashboard');
  }

  function exitTeacherPreview() {
    AppState.isTeacherPreviewMode = false;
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

  function navigateTo(viewName) {
    const currentRole = DataStore.getCurrentRole();
    if (currentRole === 'none') {
      showRoleSelectionScreen();
      return;
    }

    if (viewName === 'teacher' && currentRole !== 'admin') {
      alert('Khu vực này chỉ dành cho Giáo viên quản trị.');
      navigateTo('dashboard');
      return;
    }

    AudioService.stopSpeaking();
    if (typeof isSpeakingRecording !== 'undefined' && isSpeakingRecording) {
      R.cancelSpeakingPractice();
    }

    const normalizedView = viewName === 'review' ? 'review-notebook' : viewName;
    AppState.currentView = normalizedView;

    const views = [
      'viewRoleSelect',
      'viewDashboard',
      'viewFlashcard',
      'viewQuiz',
      'viewDictation',
      'viewAiChat',
      'viewGrammar',
      'viewExam',
      'viewResult',
      'viewReviewNotebook',
      'viewLearnedContent',
      'viewTeacher'
    ];
    views.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });

    const titleEl = document.getElementById('topbarViewTitle');
    if (titleEl) {
      titleEl.textContent = VIEW_TITLES[normalizedView] || 'Chinese Vocab Master';
    }

    document.querySelectorAll('#appSidebar .nav-btn').forEach(btn => {
      btn.classList.remove('nav-active');
      const navTarget = btn.getAttribute('data-nav');
      if (navTarget === normalizedView || (normalizedView === 'review-notebook' && navTarget === 'review')) {
        btn.classList.add('nav-active');
      }
    });

    if (normalizedView === 'dashboard') {
      document.getElementById('viewDashboard').classList.remove('hidden');
      R.renderDashboardStats();
      R.renderStudentHistory();
    } else if (normalizedView === 'dictation') {
      const dictEl = document.getElementById('viewDictation');
      if (dictEl) dictEl.classList.remove('hidden');
      R.initDictationView();
    } else if (normalizedView === 'ai-chat') {
      const aiEl = document.getElementById('viewAiChat');
      if (aiEl) aiEl.classList.remove('hidden');
      R.initAiChatView();
    } else if (normalizedView === 'grammar') {
      const grammarEl = document.getElementById('viewGrammar');
      if (grammarEl) grammarEl.classList.remove('hidden');
      R.initGrammarView();
    } else if (normalizedView === 'exam') {
      const examEl = document.getElementById('viewExam');
      if (examEl) examEl.classList.remove('hidden');
      R.initExamView();
    } else if (normalizedView === 'flashcard') {
      document.getElementById('viewFlashcard').classList.remove('hidden');
    } else if (normalizedView === 'quiz') {
      document.getElementById('viewQuiz').classList.remove('hidden');
    } else if (normalizedView === 'result') {
      document.getElementById('viewResult').classList.remove('hidden');
    } else if (normalizedView === 'review-notebook') {
      document.getElementById('viewReviewNotebook').classList.remove('hidden');
      R.renderReviewNotebook();
    } else if (normalizedView === 'learned-content') {
      document.getElementById('viewLearnedContent').classList.remove('hidden');
      R.renderLearnedContent();
    } else if (normalizedView === 'teacher') {
      document.getElementById('viewTeacher').classList.remove('hidden');
      R.renderTeacherArea();
    }

    R.refreshIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  Object.assign(R, {
    showRoleSelectionScreen,
    loginWithCredentials,
    toggleLoginPasswordVisibility,
    setSidebarExpanded,
    toggleSidebarMode,
    toggleMobileSidebar,
    logout,
    applyRoleUI,
    enterTeacherPreview,
    exitTeacherPreview,
    handleLogoClick,
    navigateTo
  });
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
