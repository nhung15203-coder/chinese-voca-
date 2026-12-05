/**
 * Auto-mounted HTML template for #mountAiChatView (Giao tiếp với AI - AI 会话练习)
 */
(function () {
  'use strict';
  const el = document.getElementById('mountAiChatView');
  if (!el) return;

  el.outerHTML = `
        <!-- 7. VIEW: GIAO TIẾP VỚI AI (AI CONVERSATION PARTNER) -->
        <div id="viewAiChat" class="hidden max-w-5xl mx-auto space-y-5">

          <!-- Thanh điều hướng & chọn chủ đề -->
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <button onclick="App.navigateTo('dashboard')"
                class="px-4 py-2 bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200 hover:border-rose-300 font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-2 cursor-pointer">
                <i data-lucide="arrow-left" class="w-4 h-4"></i>
                <span>Quay lại</span>
              </button>
              <div>
                <h2 class="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
                  <span class="w-7 h-7 rounded-lg bg-gradient-to-tr from-sky-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
                    <i data-lucide="bot" class="w-4 h-4"></i>
                  </span>
                  <span>Giao tiếp với AI (AI 会话)</span>
                </h2>
                <p id="aiChatPartnerMeta" class="text-[11px] text-slate-500 font-semibold">Bạn đồng hành: Tiểu Mỹ (小美) • HSK 1</p>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <label class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer">
                <input type="checkbox" id="aiChatAutoSpeak" checked class="rounded text-indigo-600">
                <span>Tự động đọc</span>
              </label>
              <label class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer">
                <input type="checkbox" id="aiChatShowPinyin" checked onchange="App.toggleAiChatPinyin()" class="rounded text-indigo-600">
                <span>Hiện Pinyin</span>
              </label>
              <button onclick="App.saveAiChatSession()"
                class="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer">
                <i data-lucide="bookmark-plus" class="w-3.5 h-3.5"></i>
                <span>Lưu hội thoại</span>
              </button>
              <button onclick="App.resetAiChatScenario()"
                class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition flex items-center gap-1 cursor-pointer">
                <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
                <span>Làm mới</span>
              </button>
            </div>
          </div>

          <!-- Chọn tình huống giao tiếp (HSK 1 - HSK 4) -->
          <div id="aiChatScenarioBar" class="flex flex-wrap items-center gap-2">
            <!-- Render tự động bằng JS -->
          </div>

          <!-- Khung hội thoại chính -->
          <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div id="aiChatMessages" class="p-4 sm:p-6 space-y-4 h-[400px] sm:h-[440px] overflow-y-auto bg-slate-50/50">
              <!-- Tin nhắn AI & Học sinh -->
            </div>

            <!-- Gợi ý trả lời nhanh -->
            <div class="px-4 sm:px-6 py-3 bg-indigo-50/60 border-t border-indigo-100 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold text-indigo-800 uppercase tracking-wider flex items-center gap-1">
                  <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                  Gợi ý câu trả lời (bấm để gửi nhanh):
                </span>
              </div>
              <div id="aiChatSuggestions" class="flex flex-wrap gap-2">
                <!-- Chips render bằng JS -->
              </div>
            </div>

            <!-- Thanh nhập chữ hoặc nói bằng Micro -->
            <form onsubmit="event.preventDefault(); App.sendAiChatMessage();" class="p-3 sm:p-4 bg-white border-t border-slate-200 flex items-center gap-2">
              <button type="button" id="aiChatMicBtn" onclick="App.toggleAiChatVoiceInput()"
                class="p-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition shrink-0 cursor-pointer"
                title="Nói tiếng Trung bằng Micro">
                <i data-lucide="mic" class="w-5 h-5"></i>
              </button>
              <input
                type="text"
                id="aiChatInput"
                autocomplete="off"
                placeholder="Nhập chữ Hán hoặc Pinyin để trò chuyện với AI..."
                class="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              >
              <button type="submit"
                class="px-5 py-3 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-sm transition flex items-center gap-1.5 shrink-0 cursor-pointer">
                <span>Gửi</span>
                <i data-lucide="send" class="w-4 h-4"></i>
              </button>
            </form>
          </div>
        </div>
  `;
})();
