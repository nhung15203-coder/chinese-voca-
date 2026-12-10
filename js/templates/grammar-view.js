/**
 * HTML Template for Grammar Cards View (#viewGrammar).
 * Auto-mounts into #mountGrammarView when loaded.
 */
(function mountGrammarViewTemplate() {
  const mount = document.getElementById('mountGrammarView');
  if (!mount) return;

  mount.innerHTML = `
<section id="viewGrammar" class="hidden space-y-5">
  <div class="bg-white/90 backdrop-blur border border-amber-100 rounded-2xl p-4 sm:p-5 shadow-sm">
    <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div class="flex items-center gap-3">
        <button onclick="App.navigateTo('dashboard')" class="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition cursor-pointer" title="Quay lại bảng điều khiển">
          <i data-lucide="arrow-left" class="w-5 h-5"></i>
        </button>
        <div>
          <div class="flex items-center gap-2 flex-wrap">
            <h2 class="text-lg sm:text-xl font-extrabold text-slate-800">Thẻ học Ngữ pháp HSK 1–6</h2>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">90 cấu trúc chuẩn</span>
          </div>
          <p class="text-xs sm:text-sm text-slate-500 mt-0.5">Công thức, cách dùng, ví dụ phát âm chuẩn và bài tập nhanh cho từng điểm ngữ pháp</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <div class="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5 text-xs font-bold text-amber-800">
          <i data-lucide="award" class="w-4 h-4 text-amber-600"></i>
          <span>Đã thuộc: <span id="grammarMasteredCount">0</span>/<span id="grammarTotalCount">90</span></span>
        </div>
        <div class="inline-flex rounded-xl bg-slate-100 p-1">
          <button id="grammarModeFlipBtn" onclick="App.setGrammarViewMode('flip')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-amber-700 shadow-sm transition cursor-pointer">
            Thẻ lật 3D
          </button>
          <button id="grammarModeListBtn" onclick="App.setGrammarViewMode('list')" class="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-800 transition cursor-pointer">
            Danh sách tra cứu
          </button>
        </div>
        <button onclick="App.saveGrammarProgress()" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition cursor-pointer">
          <i data-lucide="save" class="w-4 h-4"></i>
          <span>Lưu tiến độ</span>
        </button>
      </div>
    </div>

    <div class="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-3 pt-4 border-t border-slate-100">
      <div id="grammarLevelFilters" class="flex flex-wrap items-center gap-1.5">
        <button data-level="all" onclick="App.filterGrammarCards('all')" class="grammar-lvl-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-600 text-white shadow-sm transition cursor-pointer">Tất cả</button>
        <button data-level="HSK 1" onclick="App.filterGrammarCards('HSK 1')" class="grammar-lvl-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition cursor-pointer">HSK 1</button>
        <button data-level="HSK 2" onclick="App.filterGrammarCards('HSK 2')" class="grammar-lvl-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition cursor-pointer">HSK 2</button>
        <button data-level="HSK 3" onclick="App.filterGrammarCards('HSK 3')" class="grammar-lvl-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition cursor-pointer">HSK 3</button>
        <button data-level="HSK 4" onclick="App.filterGrammarCards('HSK 4')" class="grammar-lvl-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition cursor-pointer">HSK 4</button>
        <button data-level="HSK 5" onclick="App.filterGrammarCards('HSK 5')" class="grammar-lvl-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition cursor-pointer">HSK 5</button>
        <button data-level="HSK 6" onclick="App.filterGrammarCards('HSK 6')" class="grammar-lvl-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition cursor-pointer">HSK 6</button>
      </div>

      <div class="relative w-full md:w-72">
        <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"></i>
        <input id="grammarSearchInput" type="text" oninput="App.filterGrammarCards()" placeholder="Tìm công thức, từ khóa, nghĩa..." class="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-slate-50/70" />
      </div>
    </div>
  </div>

  <!-- Empty State -->
  <div id="grammarEmptyState" class="hidden bg-white rounded-2xl border border-slate-200 p-10 text-center">
    <i data-lucide="book-x" class="w-10 h-10 text-slate-300 mx-auto mb-2"></i>
    <p class="text-sm font-semibold text-slate-600">Không tìm thấy điểm ngữ pháp phù hợp.</p>
    <button onclick="document.getElementById('grammarSearchInput').value=''; App.filterGrammarCards('all');" class="mt-3 px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 transition cursor-pointer">Xem tất cả ngữ pháp</button>
  </div>

  <!-- 3D Flip Card Pane -->
  <div id="grammarFlashcardPane" class="space-y-4">
    <div class="flex items-center justify-between text-xs sm:text-sm text-slate-500 px-1">
      <span id="grammarCardCounter" class="font-bold text-slate-700">Thẻ 1 / 90</span>
      <span>Nhấn vào thẻ để lật xem giải thích &amp; ví dụ</span>
    </div>

    <div class="w-full max-w-3xl mx-auto" style="perspective: 1200px;">
      <div id="grammarCardInner" onclick="App.flipGrammarCard()" class="relative w-full min-h-[370px] transition-transform duration-500 cursor-pointer" style="transform-style: preserve-3d;">
        <!-- Front Face -->
        <div id="grammarCardFront" class="absolute inset-0 bg-gradient-to-br from-white via-amber-50/40 to-orange-50/60 border-2 border-amber-200 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between" style="backface-visibility: hidden;">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span id="grammarFrontLevel" class="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-600 text-white">HSK 1</span>
              <span id="grammarFrontCategory" class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">Phó từ</span>
            </div>
            <span id="grammarMasteredBadge" class="hidden px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">Đã thuộc</span>
          </div>

          <div class="text-center my-auto py-4 space-y-4">
            <h3 id="grammarFrontTitle" class="text-xl sm:text-2xl font-extrabold text-slate-800">Câu chữ 是 (shì)</h3>
            <div class="inline-block px-5 py-3 rounded-2xl bg-white border border-amber-200 shadow-sm">
              <p id="grammarFrontFormula" class="text-lg sm:text-2xl font-bold text-amber-700 tracking-wide">A + 是 + B</p>
            </div>
            <p class="text-xs text-slate-400">Chạm để lật thẻ xem cách dùng, lưu ý &amp; ví dụ</p>
          </div>

          <div class="flex items-center justify-between text-xs text-slate-400 border-t border-amber-100 pt-3">
            <span>Mặt trước: Cấu trúc</span>
            <span class="inline-flex items-center gap-1 text-amber-700 font-semibold"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i> Lật thẻ</span>
          </div>
        </div>

        <!-- Back Face -->
        <div id="grammarCardBack" class="bg-white border-2 border-amber-300 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between min-h-[370px]" style="backface-visibility: hidden; transform: rotateY(180deg);">
          <div class="space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div>
                <span id="grammarBackLevel" class="text-xs font-extrabold text-amber-600 uppercase">HSK 1</span>
                <h3 id="grammarBackTitle" class="text-lg sm:text-xl font-extrabold text-slate-800">Câu chữ 是</h3>
              </div>
              <span class="text-xs text-slate-400 inline-flex items-center gap-1"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i> Lật lại</span>
            </div>

            <div class="bg-amber-50/70 border border-amber-100 rounded-2xl p-3.5 space-y-1.5">
              <p class="text-xs font-bold uppercase tracking-wide text-amber-700">Cách dùng</p>
              <p id="grammarBackUsage" class="text-sm text-slate-700 leading-relaxed"></p>
              <p id="grammarBackNote" class="text-xs text-rose-700 font-medium pt-1"></p>
            </div>

            <div class="space-y-2">
              <p class="text-xs font-bold uppercase tracking-wide text-slate-500">Ví dụ minh họa</p>
              <div id="grammarBackExamples" class="space-y-2"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Card Controls -->
    <div class="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-3 pt-2">
      <div class="flex items-center gap-2">
        <button onclick="App.prevGrammarCard()" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold shadow-sm transition cursor-pointer">
          <i data-lucide="chevron-left" class="w-4 h-4"></i>
          <span>Trước</span>
        </button>
        <button onclick="App.flipGrammarCard()" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 text-sm font-bold transition cursor-pointer">
          <i data-lucide="refresh-cw" class="w-4 h-4"></i>
          <span>Lật thẻ</span>
        </button>
        <button onclick="App.nextGrammarCard()" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold shadow-sm transition cursor-pointer">
          <span>Tiếp</span>
          <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </button>
      </div>

      <button id="grammarMarkMasteredBtn" onclick="App.markGrammarMastered()" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition cursor-pointer">
        <i data-lucide="check-circle-2" class="w-4 h-4"></i>
        <span>Đánh dấu đã thuộc</span>
      </button>
    </div>

    <!-- Inline Mini Quiz -->
    <div id="grammarMiniQuiz" class="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
      <div class="flex items-center justify-between gap-2">
        <span class="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-indigo-600">
          <i data-lucide="sparkles" class="w-4 h-4"></i> Bài tập nhanh
        </span>
        <span id="grammarQuizStatus" class="text-xs font-semibold text-slate-400">Chọn đáp án đúng</span>
      </div>
      <p id="grammarQuizPrompt" class="text-sm sm:text-base font-bold text-slate-800"></p>
      <div id="grammarQuizOptions" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"></div>
      <div id="grammarQuizFeedback" class="hidden text-xs sm:text-sm font-medium rounded-xl p-3"></div>
    </div>
  </div>

  <!-- Reference List Pane -->
  <div id="grammarListPane" class="hidden grid grid-cols-1 md:grid-cols-2 gap-4"></div>
</section>
`;
})();
