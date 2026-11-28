/**
 * Flashcard 3D Learning Feature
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

  let flashcardList = [];
  let flashcardIndex = 0;
  let isCardFlipped = false;
  let fcSessionItems = [];
  let fcStartTime = 0;

  function notify(msg, type = 'info') {
    if (typeof R.showToast === 'function') {
      R.showToast(msg, type);
    } else {
      alert(msg);
    }
  }

  function startFlashcard() {
    if (!AppState.activeVocabSet || AppState.activeVocabSet.words.length === 0) {
      notify('Bộ từ vựng hiện tại chưa có từ nào. Giáo viên hãy thêm từ trước nhé!', 'warning');
      return;
    }

    flashcardList = [...AppState.activeVocabSet.words];
    const settings = DataStore.getSettings();
    if (settings.randomOrder) {
      // Xáo trộn ngẫu nhiên
      for (let i = flashcardList.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [flashcardList[i], flashcardList[j]] = [flashcardList[j], flashcardList[i]];
      }
    }

    flashcardIndex = 0;
    if (!settings.randomOrder && AppState.activeStudent) {
      const cp = DataStore.getLearningCheckpoint(AppState.activeStudent.id, 'flashcard_' + AppState.activeVocabSet.id);
      if (cp && typeof cp.index === 'number' && cp.index > 0 && cp.index < flashcardList.length) {
        flashcardIndex = cp.index;
        notify(`Đã tiếp tục từ thẻ ${flashcardIndex + 1} / ${flashcardList.length} đã lưu trước đó!`, 'info');
      }
    }

    fcSessionItems = [];
    fcStartTime = Date.now();
    isCardFlipped = false;
    R.navigateTo('flashcard');
    renderCurrentFlashcard();
  }

  function renderCurrentFlashcard() {
    if (flashcardList.length === 0) return;
    const word = flashcardList[flashcardIndex];
    const total = flashcardList.length;

    // Reset lật thẻ
    isCardFlipped = false;
    const inner = document.getElementById('flashcardInner');
    if (inner) inner.classList.remove('is-flipped');

    // Cập nhật tiến trình
    const progressText = document.getElementById('fcProgressText');
    const progressBar = document.getElementById('fcProgressBar');
    if (progressText) progressText.textContent = `Thẻ ${flashcardIndex + 1} / ${total}`;
    if (progressBar) progressBar.style.width = `${((flashcardIndex + 1) / total) * 100}%`;

    // Trạng thái SRS hiện tại của từ
    const stu = AppState.activeStudent || DataStore.getCurrentStudent();
    const stat = ((stu && stu.wordStats) || {})[word.id];
    const statusKey = stat ? stat.status : SRSEngine.STATUS.NEW;
    const statusMeta = SRSEngine.STATUS_LABELS[statusKey];
    const badge = document.getElementById('fcStatusBadge');
    if (badge) {
      badge.textContent = statusMeta.text;
      badge.className = `px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusMeta.bg}`;
    }

    // Mặt trước: Chữ Hán
    const frontHanzi = document.getElementById('fcFrontHanzi');
    if (frontHanzi) frontHanzi.textContent = word.hanzi;

    // Mặt sau: Chữ Hán, Pinyin, Nghĩa, Ví dụ
    const backHanzi = document.getElementById('fcBackHanzi');
    const backPinyin = document.getElementById('fcBackPinyin');
    const backMeaning = document.getElementById('fcBackMeaning');
    const backExample = document.getElementById('fcBackExample');
    const backExampleBox = document.getElementById('fcBackExampleBox');

    if (backHanzi) backHanzi.textContent = word.hanzi;
    if (backPinyin) backPinyin.textContent = word.pinyin;
    if (backMeaning) backMeaning.textContent = word.meaning;

    if (word.example && word.example.trim()) {
      if (backExample) backExample.textContent = word.example;
      if (backExampleBox) backExampleBox.classList.remove('hidden');
    } else {
      if (backExampleBox) backExampleBox.classList.add('hidden');
    }

    // Tự động phát âm nếu bật cài đặt
    const settings = DataStore.getSettings();
    if (settings.autoSpeak) {
      speakCurrentFlashcard();
    }
  }

  function flipFlashcard() {
    isCardFlipped = !isCardFlipped;
    const inner = document.getElementById('flashcardInner');
    if (inner) {
      inner.classList.toggle('is-flipped', isCardFlipped);
    }
  }

  function speakCurrentFlashcard(rate = 1.0) {
    if (flashcardList.length === 0) return;
    const word = flashcardList[flashcardIndex];
    AudioService.speakChinese(word.hanzi, rate);
  }

  function toggleFlashcardPinyin() {
    const el = document.getElementById('fcBackPinyin');
    if (el) el.classList.toggle('opacity-0');
  }

  function toggleFlashcardMeaning() {
    const el = document.getElementById('fcBackMeaning');
    if (el) el.classList.toggle('opacity-0');
  }

  function handleFlashcardAnswer(isKnown) {
    if (flashcardList.length === 0) return;
    const word = flashcardList[flashcardIndex];

    // Cập nhật SRS Memory
    const currentStat = (AppState.activeStudent.wordStats || {})[word.id];
    const newStat = SRSEngine.updateWordMemory(currentStat, isKnown);
    DataStore.updateStudentWordStat(AppState.activeStudent.id, word.id, newStat);

    fcSessionItems.push({
      hanzi: word.hanzi,
      pinyin: word.pinyin,
      meaning: word.meaning,
      correct: isKnown
    });

    if (AppState.activeVocabSet) {
      DataStore.saveLearningCheckpoint(
        AppState.activeStudent.id,
        'flashcard_' + AppState.activeVocabSet.id,
        { index: flashcardIndex + 1, total: flashcardList.length }
      );
    }

    if (isKnown) {
      AudioService.playCorrectSound();
    } else {
      AudioService.playWrongSound();
    }

    // Sang thẻ tiếp theo hoặc hoàn thành
    if (flashcardIndex < flashcardList.length - 1) {
      flashcardIndex++;
      renderCurrentFlashcard();
    } else {
      saveFlashcardProgress(false);
      if (AppState.activeVocabSet) {
        DataStore.clearLearningCheckpoint(AppState.activeStudent.id, 'flashcard_' + AppState.activeVocabSet.id);
      }
      AudioService.playCompletionFanfare();
      notify('Chúc mừng! Bạn đã hoàn thành và lưu lại toàn bộ lượt học Flashcard này! 🎉', 'success');
      R.navigateTo('dashboard');
    }
  }

  function saveFlashcardProgress(exitAfter = false) {
    if (!AppState.activeStudent) return;
    if (AppState.activeVocabSet) {
      DataStore.saveLearningCheckpoint(
        AppState.activeStudent.id,
        'flashcard_' + AppState.activeVocabSet.id,
        { index: flashcardIndex, total: flashcardList.length }
      );
    }
    if (fcSessionItems.length > 0) {
      const knownCount = fcSessionItems.filter(it => it.correct).length;
      const accuracy = Math.round((knownCount / fcSessionItems.length) * 100);
      const durationSec = Math.round((Date.now() - fcStartTime) / 1000);
      DataStore.recordLearnedContent(AppState.activeStudent.id, {
        mode: 'flashcard',
        setId: AppState.activeVocabSet ? AppState.activeVocabSet.id : '',
        setName: AppState.activeVocabSet ? AppState.activeVocabSet.title : 'Flashcard',
        title: `Học Flashcard (${fcSessionItems.length} từ)`,
        accuracy,
        durationSec,
        items: fcSessionItems
      });
      DataStore.saveQuizHistory(AppState.activeStudent.id, {
        setId: AppState.activeVocabSet ? AppState.activeVocabSet.id : '',
        setName: AppState.activeVocabSet ? AppState.activeVocabSet.title : 'Flashcard',
        mode: 'flashcard',
        score: knownCount,
        total: fcSessionItems.length,
        durationSec
      });
      fcSessionItems = [];
      notify('Đã lưu nội dung và tiến độ học Flashcard!', 'success');
    } else if (exitAfter) {
      notify('Đã lưu vị trí thẻ hiện tại!', 'info');
    }
    if (exitAfter) {
      R.navigateTo('dashboard');
    }
  }

  function nextFlashcard() {
    if (flashcardIndex < flashcardList.length - 1) {
      flashcardIndex++;
      renderCurrentFlashcard();
    }
  }

  function prevFlashcard() {
    if (flashcardIndex > 0) {
      flashcardIndex--;
      renderCurrentFlashcard();
    }
  }

  // ==========================================
  // CHẾ ĐỘ 2, 3, 4: KIỂM TRA (QUIZ ENGINE)
  // ==========================================


  Object.assign(R, {
    startFlashcard,
    renderCurrentFlashcard,
    flipFlashcard,
    speakCurrentFlashcard,
    toggleFlashcardPinyin,
    toggleFlashcardMeaning,
    handleFlashcardAnswer,
    saveFlashcardProgress,
    nextFlashcard,
    prevFlashcard
  });
})(typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this));
