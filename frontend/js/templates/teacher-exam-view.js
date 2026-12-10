/**
 * Auto-mounted HTML template for Teacher Exam Publisher & Gradebook (#teacherSubViewExams).
 */
(function mountTeacherExamsTemplate() {
  const mount = document.getElementById('mountTeacherExams');
  if (!mount) return;

  mount.outerHTML = `
  <div id="teacherSubViewExams" class="hidden space-y-6">
    <!-- Form Tạo & Phát bài thi -->
    <div class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-base sm:text-lg font-extrabold text-slate-900">Phát bài thi &amp; Kiểm tra tự động</h3>
          <p class="text-xs text-slate-500">Sinh đề thi tự động, phát trực tiếp cho học sinh qua hệ thống hoặc Link / Mã QR</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div class="lg:col-span-2">
          <label class="font-bold text-slate-700 block mb-1">Tên bài thi</label>
          <input id="teacherExamTitle" type="text" placeholder="VD: Kiểm tra định kỳ HSK 1–2" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-400 focus:outline-none font-semibold" />
        </div>
        <div>
          <label class="font-bold text-slate-700 block mb-1">Bộ từ vựng nguồn</label>
          <select id="teacherExamSetSelect" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"></select>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="font-bold text-slate-700 block mb-1">Số câu</label>
            <input id="teacherExamCount" type="number" min="5" max="100" value="20" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-bold" />
          </div>
          <div>
            <label class="font-bold text-slate-700 block mb-1">Phút</label>
            <input id="teacherExamDuration" type="number" min="1" max="180" value="15" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-bold" />
          </div>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
          <span class="text-slate-500 font-bold">Dạng câu hỏi:</span>
          <label class="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
            <input type="checkbox" class="teacher-exam-type accent-indigo-600" value="hanzi_to_vi" checked /> Chữ Hán → Nghĩa
          </label>
          <label class="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
            <input type="checkbox" class="teacher-exam-type accent-indigo-600" value="pinyin_to_hanzi" checked /> Nghĩa → Chữ Hán
          </label>
          <label class="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
            <input type="checkbox" class="teacher-exam-type accent-indigo-600" value="listen_to_meaning" checked /> Nghe chọn từ
          </label>
          <label class="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
            <input type="checkbox" class="teacher-exam-type accent-indigo-600" value="grammar" checked /> Ngữ pháp HSK
          </label>
        </div>
        <button onclick="App.createAndPublishExam()" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition cursor-pointer inline-flex items-center gap-2">
          <i data-lucide="send" class="w-4 h-4"></i>
          <span>Tạo &amp; Phát bài thi</span>
        </button>
      </div>
    </div>

    <!-- Danh sách đề đã phát & Bảng điểm -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="text-sm font-extrabold text-slate-800">Danh sách bài thi đã phát</h4>
          <span id="teacherExamsCount" class="text-xs font-bold text-slate-500">0 đề</span>
        </div>
        <div id="teacherExamsList" class="space-y-2.5 max-h-[420px] overflow-y-auto"></div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h4 class="text-sm font-extrabold text-slate-800">Bảng điểm học sinh đã nộp</h4>
          <button onclick="App.exportExamSubmissionsXlsx()" class="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold transition cursor-pointer inline-flex items-center gap-1">
            <i data-lucide="file-spreadsheet" class="w-3.5 h-3.5"></i>
            <span>Xuất Excel</span>
          </button>
        </div>
        <div id="teacherExamSubmissionsList" class="space-y-2 max-h-[420px] overflow-y-auto"></div>
      </div>
    </div>

    <!-- Modal chia sẻ Link / QR bài thi -->
    <div id="examShareInlineBox" class="hidden bg-indigo-50/80 border border-indigo-200 rounded-2xl p-5 space-y-3">
      <div class="flex items-center justify-between">
        <h4 id="examShareTitle" class="text-sm font-extrabold text-indigo-900">Chia sẻ bài thi qua Link &amp; Mã QR</h4>
        <button onclick="document.getElementById('examShareInlineBox').classList.add('hidden')" class="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer">Đóng</button>
      </div>
      <div class="flex flex-col sm:flex-row items-center gap-4">
        <div id="examShareQrBox" class="bg-white p-2 rounded-xl border border-indigo-100 shrink-0"></div>
        <div class="flex-1 w-full space-y-2">
          <p class="text-xs text-slate-600">Gửi link hoặc mã QR này cho học sinh (hoạt động cả trên GitHub Pages lẫn mạng nội bộ):</p>
          <div class="flex gap-2">
            <input id="examShareUrlInput" type="text" readonly class="flex-1 px-3 py-2 rounded-xl border border-indigo-200 bg-white text-xs font-mono text-slate-700" />
            <button onclick="App.copySharedExamUrl()" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">Sao chép</button>
          </div>
        </div>
      </div>
    </div>
  </div>
`;
})();
