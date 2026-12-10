/**
 * CHINESE VOCABULARY MASTER - APPLICATION ENTRYPOINT (APP.JS)
 * Điều phối khởi tạo và tổng hợp API công khai từ các module tính năng
 */

const App = (function (root) {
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

  async function init() {
    // Nạp dữ liệu học sinh và bộ từ (ưu tiên đồng bộ từ Python Backend nếu có)
    DataStore.loadDatabase();
    if (typeof DataStore.syncFromServer === 'function') {
      await DataStore.syncFromServer();
    }
    AppState.activeStudent = DataStore.getCurrentStudent();

    const sets = DataStore.getVocabularySets();
    const currentSetId = DataStore.getState().currentSetId;
    AppState.activeVocabSet = DataStore.getVocabularySetById(currentSetId) || sets[0];

    // Kiểm tra xem có bộ từ vựng được chia sẻ qua URL link không
    R.checkUrlForSharedSet();

    // Cài đặt icon Lucide nếu có
    R.refreshIcons();

    // Render các thành phần
    R.renderStudentSelector();
    R.renderVocabSetSelects();
    R.renderDashboardStats();
    R.renderStudentHistory();
    R.renderVirtualKeyboard();

    // Thiết lập phím tắt
    R.setupKeyboardListeners();

    // Gắn sự kiện Live Tone Converter cho ô nhập Quiz
    R.setupLiveToneConverter();

    // Phân quyền khởi động
    const currentRole = DataStore.getCurrentRole();
    if (currentRole === 'none') {
      R.showRoleSelectionScreen();
    } else if (currentRole === 'admin') {
      AppState.isTeacherAuthenticated = true;
      R.applyRoleUI('admin');
      R.navigateTo('dashboard');
    } else {
      R.applyRoleUI('student');
      R.navigateTo('dashboard');
    }

    if (typeof R.checkUrlForExamToken === 'function') {
      R.checkUrlForExamToken();
    }
  }


  if (typeof document !== "undefined") {
    document.addEventListener('DOMContentLoaded', init);
  }

  return new Proxy({ init }, {
    get(target, prop) {
      if (prop in target) return target[prop];
      return R[prop];
    }
  });
})(typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this));
