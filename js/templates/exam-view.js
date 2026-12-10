/**
 * Auto-mounted HTML template for Student Exam Room (#viewExam).
 */
(function mountExamViewTemplate() {
  const mount = document.getElementById('mountExamView');
  if (!mount) return;

  mount.innerHTML = `
<section id="viewExam" class="hidden space-y-5">
  <!-- 1. LOBBY: DANH SÁCH BÀI THI & TẠO ĐỀ TỰ LUYỆN -->
  <div id="examLobbyPane" class="space-y-5">
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <button onclick="App.navigateTo('dashboard')" class="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition cursor-pointer">
          <i data-lucide="arrow-left" class="w-5 h-5"></i>
        </button>
        <div>
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">Phòng Thi &amp; Kiểm tra Tự động</h2>
          <p class="text-xs sm:text-sm text-slate-500">Làm bài kiểm tra giáo viên giao hoặc tự tạo đề thi tổng hợp HSK 1–6 có bấm giờ</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <input id="examTokenInput" type="text" placeholder="Dán mã đề hoặc link bài thi..." class="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm w-48 sm:w-64 focus:ring-2 focus:ring-indigo-400 focus:outline-none" />
        <button onclick="App.openExamFromInput()" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition cursor-pointer">
          Mở đề
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <!-- Bài thi được giao -->
      <div class="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-sm sm:text-base font-extrabold text-slate-800 flex items-center gap-2">
            <i data-lucide="clipboard-list" class="w-4 h-4 text-indigo-600"></i>
            Bài kiểm tra được giáo viên phát
          </h3>
          <span id="examAssignedCount" class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700">0 bài</span>
        </div>
        <div id="examAssignedList" class="space-y-3"></div>
      </div>

      <!-- Tự tạo đề thi thử -->
      <div class="bg-gradient-to-br from-indigo-50 via-white to-violet-50 rounded-2xl p-5 border border-indigo-200 shadow-sm space-y-4">
        <h3 class="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
          <i data-lucide="sparkles" class="w-4 h-4 text-indigo-600"></i>
          Tự tạo đề thi thử nhanh
        </h3>
        <div class="space-y-3 text-xs">
          <div>
            <label class="font-bold text-slate-700 block mb-1">Nguồn từ vựng</label>
            <select id="quickExamSetSelect" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700"></select>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="font-bold text-slate-700 block mb-1">Số câu hỏi</label>
              <select id="quickExamCount" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold">
                <option value="10">10 câu</option>
                <option value="20" selected>20 câu</option>
                <option value="30">30 câu</option>
                <option value="50">50 câu</option>
              </select>
            </div>
            <div>
              <label class="font-bold text-slate-700 block mb-1">Thời gian</label>
              <select id="quickExamDuration" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold">
                <option value="10">10 phút</option>
                <option value="15" selected>15 phút</option>
                <option value="30">30 phút</option>
                <option value="45">45 phút</option>
              </select>
            </div>
          </div>
          <div>
            <label class="font-bold text-slate-700 block mb-1">Kỹ năng kiểm tra</label>
            <div class="grid grid-cols-2 gap-1.5 text-[11px] font-semibold text-slate-700">
              <label class="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
                <input type="checkbox" class="quick-exam-type accent-indigo-600" value="hanzi_to_vi" checked /> Chữ Hán → Nghĩa
              </label>
              <label class="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
                <input type="checkbox" class="quick-exam-type accent-indigo-600" value="pinyin_to_hanzi" checked /> Nghĩa → Chữ Hán
              </label>
              <label class="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
                <input type="checkbox" class="quick-exam-type accent-indigo-600" value="listen_to_meaning" checked /> Nghe chọn từ
              </label>
              <label class="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
                <input type="checkbox" class="quick-exam-type accent-indigo-600" value="grammar" checked /> Ngữ pháp HSK
              </label>
            </div>
          </div>
          <button onclick="App.startQuickPracticeExam()" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm shadow-sm transition cursor-pointer">
            Bắt đầu thi thử ngay
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- 2. PHÒNG THI ĐANG LÀM BÀI -->
  <div id="examActivePane" class="hidden space-y-4">
    <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 id="examActiveTitle" class="text-base sm:text-lg font-extrabold text-slate-900">Bài kiểm tra</h3>
        <p id="examActiveProgress" class="text-xs text-slate-500">Đã trả lời 0 / 20 câu</p>
      </div>
      <div class="flex items-center gap-3">
        <div id="examTimerBadge" class="px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 font-extrabold text-sm flex items-center gap-1.5">
          <i data-lucide="clock" class="w-4 h-4"></i>
          <span id="examTimerText">15:00</span>
        </div>
        <button onclick="App.submitExam(false)" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition cursor-pointer">
          Nộp bài
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-4">
      <!-- Câu hỏi hiện tại -->
      <div class="lg:col-span-3 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span id="examQNumber" class="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-extrabold">Câu 1 / 20</span>
            <span id="examQTypeBadge" class="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">Chữ Hán → Nghĩa</span>
          </div>
          <button id="examFlagBtn" onclick="App.toggleFlagExamQuestion()" class="px-3 py-1.5 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold transition cursor-pointer flex items-center gap-1">
            <i data-lucide="flag" class="w-3.5 h-3.5"></i>
            <span>Đánh dấu</span>
          </button>
        </div>

        <div class="space-y-3">
          <p id="examQPrompt" class="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug"></p>
          <p id="examQSubPrompt" class="text-sm font-semibold text-indigo-700"></p>
          <button id="examQAudioBtn" onclick="App.playExamAudio()" class="hidden inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold transition cursor-pointer">
            <i data-lucide="volume-2" class="w-4 h-4"></i>
            <span>Nghe phát âm tiếng Trung</span>
          </button>
        </div>

        <div id="examQOptions" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>

        <div class="flex items-center justify-between pt-3 border-t border-slate-100">
          <button onclick="App.prevExamQuestion()" class="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold transition cursor-pointer">
            ← Câu trước
          </button>
          <button onclick="App.nextExamQuestion()" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold transition cursor-pointer">
            Câu tiếp →
          </button>
        </div>
      </div>

      <!-- Bảng điều hướng câu hỏi -->
      <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
        <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Danh sách câu hỏi</h4>
        <div id="examQuestionPalette" class="grid grid-cols-5 gap-2"></div>
        <div class="pt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
          <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-indigo-600 inline-block"></span> Đã trả lời</div>
          <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-amber-400 inline-block"></span> Đang đánh dấu</div>
          <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block"></span> Chưa làm</div>
        </div>
      </div>
    </div>
  </div>

  <!-- 3. KẾT QUẢ BÀI THI -->
  <div id="examResultPane" class="hidden space-y-5">
    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center space-y-4">
      <div id="examResultBadge" class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">
        Hoàn thành bài kiểm tra
      </div>
      <h3 id="examResultTitle" class="text-xl font-extrabold text-slate-900">Kết quả bài thi</h3>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
        <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-100">
          <div class="text-[11px] font-bold text-indigo-600">Điểm số (thang 10)</div>
          <div id="examResScore10" class="text-2xl font-black text-indigo-800">0</div>
        </div>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
          <div class="text-[11px] font-bold text-emerald-600">Đúng / Tổng</div>
          <div id="examResCorrect" class="text-2xl font-black text-emerald-800">0/0</div>
        </div>
        <div class="p-3 rounded-xl bg-amber-50 border border-amber-100">
          <div class="text-[11px] font-bold text-amber-600">Tỷ lệ</div>
          <div id="examResPercent" class="text-2xl font-black text-amber-800">0%</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div class="text-[11px] font-bold text-slate-500">Thời gian làm</div>
          <div id="examResDuration" class="text-2xl font-black text-slate-800">0s</div>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
        <button onclick="App.copyExamResultCode()" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition cursor-pointer inline-flex items-center gap-1.5">
          <i data-lucide="copy" class="w-4 h-4"></i>
          <span>Sao chép phiếu điểm gửi giáo viên</span>
        </button>
        <button onclick="App.initExamView()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer">
          Quay lại phòng thi
        </button>
      </div>
    </div>

    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
      <h4 class="text-sm font-extrabold text-slate-800">Chi tiết đáp án từng câu</h4>
      <div id="examResultDetails" class="space-y-2.5"></div>
    </div>
  </div>
</section>
`;
})();
