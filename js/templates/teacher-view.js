/**
 * Auto-mounted HTML template for teacher-view
 */
(function () {
  'use strict';
  const el = document.getElementById('mountTeacherView');
  if (el) {
    el.outerHTML = `
    <!-- 6. VIEW: KHU VỰC GIÁO VIÊN (TEACHER MANAGEMENT AREA) -->
    <div id="viewTeacher" class="hidden space-y-6">

      <!-- TAB 1: QUẢN LÝ TỪ VỰNG -->
      <div id="teacherSubViewVocab" class="space-y-6">

        <!-- Thanh công cụ Excel / CSV -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <p class="text-xs text-slate-500">Quản lý bộ từ vựng, thêm từ đơn lẻ hoặc nhập/xuất dữ liệu Excel & CSV.</p>
          <div class="flex flex-wrap items-center gap-2">
            <button onclick="App.downloadRealExcelTemplate()" class="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs rounded-xl border border-emerald-200 shadow-sm transition flex items-center gap-1.5" title="Tải file mẫu Excel chuẩn Microsoft Office">
              <i data-lucide="file-spreadsheet" class="w-4 h-4 text-emerald-600"></i>
              Tải file Excel mẫu (.xlsx)
            </button>
            <button onclick="App.exportCurrentSetToXLSX()" class="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-xl border border-slate-200 shadow-sm transition flex items-center gap-1.5" title="Xuất toàn bộ từ vựng ra file Excel">
              <i data-lucide="download" class="w-4 h-4 text-indigo-600"></i>
              Xuất ra Excel (.xlsx)
            </button>
            <button onclick="App.exportCurrentSet()" class="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-xl border border-slate-200 shadow-sm transition flex items-center gap-1.5">
              <i data-lucide="file-text" class="w-4 h-4 text-slate-600"></i>
              Xuất file CSV
            </button>
          </div>
        </div>
        
        <!-- Thanh chọn / tạo bộ từ vựng -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <span class="text-xs font-bold text-slate-500 uppercase">Bộ từ:</span>
            <select id="teacherSetSelect" onchange="App.handleTeacherSetChange(this.value)" class="bg-slate-50 text-slate-800 font-bold text-sm rounded-xl px-3 py-2 border border-slate-200 focus:ring-2 focus:ring-indigo-300">
              <!-- Options render JS -->
            </select>
            <button onclick="App.showShareCurrentSetModal()" class="px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl transition flex items-center gap-1.5" title="Tạo link và mã QR gửi học sinh">
              <i data-lucide="share-2" class="w-3.5 h-3.5"></i>
              <span>Chia sẻ cho học sinh</span>
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button onclick="App.showCreateSetModal()" class="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs rounded-xl transition flex items-center gap-1.5">
              <i data-lucide="folder-plus" class="w-4 h-4"></i>
              Tạo bộ mới
            </button>
            <button onclick="App.showAddWordModal()" class="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5">
              <i data-lucide="plus" class="w-4 h-4"></i>
              Thêm từ đơn lẻ
            </button>
            <button onclick="App.showImportModal()" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5">
              <i data-lucide="upload" class="w-4 h-4"></i>
              Tải file Excel / CSV
            </button>
          </div>
        </div>

        <!-- Bảng danh sách từ trong bộ -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="p-4 border-b border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span id="teacherWordCount" class="text-xs font-bold text-slate-700">36 từ vựng</span>
              <span class="text-xs text-slate-400">• Đầy đủ 3 trường bắt buộc (Chữ Hán, Pinyin, Nghĩa)</span>
            </div>
            <button onclick="App.deleteCurrentSet()" class="text-xs text-rose-600 hover:underline flex items-center gap-1">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              Xóa bộ này
            </button>
          </div>

          <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-300px)]">
            <table class="w-full text-left border-collapse text-xs">
              <thead class="sticky top-0 z-10 bg-slate-50 shadow-[0_1px_0_0_#e2e8f0]">
                <tr class="text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                  <th class="p-3.5 w-12 text-center">STT</th>
                  <th class="p-3.5 w-32">Chữ Hán</th>
                  <th class="p-3.5 w-36">Pinyin chuẩn</th>
                  <th class="p-3.5 w-48">Nghĩa tiếng Việt</th>
                  <th class="p-3.5">Ví dụ minh họa</th>
                  <th class="p-3.5 w-24 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody id="teacherWordsTableBody" class="divide-y divide-slate-100 text-slate-700">
                <!-- Render từ JS -->
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <!-- TAB 2: CÀI ĐẶT BÀI KIỂM TRA -->
      <div id="teacherSubViewSettings" class="hidden max-w-2xl bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
        <h3 class="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Thiết lập cấu hình bài kiểm tra</h3>
        
        <div class="space-y-4 text-xs sm:text-sm">
          <!-- Số lượng từ -->
          <div class="flex items-center justify-between gap-4">
            <div>
              <label class="font-bold text-slate-800 block">Số lượng từ kiểm tra</label>
              <span class="text-xs text-slate-500">Giới hạn số câu mỗi phiên kiểm tra (0 là kiểm tra toàn bộ bộ từ)</span>
            </div>
            <select id="cfgQuestionCount" class="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 font-semibold text-slate-700">
              <option value="0">Toàn bộ từ trong bộ</option>
              <option value="5">5 câu</option>
              <option value="10">10 câu</option>
              <option value="15">15 câu</option>
              <option value="20">20 câu</option>
              <option value="30">30 câu</option>
            </select>
          </div>

          <!-- Chấm nghiêm ngặt dấu thanh -->
          <div class="flex items-center justify-between gap-4 pt-3 border-t border-slate-100">
            <div>
              <label class="font-bold text-slate-800 block">Chấm nghiêm ngặt dấu thanh Pinyin ⭐</label>
              <span class="text-xs text-slate-500">Bắt buộc học sinh gõ chuẩn thanh 1,2,3,4 và thanh nhẹ. Không chấp nhận Pinyin thiếu dấu.</span>
            </div>
            <input type="checkbox" id="cfgStrictTone" class="w-5 h-5 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500">
          </div>

          <!-- Live Tone Converter -->
          <div class="flex items-center justify-between gap-4 pt-3 border-t border-slate-100">
            <div>
              <label class="font-bold text-slate-800 block">Tự động chuyển số thành dấu thanh khi gõ</label>
              <span class="text-xs text-slate-500">Khi học sinh gõ ví dụ <code>lao3</code> sẽ tự động biến thành <code>lǎo</code> ngay trong ô gõ.</span>
            </div>
            <input type="checkbox" id="cfgLiveToneConvert" class="w-5 h-5 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500">
          </div>

          <!-- Tự động phát âm -->
          <div class="flex items-center justify-between gap-4 pt-3 border-t border-slate-100">
            <div>
              <label class="font-bold text-slate-800 block">Tự động phát âm tiếng Trung</label>
              <span class="text-xs text-slate-500">Tự động đọc giọng chuẩn khi lật thẻ flashcard hoặc khi hiển thị đáp án.</span>
            </div>
            <input type="checkbox" id="cfgAutoSpeak" class="w-5 h-5 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500">
          </div>

          <!-- Trộn câu hỏi -->
          <div class="flex items-center justify-between gap-4 pt-3 border-t border-slate-100">
            <div>
              <label class="font-bold text-slate-800 block">Trộn ngẫu nhiên câu hỏi</label>
              <span class="text-xs text-slate-500">Xáo trộn thứ tự từ vựng mỗi lần bắt đầu kiểm tra.</span>
            </div>
            <input type="checkbox" id="cfgRandomOrder" class="w-5 h-5 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500">
          </div>

          <!-- Số lần được thử lại -->
          <div class="flex items-center justify-between gap-4 pt-3 border-t border-slate-100">
            <div>
              <label class="font-bold text-slate-800 block">Số lần được thử lại nếu trả lời sai</label>
              <span class="text-xs text-slate-500">Cho phép học sinh gõ lại để nhớ đáp án trước khi qua câu mới.</span>
            </div>
            <select id="cfgAllowRetry" class="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 font-semibold text-slate-700">
              <option value="0">Không thử lại (Chuyển luôn)</option>
              <option value="1">Được thử lại 1 lần</option>
              <option value="2">Được thử lại 2 lần</option>
            </select>
          </div>
        </div>

        <div class="pt-4 border-t border-slate-100 flex justify-end">
          <button onclick="App.saveTeacherSettings()" class="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition">
            Lưu cài đặt bài kiểm tra
          </button>
        </div>
      </div>

      <!-- TAB 3: HỌC SINH & BÁO CÁO -->
      <div id="teacherSubViewStudents" class="hidden space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <!-- Danh sách học sinh -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-slate-900 text-sm">Danh sách học sinh</h4>
              <button onclick="App.showCreateStudentModal()" class="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i> Thêm em
              </button>
            </div>
            <div id="teacherStudentList" class="space-y-2">
              <!-- Render danh sách học sinh -->
            </div>
          </div>

          <!-- Chi tiết kết quả học sinh đang chọn -->
          <div class="md:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 id="teacherStudentDetailName" class="font-bold text-slate-900 text-base">Nguyễn Văn An</h4>
                <p id="teacherStudentDetailCode" class="text-xs text-slate-400">Mã: HS01</p>
              </div>
              <span class="text-xs bg-indigo-50 text-indigo-700 font-semibold px-2.5 py-1 rounded-full">Hồ sơ học tập</span>
            </div>

            <!-- Bảng lịch sử thi của học sinh này -->
            <div>
              <h5 class="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Lịch sử các bài kiểm tra</h5>
              <div id="teacherStudentHistoryTable" class="max-h-60 overflow-y-auto divide-y divide-slate-100 text-xs">
                <!-- Render từ JS -->
              </div>
            </div>

            <!-- Các từ em này hay sai nhất -->
            <div class="pt-3 border-t border-slate-100">
              <h5 class="text-xs font-bold text-rose-700 uppercase tracking-wider mb-2">Các từ học sinh này hay làm sai nhất</h5>
              <div id="teacherStudentWeakWords" class="flex flex-wrap gap-2 text-xs">
                <!-- Render từ JS -->
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- TAB 4: SAO LƯU & PHỤC HỒI DỮ LIỆU -->
      <div id="teacherSubViewBackup" class="hidden max-w-2xl bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div>
          <h3 class="font-bold text-slate-900 text-base">Sao lưu & Bảo toàn dữ liệu an toàn</h3>
          <p class="text-xs text-slate-500 mt-1">Dữ liệu được lưu trong trình duyệt máy tính của bạn. Hãy xuất file sao lưu định kỳ để không lo mất dữ liệu khi đổi máy.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <!-- Xuất sao lưu -->
          <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <div class="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
              <i data-lucide="download" class="w-5 h-5"></i>
            </div>
            <h4 class="font-bold text-slate-800 text-sm">Sao lưu toàn bộ dữ liệu</h4>
            <p class="text-xs text-slate-500 leading-relaxed">Tải file sao lưu (.json) chứa tất cả bộ từ vựng, danh sách học sinh và lịch sử làm bài về máy tính.</p>
            <button onclick="App.exportBackup()" class="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg transition">
              Tải file sao lưu ngay
            </button>
          </div>

          <!-- Khôi phục sao lưu -->
          <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <div class="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
              <i data-lucide="upload" class="w-5 h-5"></i>
            </div>
            <h4 class="font-bold text-slate-800 text-sm">Khôi phục từ file sao lưu</h4>
            <p class="text-xs text-slate-500 leading-relaxed">Chọn file sao lưu (.json) đã lưu trước đó để khôi phục toàn bộ dữ liệu.</p>
            <label class="w-full py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-lg transition text-center cursor-pointer block">
              <span>Chọn file để khôi phục</span>
              <input type="file" id="restoreFileInput" accept=".json" onchange="App.handleRestoreFile(event)" class="hidden">
            </label>
          </div>
        </div>

        <!-- Khôi phục dữ liệu mẫu gốc ban đầu -->
        <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <h5 class="text-xs font-bold text-rose-700">Khôi phục dữ liệu mẫu gốc 36 từ HSK</h5>
            <p class="text-[11px] text-slate-400">Đặt lại bộ từ vựng mặc định nếu muốn bắt đầu lại từ đầu.</p>
          </div>
          <button onclick="App.resetToDefaultSample()" class="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs rounded-lg transition">
            Khôi phục mặc định
          </button>
        </div>
      </div>

      <div id="mountTeacherAccounts"></div>
      <div id="mountTeacherExams"></div>

    </div>

`;
  }
})();
