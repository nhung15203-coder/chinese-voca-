/**
 * Auto-mounted HTML template for dictation-view (Compact No-Scroll 2-Column Layout)
 */
(function () {
  'use strict';
  const el = document.getElementById('mountDictationView');
  if (el) {
    el.outerHTML = `
    <!-- 3.5. VIEW: CHẾ ĐỘ 5 - LUYỆN NGHE CHÉP & LUYỆN NÓI (DICTATION & SPEAKING) -->
    <div id="viewDictation" class="hidden w-full space-y-4">

      <!-- Thanh điều hướng gọn trên cùng -->
      <div class="flex flex-wrap items-center justify-between gap-2">
        <button onclick="App.navigateTo('dashboard')" class="px-3.5 py-1.5 bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200 hover:border-rose-300 font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer">
          <i data-lucide="arrow-left" class="w-4 h-4"></i>
          <span>Quay lại tổng quan</span>
        </button>

        <div class="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span id="dictExerciseLevelBadge" class="px-2.5 py-1 rounded-lg font-black bg-indigo-50 text-indigo-700 border border-indigo-200">HSK 1</span>
          <span id="dictExerciseTopicBadge" class="px-2.5 py-1 rounded-lg font-bold bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
            <span id="dictExerciseTopicText">Chào hỏi & Giao tiếp</span>
          </span>
          <span id="dictSessionStatsBadge" class="hidden px-2.5 py-1 rounded-lg font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Đã làm: 0 • TB: 0%</span>
          <span id="dictationCounter" class="text-slate-600 font-bold bg-white px-3 py-1 rounded-lg border border-slate-200">
            Câu <span id="dictCurrentIndex" class="text-rose-600 font-extrabold">1</span> / <span id="dictTotalCount">10</span>
          </span>
        </div>
      </div>

      <!-- BỐ CỤC 2 CỘT GỌN GÀNG VỪA MÀN HÌNH -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">

        <!-- CỘT TRÁI (4/12): TÙY CHỌN + ÂM THANH GỌN -->
        <div class="lg:col-span-4 space-y-4">

          <!-- Card 1: Tùy chọn luyện tập -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="font-extrabold text-slate-800 text-xs flex items-center gap-1.5">
                <i data-lucide="sliders-horizontal" class="w-3.5 h-3.5 text-rose-600"></i>
                <span>Tùy chọn luyện tập</span>
              </h3>
              <span id="dictationCountBadge" class="text-[11px] bg-amber-50 text-amber-700 border border-amber-200 font-bold px-2 py-0.5 rounded-full">28 câu</span>
            </div>

            <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button id="dictModeHanziBtn" onclick="App.setDictationMode('hanzi')" class="flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all bg-white text-indigo-700 shadow-xs cursor-pointer">Chữ Hán</button>
              <button id="dictModePinyinBtn" onclick="App.setDictationMode('pinyin')" class="flex-1 py-1.5 text-xs font-semibold text-slate-600 rounded-lg transition-all hover:text-slate-900 cursor-pointer">Pinyin</button>
              <button id="dictModeSpeakBtn" onclick="App.setDictationMode('speaking')" class="flex-1 py-1.5 text-xs font-semibold text-slate-600 rounded-lg transition-all hover:text-slate-900 flex items-center justify-center gap-1 cursor-pointer">
                <i data-lucide="mic" class="w-3 h-3 text-rose-500"></i>
                <span>Nói lại</span>
              </button>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <select id="dictFilterLevel" onchange="App.handleDictationFilterChange()" class="w-full bg-slate-50 border border-slate-200 text-slate-800 font-bold text-xs rounded-xl px-2.5 py-2 focus:ring-2 focus:ring-amber-400">
                <option value="Tất cả">HSK 1 - 6</option>
                <option value="HSK 1">HSK 1</option>
                <option value="HSK 2">HSK 2</option>
                <option value="HSK 3">HSK 3</option>
                <option value="HSK 4">HSK 4</option>
                <option value="HSK 5">HSK 5</option>
                <option value="HSK 6">HSK 6</option>
              </select>
              <select id="dictFilterTopic" onchange="App.handleDictationFilterChange()" class="w-full bg-slate-50 border border-slate-200 text-slate-800 font-bold text-xs rounded-xl px-2.5 py-2 focus:ring-2 focus:ring-amber-400">
                <option value="all">Tất cả chủ đề</option>
                <option value="daily">Giao tiếp</option>
                <option value="food">Ẩm thực</option>
                <option value="school">Học tập</option>
                <option value="travel">Du lịch</option>
                <option value="family">Gia đình</option>
                <option value="work">Công việc</option>
              </select>
            </div>
          </div>

          <!-- Card 2: Trình phát âm thanh gọn -->
          <div class="bg-gradient-to-br from-amber-50 to-orange-50/70 rounded-2xl p-4 border border-amber-200 space-y-3">
            <div class="flex items-center gap-3">
              <button id="dictPlayBtn" onclick="App.playCurrentDictationAudio()" class="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white flex items-center justify-center shadow-md shadow-amber-200 hover:scale-105 transition-all cursor-pointer shrink-0" title="Nghe phát âm chuẩn (F2)">
                <i id="dictPlayIcon" data-lucide="volume-2" class="w-5 h-5"></i>
              </button>
              <div class="min-w-0 flex-1">
                <p id="dictAudioStatusText" class="text-xs font-bold text-slate-700 truncate">Bấm loa để nghe câu mẫu</p>
                <p class="text-[11px] text-slate-500">Đã nghe: <span id="dictPlayCount" class="font-extrabold text-amber-700">0</span> lần • Phím <code class="bg-white px-1 rounded border border-amber-200">F2</code></p>
              </div>
            </div>

            <div class="grid grid-cols-4 gap-1 bg-white/90 p-1 rounded-xl border border-amber-200">
              <button onclick="App.setDictationSpeed(0.5)" id="dictSpeedBtn_0_5" class="dict-speed-btn py-1 text-[11px] font-bold rounded-lg transition text-slate-600 hover:text-slate-900 cursor-pointer">0.5x</button>
              <button onclick="App.setDictationSpeed(0.75)" id="dictSpeedBtn_0_75" class="dict-speed-btn py-1 text-[11px] font-bold rounded-lg transition text-slate-600 hover:text-slate-900 cursor-pointer">0.75x</button>
              <button onclick="App.setDictationSpeed(1.0)" id="dictSpeedBtn_1_0" class="dict-speed-btn py-1 text-[11px] font-bold rounded-lg transition bg-amber-600 text-white shadow-xs cursor-pointer">1.0x</button>
              <button onclick="App.setDictationSpeed(1.25)" id="dictSpeedBtn_1_25" class="dict-speed-btn py-1 text-[11px] font-bold rounded-lg transition text-slate-600 hover:text-slate-900 cursor-pointer">1.25x</button>
            </div>
          </div>

          <!-- BÀN PHÍM ẢO PINYIN (CHỈ HIỆN KHI CHỌN CHẾ ĐỘ PINYIN) -->
          <div id="dictVirtualKeyboard" class="hidden bg-white rounded-2xl p-3.5 border border-slate-200 shadow-sm space-y-2">
            <span class="flex items-center gap-1.5 text-[11px] text-slate-600 font-bold">
              <i data-lucide="keyboard" class="w-3.5 h-3.5 text-amber-600"></i> Chèn ký tự Pinyin:
            </span>
            <div id="dictVirtualKeysContainer" class="flex flex-wrap gap-1.5"></div>
          </div>
        </div>

        <!-- CỘT PHẢI (8/12): KHUNG LÀM BÀI CHÍNH & KẾT QUẢ -->
        <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">

          <!-- KHUNG 1: GÕ CHỮ HÁN / PINYIN -->
          <div id="dictWritingContainer" class="space-y-3.5">
            <div class="flex items-center justify-between gap-2">
              <label for="dictAnswerInput" class="block text-sm font-extrabold text-slate-800" id="dictInputLabel">
                Gõ lại câu chữ Hán bạn vừa nghe được:
              </label>
              <span id="dictInputModeHint" class="text-xs text-slate-400 italic">Nhập chữ Hán tương ứng</span>
            </div>

            <textarea
              id="dictAnswerInput"
              rows="3"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
              spellcheck="false"
              placeholder="Lắng nghe âm thanh bên trái và gõ câu trả lời của bạn vào đây..."
              class="w-full px-4 py-3 text-base font-bold text-slate-900 bg-slate-50 border-2 border-slate-200 rounded-2xl transition focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-100 placeholder:text-slate-400 placeholder:font-normal resize-none"
            ></textarea>

            <div class="flex flex-wrap items-center gap-3">
              <button id="dictCheckBtn" onclick="App.checkDictationAnswer()" class="flex-1 py-3 px-5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-extrabold text-sm rounded-xl shadow-md shadow-amber-200 transition flex items-center justify-center gap-2 cursor-pointer">
                <span>Kiểm tra đáp án</span>
                <i data-lucide="check-circle" class="w-4 h-4"></i>
              </button>

              <button id="dictSkipBtn" onclick="App.skipCurrentDictation()" class="py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition cursor-pointer">
                Xem đáp án & bỏ qua
              </button>
            </div>
          </div>

          <!-- KHUNG 2: LUYỆN NÓI LẠI (SPEAKING GỌN GÀNG) -->
          <div id="dictSpeakingContainer" class="hidden space-y-3.5">

            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
                Đọc to câu mẫu dưới đây
              </span>

              <span id="micPermissionReadyBadge" class="hidden inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Micro đã sẵn sàng</span>
              </span>

              <div id="micPermissionActionBox" class="flex items-center gap-2">
                <button id="btnGrantMicInline" type="button" onclick="App.requestMicDirectInline()" class="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] rounded-full shadow-xs transition flex items-center gap-1 cursor-pointer">
                  <i data-lucide="mic" class="w-3 h-3"></i>
                  <span>Cấp quyền Micro ngay</span>
                </button>
                <button id="micDeniedInlineHint" type="button" onclick="App.showMicPermissionModal()" class="hidden px-3 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-[11px] rounded-full transition flex items-center gap-1 cursor-pointer">
                  <i data-lucide="shield-alert" class="w-3 h-3 text-amber-600"></i>
                  <span>Micro bị chặn • Xem hướng dẫn</span>
                </button>
              </div>
            </div>

            <!-- Câu mẫu chữ Hán gọn -->
            <div class="tianzige-box bg-gradient-to-br from-rose-50/70 via-amber-50/40 to-white p-4 rounded-2xl border border-rose-200 text-center space-y-1">
              <div id="dictSpeakTargetHanzi" class="chinese-text text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-wide">
                你好！很高兴认识你。
              </div>
              <div id="dictSpeakTargetPinyin" class="text-sm font-extrabold text-indigo-700">
                nǐ hǎo ! hěn gāo xìng rèn shí nǐ .
              </div>
              <div id="dictSpeakTargetMeaning" class="text-xs text-slate-500 italic">
                Xin chào! Rất vui được làm quen với bạn.
              </div>
            </div>

            <!-- Thanh thu âm gọn -->
            <div class="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0 flex-1">
                <button id="dictMicBtn" onclick="App.toggleSpeakingRecording()" class="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 hover:from-rose-700 hover:to-pink-600 text-white flex items-center justify-center shadow-md shadow-rose-200 hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0" title="Nhấp để ghi âm / dừng">
                  <i id="dictMicIcon" data-lucide="mic" class="w-5 h-5"></i>
                </button>
                <div class="min-w-0">
                  <p id="dictMicStatusText" class="text-xs font-bold text-slate-800 truncate">Nhấp Micro và đọc to câu tiếng Trung</p>
                  <p id="dictMicSubHint" class="text-[11px] text-slate-500 truncate">Bấm lại nút Micro sau khi đọc xong để chấm điểm & nghe lại</p>
                </div>
              </div>

              <button id="dictPlayMyVoiceBtn" onclick="App.playRecordedStudentVoice()" class="hidden px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl border border-rose-200 transition flex items-center gap-1.5 cursor-pointer shrink-0">
                <i data-lucide="play" class="w-3.5 h-3.5 text-rose-600"></i>
                <span>Nghe lại giọng tôi</span>
              </button>
            </div>

            <div id="dictLiveTranscriptBox" class="hidden bg-white rounded-xl px-4 py-2.5 border border-rose-200 flex items-center gap-2 text-xs">
              <span class="font-bold text-rose-600 uppercase shrink-0">Nhận diện:</span>
              <span id="dictLiveTranscriptText" class="font-bold text-slate-900 font-mono truncate">...</span>
            </div>
          </div>

          <!-- KHUNG KẾT QUẢ GỌN -->
          <div id="dictResultCard" class="hidden rounded-2xl border-2 p-4 space-y-3 transition-all duration-300">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <div id="dictScoreBadge" class="text-lg font-black px-3 py-1 rounded-xl text-white bg-emerald-600 shadow-xs">100%</div>
                <div>
                  <h4 id="dictFeedbackTitle" class="font-extrabold text-slate-900 text-sm">Xuất sắc!</h4>
                  <p id="dictFeedbackSub" class="text-xs text-slate-500">Bạn đã hoàn thành chính xác.</p>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <button id="dictResultMyVoiceBtn" onclick="App.playRecordedStudentVoice()" class="hidden px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl border border-rose-200 transition flex items-center gap-1.5 cursor-pointer">
                  <i data-lucide="play" class="w-3.5 h-3.5"></i>
                  <span>Giọng của tôi</span>
                </button>
                <button onclick="App.nextDictationExercise()" class="py-2 px-4 bg-slate-900 hover:bg-amber-600 text-white font-extrabold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5 cursor-pointer">
                  <span>Câu tiếp theo</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>
              </div>
            </div>

            <div class="bg-white/90 rounded-xl p-3 border border-slate-200/80 space-y-1.5 text-xs">
              <div id="dictDiffContent" class="text-sm leading-relaxed font-bold font-mono"></div>
              <div class="pt-1.5 border-t border-slate-100 flex flex-wrap gap-x-5 gap-y-1">
                <span><strong class="text-slate-500">Chữ Hán:</strong> <span id="dictStandardHanzi" class="font-extrabold text-slate-900 chinese-text text-sm"></span></span>
                <span><strong class="text-slate-500">Pinyin:</strong> <span id="dictStandardPinyin" class="font-bold text-indigo-700"></span></span>
                <span><strong class="text-slate-500">Nghĩa:</strong> <span id="dictStandardMeaning" class="text-slate-700 italic"></span></span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
`;
  }
})();
