/**
 * Auto-mounted HTML template for #mountRoleView (Cinematic 3D Chinese Pavilion Login)
 */
(function () {
  'use strict';
  const el = document.getElementById('mountRoleView');
  if (el) {
    el.outerHTML = `
    <!-- 0. VIEW: MÀN HÌNH ĐĂNG NHẬP ĐIỆN ẢNH 3D -->
    <div id="viewRoleSelect" class="hidden login-scene-3d min-h-screen w-full flex items-center justify-center lg:justify-end p-4 sm:p-8 lg:pr-16 xl:pr-24 relative overflow-hidden">

      <!-- Ảnh nền phong cảnh Trung Hoa cố định -->
      <img
        id="loginBgLayer"
        src="assets/login-bg.jpg"
        alt="Phong cảnh Trung Hoa"
        class="login-bg-cinema pointer-events-none absolute inset-0 w-full h-full object-cover z-0"
      >
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-rose-950/55 z-0"></div>

      <!-- Canvas hiệu ứng nước chảy thác, ánh sáng lồng đèn & cánh hoa bay -->
      <canvas id="loginCanvas" class="pointer-events-none absolute inset-0 z-10"></canvas>

      <!-- THẺ ĐĂNG NHẬP 3D GLASSMORPHIC BÊN PHẢI -->
      <div id="loginCard3D" class="login-card-3d w-full max-w-md bg-rose-950/70 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/65 border-2 border-amber-300/65 p-7 sm:p-9 space-y-6 relative z-20">

        <!-- Mây tường vân trang trí cạnh thẻ -->
        <svg class="cloud-float-a pointer-events-none hidden sm:block absolute -left-12 top-24 w-20 h-10 text-amber-300/45" viewBox="0 0 120 50" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M10,35 C4,35 2,28 8,24 C12,14 26,12 34,20 C42,10 60,12 64,24 C74,22 84,30 78,38 L18,38 Z" />
        </svg>
        <svg class="cloud-float-b pointer-events-none hidden sm:block absolute -right-10 bottom-20 w-20 h-10 text-amber-300/45" viewBox="0 0 120 50" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M10,35 C4,35 2,28 8,24 C12,14 26,12 34,20 C42,10 60,12 64,24 C74,22 84,30 78,38 L18,38 Z" />
        </svg>

        <!-- Hoa văn Hồi Văn (回纹) 4 góc -->
        <svg class="pointer-events-none absolute top-3 left-3 w-7 h-7 text-amber-300/80" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M2,28 V4 H28 M8,22 V10 H22 V18 H14 V14" />
        </svg>
        <svg class="pointer-events-none absolute top-3 right-3 w-7 h-7 text-amber-300/80 scale-x-[-1]" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M2,28 V4 H28 M8,22 V10 H22 V18 H14 V14" />
        </svg>
        <svg class="pointer-events-none absolute bottom-3 left-3 w-7 h-7 text-amber-300/80 scale-y-[-1]" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M2,28 V4 H28 M8,22 V10 H22 V18 H14 V14" />
        </svg>
        <svg class="pointer-events-none absolute bottom-3 right-3 w-7 h-7 text-amber-300/80 scale-[-1]" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M2,28 V4 H28 M8,22 V10 H22 V18 H14 V14" />
        </svg>

        <div class="login-card-inner-3d space-y-6">
          <div class="text-center space-y-2.5">
            <div class="relative inline-flex items-center justify-center">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 text-white flex items-center justify-center font-black text-3xl shadow-lg shadow-black/40 border border-amber-300/80">
                中
              </div>
              <span class="absolute -bottom-1 -right-3 px-1.5 py-0.5 rounded bg-red-700 text-amber-200 text-[9px] font-black border border-amber-300/80 shadow-xs">词</span>
            </div>
            <div>
              <h1 class="text-2xl font-black text-white tracking-tight drop-shadow-sm">Chinese Vocab Master</h1>
              <p class="text-xs font-bold text-amber-300 mt-0.5">中华词汇通 • Đăng nhập hệ thống</p>
            </div>
          </div>

          <form onsubmit="event.preventDefault(); App.loginWithCredentials();" class="space-y-4">
            <div class="space-y-1.5">
              <label for="loginUsername" class="block text-xs font-bold text-amber-100 uppercase tracking-wide">Tên đăng nhập</label>
              <div class="relative">
                <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <i data-lucide="user" class="w-4 h-4"></i>
                </span>
                <input
                  type="text"
                  id="loginUsername"
                  autocomplete="username"
                  placeholder="Nhập tên đăng nhập..."
                  class="w-full pl-10 pr-4 py-3 bg-white/95 border border-amber-200/50 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white transition"
                >
              </div>
            </div>

            <div class="space-y-1.5">
              <label for="loginPassword" class="block text-xs font-bold text-amber-100 uppercase tracking-wide">Mật khẩu</label>
              <div class="relative">
                <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <i data-lucide="lock" class="w-4 h-4"></i>
                </span>
                <input
                  type="password"
                  id="loginPassword"
                  autocomplete="current-password"
                  placeholder="Nhập mật khẩu..."
                  class="w-full pl-10 pr-11 py-3 bg-white/95 border border-amber-200/50 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white transition"
                >
                <button
                  type="button"
                  onclick="App.toggleLoginPasswordVisibility()"
                  class="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 transition cursor-pointer"
                  title="Hiện / ẩn mật khẩu"
                >
                  <i id="loginPasswordEyeIcon" data-lucide="eye" class="w-4 h-4"></i>
                </button>
              </div>
            </div>

            <div id="loginErrorBox" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <i data-lucide="alert-circle" class="w-4 h-4 shrink-0"></i>
              <span id="loginErrorText">Tên đăng nhập hoặc mật khẩu không chính xác.</span>
            </div>

            <button
              type="submit"
              id="btnLoginSubmit"
              class="w-full py-3.5 bg-gradient-to-r from-rose-700 via-red-600 to-amber-600 hover:from-rose-800 hover:to-amber-700 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-black/30 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <i data-lucide="log-in" class="w-4 h-4"></i>
              <span>Đăng nhập</span>
            </button>

            <p class="text-[11px] text-center text-amber-200/85 pt-1">
              Mặc định — Học sinh: <code class="font-mono font-bold text-white">hs01</code> / <code class="font-mono font-bold text-white">123456</code> • Giáo viên: <code class="font-mono font-bold text-white">admin</code> / <code class="font-mono font-bold text-white">1234</code>
            </p>
          </form>
        </div>
      </div>

    </div>
`;
  }
})();
