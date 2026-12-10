/**
 * Auto-mounted HTML template for #mountSidebar (Logo-Toggle Icon-Rail + Floating Tooltip)
 */
(function () {
  'use strict';
  const el = document.getElementById('mountSidebar');
  if (el) {
    el.outerHTML = `
    <!-- BACKDROP MOBILE SIDEBAR -->
    <div id="sidebarBackdrop" onclick="App.toggleMobileSidebar(false)" class="hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"></div>

    <!-- TOOLTIP NỔI KHI SIDEBAR ĐANG THU GỌN -->
    <div id="sidebarFloatingTooltip" class="hidden fixed z-[60] pointer-events-none px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-lg whitespace-nowrap -translate-y-1/2"></div>

    <!-- SIDEBAR (BẤM LOGO GÓC TRÁI ĐỂ CHUYỂN THU GỌN / CHI TIẾT) -->
    <aside
      id="appSidebar"
      class="hidden sidebar-collapsed fixed lg:sticky top-0 left-0 z-50 h-screen shrink-0 bg-white border-r border-slate-200 flex-col justify-between transition-[width] duration-200 -translate-x-full lg:translate-x-0 overflow-hidden select-none"
    >
      <div class="p-3 space-y-5 overflow-y-auto overflow-x-hidden">
        <!-- Logo: Bấm để chuyển đổi thu gọn / mở rộng chi tiết -->
        <div
          onclick="App.toggleSidebarMode()"
          data-tooltip="Mở rộng / Thu gọn menu"
          class="flex items-center gap-3 px-1 py-1 cursor-pointer group min-w-0"
        >
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-700 to-amber-600 text-white flex items-center justify-center font-black text-xl shadow-md shadow-rose-200 group-hover:scale-105 transition shrink-0">
            中
          </div>
          <div class="sidebar-label min-w-0">
            <h1 class="font-black text-slate-900 text-sm tracking-tight truncate">Chinese Vocab</h1>
            <p class="text-[11px] text-rose-700 font-bold truncate">中华词汇通 • HSK 1-6</p>
          </div>
        </div>

        <!-- Nhóm Học tập -->
        <div id="sidebarStudentNav" class="space-y-1">
          <p class="sidebar-section-title px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Khu vực Học tập</p>
          <button onclick="App.navigateTo('dashboard'); App.toggleMobileSidebar(false);" data-nav="dashboard" data-tooltip="Tổng quan học tập" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-rose-50/70 hover:text-rose-700 transition cursor-pointer">
            <i data-lucide="layout-dashboard" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Tổng quan học tập</span>
          </button>
          <button onclick="App.startFlashcard(); App.toggleMobileSidebar(false);" data-nav="flashcard" data-tooltip="Học Flashcard 3D" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-rose-50/70 hover:text-rose-700 transition cursor-pointer">
            <i data-lucide="layers" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Học Flashcard 3D</span>
          </button>
          <button onclick="App.startQuiz('pinyin'); App.toggleMobileSidebar(false);" data-nav="quiz" data-tooltip="Kiểm tra Pinyin" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-rose-50/70 hover:text-rose-700 transition cursor-pointer">
            <i data-lucide="keyboard" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Kiểm tra Pinyin</span>
          </button>
          <button onclick="App.navigateTo('dictation'); App.toggleMobileSidebar(false);" data-nav="dictation" data-tooltip="Nghe chép & Luyện nói" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-rose-50/70 hover:text-rose-700 transition cursor-pointer">
            <i data-lucide="headphones" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Nghe chép & Luyện nói</span>
          </button>
          <button onclick="App.navigateTo('ai-chat'); App.toggleMobileSidebar(false);" data-nav="ai-chat" data-tooltip="Giao tiếp với AI" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-sky-50/80 hover:text-sky-700 transition cursor-pointer">
            <i data-lucide="bot" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Giao tiếp với AI</span>
          </button>
          <button onclick="App.navigateTo('grammar'); App.toggleMobileSidebar(false);" data-nav="grammar" data-tooltip="Thẻ học Ngữ pháp" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-amber-50/80 hover:text-amber-700 transition cursor-pointer">
            <i data-lucide="book-open-check" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Thẻ học Ngữ pháp</span>
          </button>
          <button onclick="App.navigateTo('exam'); App.toggleMobileSidebar(false);" data-nav="exam" data-tooltip="Bài thi & Kiểm tra" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-indigo-50/80 hover:text-indigo-700 transition cursor-pointer">
            <i data-lucide="clipboard-check" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Bài thi & Kiểm tra</span>
          </button>
          <button onclick="App.navigateTo('review'); App.toggleMobileSidebar(false);" data-nav="review" data-tooltip="Sổ tay từ cần ôn" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-rose-50/70 hover:text-rose-700 transition cursor-pointer">
            <i data-lucide="bookmark-check" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Sổ tay từ cần ôn</span>
          </button>
          <button onclick="App.navigateTo('learned-content'); App.toggleMobileSidebar(false);" data-nav="learned-content" data-tooltip="Nội dung đã học" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-rose-50/70 hover:text-rose-700 transition cursor-pointer">
            <i data-lucide="folder-check" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Nội dung đã học</span>
          </button>
        </div>

        <!-- Nhóm Quản trị (chỉ hiện với Admin) -->
        <div id="sidebarAdminNav" class="hidden space-y-1 pt-3 border-t border-slate-100">
          <p class="sidebar-section-title px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Quản trị & Giáo viên</p>
          <button onclick="App.navigateTo('teacher'); App.switchTeacherTab('vocab'); App.toggleMobileSidebar(false);" data-nav="teacher-vocab" data-tooltip="Quản lý Từ vựng" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition cursor-pointer">
            <i data-lucide="book-open-check" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Quản lý Từ vựng</span>
          </button>
          <button onclick="App.navigateTo('teacher'); App.switchTeacherTab('settings'); App.toggleMobileSidebar(false);" data-nav="teacher-settings" data-tooltip="Cài đặt Đề thi" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition cursor-pointer">
            <i data-lucide="sliders-horizontal" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Cài đặt Đề thi</span>
          </button>
          <button onclick="App.navigateTo('teacher'); App.switchTeacherTab('exams'); App.toggleMobileSidebar(false);" data-nav="teacher-exams" data-tooltip="Phát bài thi & Điểm" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition cursor-pointer">
            <i data-lucide="send" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Phát bài thi & Điểm</span>
          </button>
          <button onclick="App.navigateTo('teacher'); App.switchTeacherTab('students'); App.toggleMobileSidebar(false);" data-nav="teacher-students" data-tooltip="Học sinh & Tiến độ" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition cursor-pointer">
            <i data-lucide="graduation-cap" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Học sinh & Tiến độ</span>
          </button>
          <button onclick="App.navigateTo('teacher'); App.switchTeacherTab('accounts'); App.toggleMobileSidebar(false);" data-nav="teacher-accounts" data-tooltip="Tài khoản & Mật khẩu" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition cursor-pointer">
            <i data-lucide="shield-check" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Tài khoản & Mật khẩu</span>
          </button>
          <button onclick="App.navigateTo('teacher'); App.switchTeacherTab('backup'); App.toggleMobileSidebar(false);" data-nav="teacher-backup" data-tooltip="Sao lưu & Phục hồi" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition cursor-pointer">
            <i data-lucide="database" class="w-5 h-5 shrink-0"></i>
            <span class="sidebar-label truncate">Sao lưu & Phục hồi</span>
          </button>
        </div>
      </div>

      <!-- Avatar tròn + Vương miện Admin -->
      <div class="p-3 border-t border-slate-100 bg-slate-50/70 space-y-2.5">
        <div class="sidebar-user-row flex items-center gap-3 px-1">
          <div id="sidebarAvatarWrapper" data-tooltip="Tài khoản đang đăng nhập" class="relative shrink-0 cursor-pointer" onclick="App.toggleSidebarMode()">
            <div id="sidebarUserAvatar" class="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-700 to-amber-600 text-white font-black text-xs flex items-center justify-center shadow-sm">
              AD
            </div>
            <!-- Vương miện phân biệt Admin -->
            <span id="sidebarAdminCrown" class="hidden absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-400 text-amber-950 border-2 border-white shadow-sm flex items-center justify-center">
              <i data-lucide="crown" class="w-3 h-3"></i>
            </span>
          </div>
          <div class="sidebar-label min-w-0 flex-1">
            <p id="sidebarUserName" class="text-xs font-extrabold text-slate-800 truncate">Người dùng</p>
            <p id="sidebarUserRole" class="text-[11px] font-semibold text-slate-500 truncate">@username</p>
          </div>
        </div>

        <div class="sidebar-actions-expanded flex items-center gap-2">
          <button id="btnTeacherPreview" onclick="App.enterTeacherPreview()" class="hidden flex-1 py-2 px-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-xl text-[11px] font-bold transition flex items-center justify-center gap-1 cursor-pointer">
            <i data-lucide="eye" class="w-3.5 h-3.5"></i>
            <span>Xem thử</span>
          </button>
          <button id="btnLogout" onclick="App.logout()" class="flex-1 py-2 px-2.5 bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200 rounded-xl text-[11px] font-bold transition flex items-center justify-center gap-1 cursor-pointer">
            <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>
    </aside>
`;
  }
})();
