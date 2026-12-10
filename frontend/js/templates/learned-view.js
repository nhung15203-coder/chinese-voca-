/**
 * Auto-mounted HTML template for Learned Content View (#viewLearnedContent).
 */
(function mountLearnedViewTemplate() {
  const mount = document.getElementById('mountLearnedView');
  if (!mount) return;

  mount.outerHTML = `
        <!-- 6. VIEW: KHO NỘI DUNG ĐÃ HỌC CỦA HỌC SINH -->
        <div id="viewLearnedContent" class="hidden space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 class="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                <i data-lucide="folder-check" class="w-6 h-6 text-indigo-600"></i>
                Kho nội dung đã học của học sinh
              </h2>
              <p class="text-xs text-slate-500 mt-1">Lưu trữ toàn bộ từ vựng đã học (HSK 1 - HSK 6) và nhật ký từng buổi luyện tập.</p>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="App.exportLearnedContentCSV()"
                class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5 cursor-pointer">
                <i data-lucide="download" class="w-4 h-4"></i>
                <span>Xuất file đã học (CSV)</span>
              </button>
            </div>
          </div>

          <!-- Thống kê tổng quan nội dung đã học -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
              <span class="text-[11px] font-semibold text-slate-400 uppercase block">Từ đã chạm tới</span>
              <span id="learnedTotalWordsCount" class="text-2xl font-black text-indigo-700">0 từ</span>
            </div>
            <div class="bg-white rounded-2xl p-4 border border-emerald-200 bg-emerald-50/40 shadow-2xs">
              <span class="text-[11px] font-semibold text-emerald-700 uppercase block">Từ đã thuộc vững</span>
              <span id="learnedMasteredCount" class="text-2xl font-black text-emerald-700">0 từ</span>
            </div>
            <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
              <span class="text-[11px] font-semibold text-slate-400 uppercase block">Buổi học đã lưu</span>
              <span id="learnedSessionsCount" class="text-2xl font-black text-slate-800">0 buổi</span>
            </div>
            <div class="bg-white rounded-2xl p-4 border border-amber-200 bg-amber-50/40 shadow-2xs">
              <span class="text-[11px] font-semibold text-amber-700 uppercase block">Độ chính xác TB</span>
              <span id="learnedAvgAccuracy" class="text-2xl font-black text-amber-700">0%</span>
            </div>
          </div>

          <!-- Thanh chuyển Tab & Bộ lọc -->
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div class="inline-flex bg-slate-100 p-1 rounded-2xl border border-slate-200 w-fit">
              <button id="learnedTabWordsBtn" onclick="App.setLearnedTab('words')" class="px-4 py-2 rounded-xl text-xs font-extrabold bg-white text-indigo-700 shadow-xs cursor-pointer">
                Từ vựng đã học
              </button>
              <button id="learnedTabSessionsBtn" onclick="App.setLearnedTab('sessions')" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer">
                Nhật ký buổi học
              </button>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <select id="learnedFilterSet" onchange="App.renderLearnedContent()" class="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700">
                <option value="all">Tất cả bộ từ (HSK 1 - HSK 6)</option>
              </select>
              <select id="learnedFilterStatus" onchange="App.renderLearnedContent()" class="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700">
                <option value="all">Tất cả trạng thái</option>
                <option value="mastered">Đã thuộc vững</option>
                <option value="learning">Đang học</option>
                <option value="review">Cần ôn lại</option>
              </select>
            </div>
          </div>

          <!-- Tab 1: Bảng từ vựng đã học -->
          <div id="learnedWordsPane" class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-340px)]">
              <table class="w-full text-left border-collapse text-xs">
                <thead class="sticky top-0 z-10 bg-slate-50 shadow-[0_1px_0_0_#e2e8f0]">
                  <tr class="text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                    <th class="p-3.5">Chữ Hán</th>
                    <th class="p-3.5">Pinyin chuẩn</th>
                    <th class="p-3.5">Nghĩa tiếng Việt</th>
                    <th class="p-3.5 text-center">Trạng thái</th>
                    <th class="p-3.5 text-center">Đúng / Sai</th>
                    <th class="p-3.5 text-right">Nghe</th>
                  </tr>
                </thead>
                <tbody id="learnedWordsTableBody" class="divide-y divide-slate-100 text-slate-700"></tbody>
              </table>
            </div>
          </div>

          <!-- Tab 2: Nhật ký chi tiết các buổi học -->
          <div id="learnedSessionsPane" class="hidden space-y-3">
            <div id="learnedSessionsList" class="space-y-3"></div>
          </div>
        </div>
`;
})();
