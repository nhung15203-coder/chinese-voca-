/**
 * Auto-mounted HTML template for #mountTeacherAccounts (Quản lý Tài khoản & Mật khẩu)
 */
(function () {
  'use strict';
  const el = document.getElementById('mountTeacherAccounts');
  if (el) {
    el.outerHTML = `
      <!-- TAB 5: QUẢN LÝ TÀI KHOẢN, TÊN ĐĂNG NHẬP & RESET MẬT KHẨU -->
      <div id="teacherSubViewAccounts" class="hidden space-y-6">
        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6">

          <!-- Cột trái: Thông tin Admin & Tạo tài khoản mới -->
          <div class="xl:col-span-5 space-y-6">

            <!-- Card 1: Cấu hình tài khoản Quản trị hiện tại -->
            <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div class="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div class="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center">
                  <i data-lucide="user-cog" class="w-5 h-5"></i>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 text-base">Tài khoản Quản trị của bạn</h3>
                  <p class="text-xs text-slate-500">Đổi tên đăng nhập, tên hiển thị hoặc mật khẩu Admin</p>
                </div>
              </div>

              <form onsubmit="event.preventDefault(); App.submitAdminProfileUpdate();" class="space-y-3.5 text-sm">
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Tên đăng nhập Admin</label>
                  <input type="text" id="adminProfileUsername" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-rose-300" placeholder="admin">
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Tên hiển thị</label>
                  <input type="text" id="adminProfileDisplayName" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-rose-300" placeholder="Quản trị viên">
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label class="block text-xs font-bold text-slate-600 mb-1">Mật khẩu hiện tại</label>
                    <input type="password" id="adminProfileCurrentPwd" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-300" placeholder="Nếu đổi mật khẩu">
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-slate-600 mb-1">Mật khẩu mới</label>
                    <input type="password" id="adminProfileNewPwd" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-300" placeholder="Tối thiểu 4 ký tự">
                  </div>
                </div>
                <button type="submit" class="w-full py-2.5 bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs rounded-xl shadow-sm transition">
                  Lưu thông tin Quản trị viên
                </button>
              </form>
            </div>

            <!-- Card 2: Tạo tài khoản mới -->
            <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div class="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <i data-lucide="user-plus" class="w-5 h-5"></i>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 text-base">Cấp tài khoản mới</h3>
                  <p class="text-xs text-slate-500">Tạo tài khoản Học sinh (tự liên kết hồ sơ) hoặc Giáo viên</p>
                </div>
              </div>

              <form onsubmit="event.preventDefault(); App.submitCreateAccount();" class="space-y-3.5 text-sm">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="block text-xs font-bold text-slate-600 mb-1">Tên đăng nhập *</label>
                    <input type="text" id="newAccUsername" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-300" placeholder="vd: hs03">
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-slate-600 mb-1">Vai trò *</label>
                    <select id="newAccRole" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-300">
                      <option value="student">Học sinh</option>
                      <option value="admin">Giáo viên / Admin</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Họ tên hiển thị</label>
                  <input type="text" id="newAccDisplayName" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300" placeholder="vd: Lê Minh Hùng">
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 mb-1">Mật khẩu khởi tạo *</label>
                  <input type="text" id="newAccPassword" value="123456" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-300">
                </div>
                <button type="submit" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition">
                  + Tạo tài khoản ngay
                </button>
              </form>
            </div>
          </div>

          <!-- Cột phải: Danh sách tài khoản & Reset mật khẩu -->
          <div class="xl:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 class="font-bold text-slate-900 text-base">Danh sách tài khoản hệ thống</h3>
                <p class="text-xs text-slate-500">Quản lý quyền truy cập, khóa tài khoản hoặc Reset mật khẩu khi học sinh quên</p>
              </div>
              <input type="text" id="accountSearchInput" oninput="App.renderAccountsTable()" placeholder="Tìm username hoặc họ tên..." class="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-300">
            </div>

            <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-270px)] flex-1">
              <table class="w-full text-left border-collapse text-xs">
                <thead class="sticky top-0 z-10 bg-slate-50 shadow-[0_1px_0_0_#e2e8f0]">
                  <tr class="text-slate-500 uppercase tracking-wider text-[11px]">
                    <th class="py-3 px-4">Tài khoản</th>
                    <th class="py-3 px-4">Vai trò</th>
                    <th class="py-3 px-4">Trạng thái</th>
                    <th class="py-3 px-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody id="accountsTableBody" class="divide-y divide-slate-100">
                  <!-- Render JS -->
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
`;
  }
})();
