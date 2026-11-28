/**
 * Quiz, Review Notebook, Virtual Keyboard & Result Sharing Feature
 */
(function (root) {
  'use strict';
  root.AppState = root.AppState || {
    currentView: 'dashboard',
    activeVocabSet: null,
    activeStudent: null,
    isTeacherAuthenticated: false,
    isTeacherPreviewMode: false
  };
  root.AppRegistry = root.AppRegistry || {};
  const AppState = root.AppState;
  const R = root.AppRegistry;

  let quizMode = 'pinyin'; // 'pinyin' | 'hanzi' | 'mixed'
  let quizQueue = [];
  let quizIndex = 0;
  let quizStartTime = 0;
  let quizTimerInterval = null;
  let quizResults = {
    total: 0,
    correct: 0,
    wrong: 0,
    correctWords: [],
    wrongWords: [],
    durationSec: 0
  };
  let currentRetryCount = 0;
  let isCurrentAnswerChecked = false;

  function notify(msg, type = 'info') {
    if (typeof R.showToast === 'function') {
      R.showToast(msg, type);
    } else {
      alert(msg);
    }
  }

  function startQuiz(mode = 'pinyin', reviewOnly = false) {
    if (!AppState.activeVocabSet || AppState.activeVocabSet.words.length === 0) {
      notify('Bộ từ vựng hiện tại chưa có từ nào. Giáo viên hãy thêm từ trước nhé!', 'warning');
      return;
    }

    quizMode = mode;
    const settings = DataStore.getSettings();

    // Xây dựng hàng đợi câu hỏi thích ứng (Adaptive Spaced Repetition Queue)
    quizQueue = SRSEngine.buildAdaptiveQuizQueue(
      AppState.activeVocabSet.words,
      AppState.activeStudent.wordStats || {},
      {
        count: settings.questionCount,
        randomize: settings.randomOrder,
        reviewOnly: reviewOnly
      }
    );

    if (quizQueue.length === 0) {
      if (reviewOnly) {
        notify('Chúc mừng! Hiện tại bạn không có từ nào cần ôn tập trong bộ này!', 'success');
      } else {
        notify('Không có từ vựng nào để kiểm tra.', 'warning');
      }
      return;
    }

    quizIndex = 0;
    quizStartTime = Date.now();
    quizResults = {
      total: quizQueue.length,
      correct: 0,
      wrong: 0,
      correctWords: [],
      wrongWords: [],
      durationSec: 0
    };

    R.navigateTo('quiz');
    renderCurrentQuizQuestion();
  }

  function renderCurrentQuizQuestion() {
    if (quizIndex >= quizQueue.length) {
      finishQuiz();
      return;
    }

    const currentItem = quizQueue[quizIndex];
    isCurrentAnswerChecked = false;
    currentRetryCount = 0;

    // Cập nhật Header & Tiến trình
    const currentNumEl = document.getElementById('quizCurrentNum');
    const totalNumEl = document.getElementById('quizTotalNum');
    const progressBar = document.getElementById('quizProgressBar');
    const modeBadge = document.getElementById('quizModeBadge');

    if (currentNumEl) currentNumEl.textContent = quizIndex + 1;
    if (totalNumEl) totalNumEl.textContent = quizQueue.length;
    if (progressBar) progressBar.style.width = `${((quizIndex) / quizQueue.length) * 100}%`;

    const modeTitles = {
      pinyin: 'Kiểm tra Pinyin ⭐',
      hanzi: 'Kiểm tra Chữ Hán',
      mixed: 'Kiểm tra Tổng hợp'
    };
    if (modeBadge) modeBadge.textContent = modeTitles[quizMode] || 'Kiểm tra';

    // Xác định kiểu câu hỏi thực tế (đặc biệt trong chế độ tổng hợp)
    let actualType = 'viet_to_pinyin';
    if (quizMode === 'pinyin') {
      actualType = 'viet_to_pinyin';
    } else if (quizMode === 'hanzi') {
      actualType = 'viet_to_hanzi';
    } else if (quizMode === 'mixed') {
      const types = ['viet_to_pinyin', 'hanzi_to_meaning', 'viet_to_hanzi', 'hanzi_to_pinyin'];
      actualType = types[quizIndex % types.length];
    }
    currentItem._actualType = actualType;

    // Thiết lập hiển thị câu hỏi dựa trên kiểu
    const hintEl = document.getElementById('quizQuestionTypeHint');
    const mainEl = document.getElementById('quizQuestionMain');
    const contextEl = document.getElementById('quizQuestionContext');
    const input = document.getElementById('quizAnswerInput');
    const inputLabel = document.getElementById('quizInputLabel');
    const checkBtn = document.getElementById('quizCheckBtn');
    const feedbackBox = document.getElementById('quizFeedbackBox');

    // Ẩn feedback của câu trước
    if (feedbackBox) feedbackBox.classList.add('hidden');
    if (input) {
      input.value = '';
      input.className = 'quiz-input w-full px-5 py-4 text-lg font-bold text-slate-800 bg-slate-50 border-2 border-slate-200 rounded-2xl transition placeholder:text-slate-400 placeholder:font-normal';
      input.disabled = false;
      input.focus();
    }
    if (checkBtn) {
      checkBtn.classList.remove('hidden');
    }

    if (actualType === 'viet_to_pinyin') {
      hintEl.innerHTML = '<span class="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-100 font-bold">Nghĩa tiếng Việt → Nhập Pinyin chuẩn</span>';
      mainEl.textContent = currentItem.meaning;
      inputLabel.textContent = 'Nhập Pinyin bằng bàn phím (có dấu hoặc số thanh):';
      input.placeholder = 'Ví dụ: lǎoshī (hoặc gõ số: lao3shi1)...';
    } else if (actualType === 'viet_to_hanzi') {
      hintEl.innerHTML = '<span class="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-100 font-bold">Nghĩa tiếng Việt → Nhập Chữ Hán (汉字)</span>';
      mainEl.textContent = currentItem.meaning;
      inputLabel.textContent = 'Gõ chữ Hán tương ứng:';
      input.placeholder = 'Gõ chữ Hán...';
    } else if (actualType === 'hanzi_to_pinyin') {
      hintEl.innerHTML = '<span class="bg-purple-50 text-purple-700 px-3 py-1 rounded-full border border-purple-100 font-bold">Chữ Hán → Nhập Pinyin chuẩn</span>';
      mainEl.innerHTML = `<span class="chinese-text text-5xl text-indigo-700 font-extrabold">${currentItem.hanzi}</span>`;
      inputLabel.textContent = 'Nhập Pinyin của chữ Hán trên:';
      input.placeholder = 'Ví dụ: xuéxí...';
    } else if (actualType === 'hanzi_to_meaning') {
      hintEl.innerHTML = '<span class="bg-amber-50 text-amber-700 px-3 py-1 rounded-full border border-amber-100 font-bold">Chữ Hán → Nhập Nghĩa tiếng Việt</span>';
      mainEl.innerHTML = `<span class="chinese-text text-5xl text-amber-700 font-extrabold">${currentItem.hanzi}</span>`;
      inputLabel.textContent = 'Nhập nghĩa tiếng Việt của từ:';
      input.placeholder = 'Ví dụ: Giáo viên...';
    }

    // Hiển thị câu ví dụ gợi ý ngữ cảnh nếu có
    if (currentItem.example && currentItem.example.trim()) {
      contextEl.textContent = `Gợi ý ngữ cảnh: ${currentItem.example}`;
      contextEl.classList.remove('hidden');
    } else {
      contextEl.classList.add('hidden');
    }

    // Cập nhật chỉ báo nghiêm ngặt dấu thanh
    const settings = DataStore.getSettings();
    const strictInd = document.getElementById('toneStrictIndicator');
    if (strictInd) {
      strictInd.textContent = settings.isStrictTone
        ? 'Chấm nghiêm ngặt dấu thanh'
        : 'Chấm linh hoạt dấu thanh';
    }

    // Phát âm gợi ý nếu cài đặt bật và là câu hỏi có chữ Hán
    if (settings.autoSpeak && (actualType === 'hanzi_to_meaning' || actualType === 'hanzi_to_pinyin')) {
      AudioService.speakChinese(currentItem.hanzi);
    }
  }

  /**
   * KIỂM TRA ĐÁP ÁN CỦA HỌC SINH (CHỨC NĂNG CỐT LÕI)
   */
  function checkCurrentAnswer() {
    if (isCurrentAnswerChecked) return;

    const currentItem = quizQueue[quizIndex];
    const input = document.getElementById('quizAnswerInput');
    const userAnswer = (input ? input.value : '').trim();

    if (!userAnswer) {
      notify('Vui lòng nhập câu trả lời của bạn!', 'warning');
      if (input) input.focus();
      return;
    }

    const settings = DataStore.getSettings();
    const actualType = currentItem._actualType || 'viet_to_pinyin';
    let isCorrect = false;
    let feedbackTitle = '';
    let feedbackMsg = '';
    let feedbackType = 'correct';

    // 1. DẠNG BÀI: NHẬP PINYIN (Cốt lõi quan trọng nhất)
    if (actualType === 'viet_to_pinyin' || actualType === 'hanzi_to_pinyin') {
      const pinyinResult = PinyinUtils.verifyPinyin(userAnswer, currentItem.pinyin, settings.isStrictTone);
      isCorrect = pinyinResult.isValid;
      feedbackTitle = isCorrect ? 'Chính xác! Rất tốt! 🎉' : 'Chưa chính xác!';
      feedbackMsg = pinyinResult.message;
      feedbackType = pinyinResult.feedbackType;
    }
    // 2. DẠNG BÀI: NHẬP CHỮ HÁN
    else if (actualType === 'viet_to_hanzi') {
      const cleanUser = userAnswer.trim();
      const cleanStandard = currentItem.hanzi.trim();
      isCorrect = (cleanUser === cleanStandard);
      feedbackTitle = isCorrect ? 'Chính xác! Rất tốt! 🎉' : 'Chưa chính xác!';
      feedbackMsg = isCorrect
        ? 'Bạn đã viết đúng chữ Hán chuẩn!'
        : `Chữ Hán chuẩn là: ${cleanStandard}`;
    }
    // 3. DẠNG BÀI: NHẬP NGHĨA TIẾNG VIỆT
    else if (actualType === 'hanzi_to_meaning') {
      const normUser = userAnswer.toLowerCase().trim();
      const normStandard = currentItem.meaning.toLowerCase().trim();
      // So sánh tương đối hoặc chứa từ khóa
      isCorrect = normStandard.includes(normUser) || normUser.includes(normStandard);
      feedbackTitle = isCorrect ? 'Chính xác! Rất tốt! 🎉' : 'Chưa chính xác!';
      feedbackMsg = isCorrect
        ? 'Bạn đã hiểu đúng nghĩa của từ!'
        : `Nghĩa chuẩn là: ${currentItem.meaning}`;
    }

    isCurrentAnswerChecked = true;

    // Cập nhật thuật toán Spaced Repetition cho học sinh
    const currentStat = (AppState.activeStudent.wordStats || {})[currentItem.id];
    const newStat = SRSEngine.updateWordMemory(currentStat, isCorrect);
    DataStore.updateStudentWordStat(AppState.activeStudent.id, currentItem.id, newStat);

    // Xử lý giao diện phản hồi
    const feedbackBox = document.getElementById('quizFeedbackBox');
    const iconBox = document.getElementById('feedbackIconBox');
    const icon = document.getElementById('feedbackIcon');
    const titleEl = document.getElementById('feedbackTitle');
    const msgEl = document.getElementById('feedbackMessage');
    const retryBtn = document.getElementById('quizRetryBtn');
    const checkBtn = document.getElementById('quizCheckBtn');

    const hanziEl = document.getElementById('feedbackHanzi');
    const pinyinEl = document.getElementById('feedbackPinyin');
    const meaningEl = document.getElementById('feedbackMeaning');

    if (hanziEl) hanziEl.textContent = currentItem.hanzi;
    if (pinyinEl) pinyinEl.textContent = currentItem.pinyin;
    if (meaningEl) meaningEl.textContent = currentItem.meaning;

    if (titleEl) titleEl.textContent = feedbackTitle;
    if (msgEl) msgEl.textContent = feedbackMsg;

    if (isCorrect) {
      // ĐÚNG:
      AudioService.playCorrectSound();
      quizResults.correct++;
      quizResults.correctWords.push(currentItem);

      if (input) {
        input.classList.remove('quiz-input');
        input.classList.add('input-correct');
      }
      if (feedbackBox) {
        feedbackBox.className = 'rounded-2xl p-5 border bg-emerald-50/70 border-emerald-200 space-y-3';
      }
      if (iconBox) iconBox.className = 'w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white bg-emerald-600 shadow-md shadow-emerald-200';
      if (icon) icon.setAttribute('data-lucide', 'check');
      if (retryBtn) retryBtn.classList.add('hidden');
    } else {
      // SAI:
      AudioService.playWrongSound();
      quizResults.wrong++;
      quizResults.wrongWords.push({
        ...currentItem,
        userAnswer: userAnswer,
        feedbackMsg: feedbackMsg
      });

      // THUẬT TOÁN SRS: Đưa từ trả lời sai quay lại kiểm tra thêm lần nữa ở câu sau!
      quizQueue = SRSEngine.requeueFailedWord(quizQueue, quizIndex, currentItem);

      if (input) {
        input.classList.remove('quiz-input');
        input.classList.add('input-wrong');
      }
      if (feedbackBox) {
        feedbackBox.className = 'rounded-2xl p-5 border bg-rose-50/70 border-rose-200 space-y-3';
      }
      if (iconBox) iconBox.className = 'w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white bg-rose-600 shadow-md shadow-rose-200';
      if (icon) icon.setAttribute('data-lucide', 'alert-circle');

      // Cho phép thử lại nếu cấu hình có cho phép
      if (settings.allowRetryCount > 0 && currentRetryCount < settings.allowRetryCount) {
        if (retryBtn) retryBtn.classList.remove('hidden');
      } else {
        if (retryBtn) retryBtn.classList.add('hidden');
      }
    }

    if (checkBtn) checkBtn.classList.add('hidden');
    if (feedbackBox) feedbackBox.classList.remove('hidden');

    // Tự động phát âm chuẩn đáp án
    AudioService.speakChinese(currentItem.hanzi);
    R.refreshIcons();
  }

  function retryCurrentQuestion() {
    isCurrentAnswerChecked = false;
    currentRetryCount++;

    const input = document.getElementById('quizAnswerInput');
    const feedbackBox = document.getElementById('quizFeedbackBox');
    const checkBtn = document.getElementById('quizCheckBtn');
    const retryBtn = document.getElementById('quizRetryBtn');

    if (input) {
      input.value = '';
      input.className = 'quiz-input w-full px-5 py-4 text-lg font-bold text-slate-800 bg-slate-50 border-2 border-slate-200 rounded-2xl transition placeholder:text-slate-400 placeholder:font-normal';
      input.focus();
    }
    if (feedbackBox) feedbackBox.classList.add('hidden');
    if (checkBtn) checkBtn.classList.remove('hidden');
    if (retryBtn) retryBtn.classList.add('hidden');
  }

  function goToNextQuestion() {
    quizIndex++;
    renderCurrentQuizQuestion();
  }

  function speakQuizTargetWord() {
    const currentItem = quizQueue[quizIndex];
    if (currentItem) {
      AudioService.speakChinese(currentItem.hanzi);
    }
  }

  function confirmExitQuiz() {
    if (confirm('Bạn có chắc chắn muốn dừng bài kiểm tra hiện tại không?')) {
      R.navigateTo('dashboard');
    }
  }

  function finishQuiz() {
    quizResults.durationSec = Math.round((Date.now() - quizStartTime) / 1000);

    // Lưu lịch sử bài thi
    DataStore.saveQuizHistory(AppState.activeStudent.id, {
      setId: AppState.activeVocabSet.id,
      setName: AppState.activeVocabSet.title,
      mode: quizMode,
      score: quizResults.correct,
      total: quizResults.correct + quizResults.wrong,
      durationSec: quizResults.durationSec
    });

    const totalAttempted = quizResults.correct + quizResults.wrong;
    const accuracy = totalAttempted > 0 ? Math.round((quizResults.correct / totalAttempted) * 100) : 0;
    const learnedItems = [
      ...(quizResults.correctWords || []).map(w => ({ hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning, correct: true })),
      ...(quizResults.wrongWords || []).map(w => ({ hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning, correct: false }))
    ];
    DataStore.recordLearnedContent(AppState.activeStudent.id, {
      mode: quizMode,
      setId: AppState.activeVocabSet.id,
      setName: AppState.activeVocabSet.title,
      title: `Kiểm tra (${totalAttempted} câu)`,
      accuracy,
      durationSec: quizResults.durationSec,
      items: learnedItems
    });

    AudioService.playCompletionFanfare();
    renderQuizResults();
    R.navigateTo('result');
  }

  function renderQuizResults() {
    const totalAttempted = quizResults.correct + quizResults.wrong;
    const accuracy = totalAttempted > 0 ? Math.round((quizResults.correct / totalAttempted) * 100) : 0;

    const accEl = document.getElementById('resAccuracyPercent');
    const corrEl = document.getElementById('resCorrectCount');
    const wrgEl = document.getElementById('resWrongCount');
    const durEl = document.getElementById('resDuration');
    const encEl = document.getElementById('resultEncouragement');
    const countMastered = document.getElementById('resCountMastered');
    const countWrong = document.getElementById('resCountWrong');
    const listCorr = document.getElementById('resListCorrect');
    const listWrg = document.getElementById('resListWrong');
    const practiceWeakBtn = document.getElementById('resPracticeWeakBtn');

    if (accEl) accEl.textContent = `${accuracy}%`;
    if (corrEl) corrEl.textContent = `${quizResults.correct}/${totalAttempted}`;
    if (wrgEl) wrgEl.textContent = `${quizResults.wrong}`;

    const minutes = Math.floor(quizResults.durationSec / 60);
    const seconds = quizResults.durationSec % 60;
    if (durEl) durEl.textContent = `${minutes > 0 ? minutes + 'm ' : ''}${seconds}s`;

    if (encEl) {
      if (accuracy >= 90) {
        encEl.textContent = 'Xuất sắc tuyệt đối! Bạn nắm rất vững Pinyin và chữ Hán!';
      } else if (accuracy >= 70) {
        encEl.textContent = 'Rất tốt! Bạn nhớ được đa số từ, hãy chú ý thêm dấu thanh điệu nhé!';
      } else {
        encEl.textContent = 'Cố gắng lên nhé! Hãy luyện tập lại các từ sai để khắc sâu ghi nhớ.';
      }
    }

    if (countMastered) countMastered.textContent = quizResults.correctWords.length;
    if (countWrong) countWrong.textContent = quizResults.wrongWords.length;

    // Render danh sách từ đúng
    if (listCorr) {
      if (quizResults.correctWords.length === 0) {
        listCorr.innerHTML = '<p class="text-xs text-slate-400 text-center py-4">Chưa có câu trả lời đúng.</p>';
      } else {
        listCorr.innerHTML = quizResults.correctWords.map(w => `
          <div class="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-center justify-between text-xs">
            <div class="flex items-center gap-2.5">
              <span class="font-extrabold text-base text-slate-900 chinese-text">${w.hanzi}</span>
              <span class="font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-md">${w.pinyin}</span>
              <span class="text-slate-600">${w.meaning}</span>
            </div>
            <button onclick="AudioService.speakChinese('${w.hanzi}')" class="text-emerald-700 hover:text-emerald-900 p-1">
              <i data-lucide="volume-2" class="w-4 h-4"></i>
            </button>
          </div>
        `).join('');
      }
    }

    // Render danh sách từ sai
    if (listWrg) {
      if (quizResults.wrongWords.length === 0) {
        listWrg.innerHTML = '<p class="text-xs text-emerald-600 text-center py-4 font-semibold">Tuyệt vời! Bạn không làm sai câu nào!</p>';
        if (practiceWeakBtn) practiceWeakBtn.classList.add('hidden');
      } else {
        if (practiceWeakBtn) practiceWeakBtn.classList.remove('hidden');
        listWrg.innerHTML = quizResults.wrongWords.map(w => `
          <div class="p-2.5 rounded-xl bg-rose-50/60 border border-rose-100 text-xs space-y-1">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="font-extrabold text-base text-slate-900 chinese-text">${w.hanzi}</span>
                <span class="font-bold text-indigo-700">${w.pinyin}</span>
                <span class="text-slate-600">(${w.meaning})</span>
              </div>
              <button onclick="AudioService.speakChinese('${w.hanzi}')" class="text-indigo-600 hover:text-indigo-800 p-1">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
              </button>
            </div>
            <div class="text-[11px] text-slate-500">
              <span>Bạn đã nhập: <code class="text-rose-600 font-bold bg-white px-1 py-0.5 rounded border border-rose-200">${w.userAnswer || '(trống)'}</code></span>
              <span class="block text-rose-600 font-medium">${w.feedbackMsg || ''}</span>
            </div>
          </div>
        `).join('');
      }
    }

    R.refreshIcons();
  }

  function restartQuiz() {
    startQuiz(quizMode);
  }

  function practiceWeakWordsFromQuiz() {
    if (quizResults.wrongWords.length === 0) return;
    quizQueue = [...quizResults.wrongWords];
    quizIndex = 0;
    quizStartTime = Date.now();
    quizResults = {
      total: quizQueue.length,
      correct: 0,
      wrong: 0,
      correctWords: [],
      wrongWords: [],
      durationSec: 0
    };
    R.navigateTo('quiz');
    renderCurrentQuizQuestion();
  }

  // ==========================================
  // SỔ TAY TỪ CẦN ÔN TẬP (REVIEW NOTEBOOK)
  // ==========================================

  function renderReviewNotebook() {
    const tbody = document.getElementById('weakWordsTableBody');
    if (!tbody || !AppState.activeVocabSet || !AppState.activeStudent) return;

    const words = AppState.activeVocabSet.words || [];
    const statsMap = AppState.activeStudent.wordStats || {};

    // Lọc danh sách từ
    const list = words.map(w => {
      const stat = statsMap[w.id] || SRSEngine.createInitialWordStat(w.id);
      return { ...w, stat };
    });

    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center py-6 text-slate-400">Chưa có từ vựng nào.</td></tr>';
      return;
    }

    tbody.innerHTML = list.map(item => {
      const meta = SRSEngine.STATUS_LABELS[item.stat.status];
      return `
        <tr class="hover:bg-slate-50 transition">
          <td class="p-3.5 font-bold text-base chinese-text text-slate-900">${item.hanzi}</td>
          <td class="p-3.5 font-bold text-indigo-700">${item.pinyin}</td>
          <td class="p-3.5 font-medium text-slate-800">${item.meaning}</td>
          <td class="p-3.5 text-center">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${meta.bg}">
              ${meta.text}
            </span>
          </td>
          <td class="p-3.5 text-center font-bold text-rose-600">${item.stat.wrongCount}</td>
          <td class="p-3.5 text-right">
            <button onclick="AudioService.speakChinese('${item.hanzi}')" class="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg" title="Phát âm">
              <i data-lucide="volume-2" class="w-4 h-4"></i>
            </button>
          </td>
        </tr>
      `;
    }).join('');

    R.refreshIcons();
  }

  // ==========================================
  // BÀN PHÍM ẢO PINYIN & LIVE TONE CONVERTER
  // ==========================================

  function renderVirtualKeyboard() {
    const container = document.getElementById('virtualKeysContainer');
    if (!container || !PinyinUtils.VIRTUAL_KEYBOARD_KEYS) return;

    let html = '';
    PinyinUtils.VIRTUAL_KEYBOARD_KEYS.forEach(group => {
      group.chars.forEach(char => {
        html += `
          <button type="button" onclick="App.insertPinyinChar('${char}')" class="pinyin-key px-2.5 py-1.5 bg-white hover:bg-indigo-50 hover:text-indigo-600 text-slate-800 font-bold text-sm rounded-lg border border-slate-200 shadow-sm transition">
            ${char}
          </button>
        `;
      });
    });

    container.innerHTML = html;
  }

  function toggleVirtualKeyboard() {
    const container = document.getElementById('virtualKeysContainer');
    const btn = document.getElementById('toggleVkBtn');
    if (container && btn) {
      container.classList.toggle('hidden');
      btn.textContent = container.classList.contains('hidden') ? 'Hiện phím' : 'Ẩn bớt';
    }
  }

  function insertPinyinChar(char) {
    const input = document.getElementById('quizAnswerInput');
    if (!input) return;

    const start = input.selectionStart || input.value.length;
    const end = input.selectionEnd || input.value.length;
    const text = input.value;

    input.value = text.substring(0, start) + char + text.substring(end);
    input.selectionStart = input.selectionEnd = start + char.length;
    input.focus();
  }

  // ==========================================
  // CHẾ ĐỘ 5: LUYỆN NGHE CHÉP LẠI (DICTATION / 听写)
  // ==========================================

  function shareQuizResultToTeacher() {
    if (!AppState.activeStudent || !AppState.activeVocabSet) return;

    const totalAttempted = quizResults.correct + quizResults.wrong;
    const accuracy = totalAttempted > 0 ? Math.round((quizResults.correct / totalAttempted) * 100) : 0;
    const modeLabel = {
      pinyin: 'Kiểm tra Pinyin ⭐',
      hanzi: 'Kiểm tra Chữ Hán',
      mixed: 'Kiểm tra Tổng hợp'
    }[quizMode] || 'Kiểm tra';

    const minutes = Math.floor(quizResults.durationSec / 60);
    const seconds = quizResults.durationSec % 60;
    const timeStr = `${minutes > 0 ? minutes + ' phút ' : ''}${seconds} giây`;

    let weakWordsStr = 'Không có (Làm đúng 100%!)';
    if (quizResults.wrongWords.length > 0) {
      weakWordsStr = quizResults.wrongWords.map(w => `${w.hanzi} (${w.pinyin})`).join(', ');
    }

    const message = `🎓 BÁO CÁO KẾT QUẢ HỌC TIẾNG TRUNG
👤 Học sinh: ${AppState.activeStudent.name} (${AppState.activeStudent.code || 'HS'})
📚 Bài học: ${AppState.activeVocabSet.title}
🎯 Chế độ: ${modeLabel}
🏆 Điểm số: ${quizResults.correct}/${totalAttempted} câu đúng
📈 Tỷ lệ chính xác: ${accuracy}%
⏱️ Thời gian: ${timeStr}
⚠️ Các từ cần chú ý ôn lại: ${weakWordsStr}
-------------------------
(Phần mềm Chinese Vocabulary Master)`;

    const textarea = document.getElementById('shareResultTextArea');
    if (textarea) textarea.value = message;

    document.getElementById('modalShareResult').classList.remove('hidden');
  }

  function closeShareResultModal() {
    document.getElementById('modalShareResult').classList.add('hidden');
  }

  function copyResultToClipboard() {
    const textarea = document.getElementById('shareResultTextArea');
    if (!textarea) return;

    textarea.select();
    textarea.setSelectionRange(0, 99999);
    const textToShare = textarea.value;

    if (navigator.share) {
      navigator.share({
        title: 'Báo cáo kết quả kiểm tra tiếng Trung',
        text: textToShare
      }).catch(() => {
        doCopyText(textToShare);
      });
    } else {
      doCopyText(textToShare);
    }
  }

  function doCopyText(text) {
    navigator.clipboard.writeText(text).then(() => {
      const toast = document.getElementById('copiedToast');
      if (toast) {
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 2500);
      }
      notify('Đã sao chép tin nhắn kết quả! Hãy dán vào Zalo để gửi cho Thầy/Cô nhé.', 'success');
    }).catch(() => {
      document.execCommand('copy');
      notify('Đã sao chép tin nhắn kết quả vào bộ nhớ tạm!', 'success');
    });
  }


  Object.assign(R, {
    startQuiz,
    renderCurrentQuizQuestion,
    checkCurrentAnswer,
    retryCurrentQuestion,
    goToNextQuestion,
    speakQuizTargetWord,
    confirmExitQuiz,
    finishQuiz,
    renderQuizResults,
    restartQuiz,
    practiceWeakWordsFromQuiz,
    renderReviewNotebook,
    renderVirtualKeyboard,
    toggleVirtualKeyboard,
    insertPinyinChar,
    shareQuizResultToTeacher,
    closeShareResultModal,
    copyResultToClipboard,
    doCopyText
  });
})(typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this));
