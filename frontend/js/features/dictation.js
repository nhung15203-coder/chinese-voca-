/**
 * Dictation & Speaking Practice Feature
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

  let dictationQueue = [];
  let dictationIndex = 0;
  let dictationMode = 'hanzi'; // 'hanzi' | 'pinyin'
  let dictationSpeed = 1.0;    // 0.5 | 0.75 | 1.0 | 1.25
  let dictationListenCount = 0;
  let isDictationChecked = false;
  let isDictationAudioPlaying = false;
  let dictSessionScores = [];

  function updateDictationSessionStats() {
    const badge = document.getElementById('dictSessionStatsBadge');
    if (!badge) return;
    if (dictSessionScores.length === 0) {
      badge.classList.add('hidden');
      return;
    }
    const avg = Math.round(dictSessionScores.reduce((sum, s) => sum + s, 0) / dictSessionScores.length);
    badge.textContent = `Đã làm: ${dictSessionScores.length} • TB: ${avg}%`;
    badge.classList.remove('hidden');
  }

  function initDictationView() {
    dictSessionScores = [];
    updateDictationSessionStats();
    const levelSelect = document.getElementById('dictFilterLevel');
    const topicSelect = document.getElementById('dictFilterTopic');
    const selectedLevel = levelSelect ? levelSelect.value : 'Tất cả';
    const selectedTopic = topicSelect ? topicSelect.value : 'all';

    if (typeof DictationEngine === 'undefined') {
      console.warn('DictationEngine chưa được nạp.');
      return;
    }

    dictationQueue = DictationEngine.filterExercises({
      level: selectedLevel,
      topic: selectedTopic
    });

    if (dictationQueue.length === 0) {
      dictationQueue = DictationEngine.getAllExercises();
    }

    // Xáo trộn nhẹ để đa dạng
    dictationQueue = dictationQueue.sort(() => Math.random() - 0.5);

    dictationIndex = 0;
    renderDictationVirtualKeyboard();
    R.setupDictationLiveToneConverter();
    renderCurrentDictation();
    checkMicPermissionStatus();
    R.refreshIcons();
  }

  function handleDictationFilterChange() {
    initDictationView();
  }

  function setDictationMode(mode) {
    if (isSpeakingRecording) {
      cancelSpeakingPractice();
    }
    dictationMode = mode;
    const hanziBtn = document.getElementById('dictModeHanziBtn');
    const pinyinBtn = document.getElementById('dictModePinyinBtn');
    const speakBtn = document.getElementById('dictModeSpeakBtn');
    const inputLabel = document.getElementById('dictInputLabel');
    const inputHint = document.getElementById('dictInputModeHint');
    const vkContainer = document.getElementById('dictVirtualKeyboard');
    const input = document.getElementById('dictAnswerInput');

    const writingContainer = document.getElementById('dictWritingContainer');
    const speakingContainer = document.getElementById('dictSpeakingContainer');

    // Cập nhật kiểu nút bấm
    [hanziBtn, pinyinBtn, speakBtn].forEach(b => {
      if (b) b.className = 'flex-1 py-1.5 text-xs font-semibold text-slate-600 rounded-lg transition-all hover:text-slate-900 flex items-center justify-center gap-1 cursor-pointer';
    });

    if (mode === 'speaking') {
      if (speakBtn) {
        speakBtn.className = 'flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all bg-white text-rose-600 shadow-xs flex items-center justify-center gap-1 cursor-pointer';
      }
      if (vkContainer) vkContainer.classList.add('hidden');
      if (writingContainer) writingContainer.classList.add('hidden');
      if (speakingContainer) speakingContainer.classList.remove('hidden');
      updateSpeakingSentenceDisplay();
      checkMicPermissionStatus();
    } else {
      if (speakingContainer) speakingContainer.classList.add('hidden');
      if (writingContainer) writingContainer.classList.remove('hidden');

      if (mode === 'hanzi') {
        if (hanziBtn) {
          hanziBtn.className = 'flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all bg-white text-indigo-700 shadow-xs cursor-pointer';
        }
        if (inputLabel) inputLabel.textContent = 'Gõ lại câu chữ Hán bạn vừa nghe được:';
        if (inputHint) inputHint.textContent = 'Nhập chữ Hán tương ứng';
        if (vkContainer) vkContainer.classList.add('hidden');
        if (input) input.placeholder = 'Lắng nghe âm thanh và gõ chữ Hán vào đây...';
      } else {
        if (pinyinBtn) {
          pinyinBtn.className = 'flex-1 py-1.5 text-xs font-extrabold rounded-lg transition-all bg-white text-indigo-700 shadow-xs cursor-pointer';
        }
        if (inputLabel) inputLabel.textContent = 'Gõ lại phiên âm Pinyin của câu bạn vừa nghe được:';
        if (inputHint) inputHint.textContent = 'Gõ Pinyin (có dấu hoặc số thanh như ni3 hao3)';
        if (vkContainer) vkContainer.classList.remove('hidden');
        if (input) input.placeholder = 'Ví dụ: nǐ hǎo (hoặc gõ số ni3 hao3)...';
      }

      if (!isDictationChecked && input) {
        input.focus();
      }
    }

    R.refreshIcons();
  }

  function setDictationSpeed(speed) {
    dictationSpeed = speed;
    const speedButtons = document.querySelectorAll('.dict-speed-btn');
    speedButtons.forEach(btn => {
      btn.className = 'dict-speed-btn px-3 py-1 text-xs font-bold rounded-xl transition text-slate-600 hover:text-slate-900 cursor-pointer';
    });

    const activeBtnId = `dictSpeedBtn_${String(speed).replace('.', '_')}`;
    const activeBtn = document.getElementById(activeBtnId);
    if (activeBtn) {
      activeBtn.className = 'dict-speed-btn px-3 py-1 text-xs font-bold rounded-xl transition bg-amber-600 text-white shadow-xs cursor-pointer';
    }
  }

  function renderCurrentDictation() {
    if (dictationQueue.length === 0) return;

    const exercise = dictationQueue[dictationIndex];
    isDictationChecked = false;
    dictationListenCount = 0;

    const currIdxEl = document.getElementById('dictCurrentIndex');
    const totalEl = document.getElementById('dictTotalCount');
    if (currIdxEl) currIdxEl.textContent = dictationIndex + 1;
    if (totalEl) totalEl.textContent = dictationQueue.length;

    const lvlEl = document.getElementById('dictExerciseLevelBadge');
    const topicTextEl = document.getElementById('dictExerciseTopicText');
    if (lvlEl) lvlEl.textContent = exercise.level || 'HSK 1';
    
    if (typeof DictationEngine !== 'undefined') {
      const topicMeta = DictationEngine.getTopicMeta(exercise.topic);
      if (topicTextEl) topicTextEl.textContent = topicMeta.name;
    }

    const playCountEl = document.getElementById('dictPlayCount');
    if (playCountEl) playCountEl.textContent = '0';

    const statusTextEl = document.getElementById('dictAudioStatusText');
    if (statusTextEl) {
      statusTextEl.innerHTML = '<span>Bấm nút loa để nghe câu phát âm chuẩn</span>';
    }

    const input = document.getElementById('dictAnswerInput');
    if (input) {
      input.value = '';
      input.disabled = false;
      input.className = 'w-full px-5 py-4 text-lg font-bold text-slate-900 bg-slate-50 border-2 border-slate-200 rounded-2xl transition focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-100 placeholder:text-slate-400 placeholder:font-normal resize-none';
      input.focus();
    }

    const resCard = document.getElementById('dictResultCard');
    if (resCard) resCard.classList.add('hidden');

    const checkBtn = document.getElementById('dictCheckBtn');
    if (checkBtn) checkBtn.classList.remove('hidden');

    updateSpeakingSentenceDisplay();
    const myVoiceBtn = document.getElementById('dictPlayMyVoiceBtn');
    const resultMyVoiceBtn = document.getElementById('dictResultMyVoiceBtn');
    if (myVoiceBtn) myVoiceBtn.classList.add('hidden');
    if (resultMyVoiceBtn) resultMyVoiceBtn.classList.add('hidden');
    const liveBox = document.getElementById('dictLiveTranscriptBox');
    if (liveBox) liveBox.classList.add('hidden');

    // Tự động phát âm lần đầu sau khi chuyển câu
    setTimeout(() => {
      playCurrentDictationAudio();
    }, 350);

    R.refreshIcons();
  }

  function playCurrentDictationAudio() {
    if (dictationQueue.length === 0) return;
    const exercise = dictationQueue[dictationIndex];
    if (!exercise) return;

    dictationListenCount++;
    const playCountEl = document.getElementById('dictPlayCount');
    if (playCountEl) playCountEl.textContent = dictationListenCount;

    const playBtn = document.getElementById('dictPlayBtn');
    const statusText = document.getElementById('dictAudioStatusText');

    if (playBtn) {
      playBtn.classList.add('animate-pulse', 'ring-4', 'ring-amber-300');
    }
    if (statusText) {
      statusText.innerHTML = '<span class="text-amber-700 font-extrabold flex items-center justify-center gap-1.5"><i data-lucide="radio" class="w-4 h-4 animate-pulse"></i> Đang phát âm câu mẫu (tốc độ ' + dictationSpeed + 'x)...</span>';
      R.refreshIcons();
    }

    AudioService.speakChinese(
      exercise.hanzi,
      dictationSpeed,
      () => {
        isDictationAudioPlaying = true;
      },
      () => {
        isDictationAudioPlaying = false;
        if (playBtn) {
          playBtn.classList.remove('animate-pulse', 'ring-4', 'ring-amber-300');
        }
        if (statusText) {
          statusText.innerHTML = '<span class="text-emerald-700 font-bold flex items-center justify-center gap-1"><i data-lucide="check" class="w-3.5 h-3.5"></i> Đã phát xong! Hãy gõ nội dung bạn nghe được.</span>';
          R.refreshIcons();
        }
      }
    );
  }

  /**
   * Hiển thị thẻ kết quả dùng chung cho cả Nghe Chép (Viết) và Luyện Nói (Speaking)
   */
  function renderDictationResultCard(evalResult, exercise, isSpeaking = false) {
    if (evalResult.accuracy >= 80) {
      AudioService.playCorrectSound();
    } else {
      AudioService.playWrongSound();
    }

    const resCard = document.getElementById('dictResultCard');
    const scoreBadge = document.getElementById('dictScoreBadge');
    const titleEl = document.getElementById('dictFeedbackTitle');
    const subEl = document.getElementById('dictFeedbackSub');
    const diffEl = document.getElementById('dictDiffContent');
    const hanziEl = document.getElementById('dictStandardHanzi');
    const pinyinEl = document.getElementById('dictStandardPinyin');
    const meaningEl = document.getElementById('dictStandardMeaning');

    if (scoreBadge) {
      scoreBadge.textContent = evalResult.accuracy + '%';
      if (evalResult.accuracy === 100) {
        scoreBadge.className = 'text-2xl font-black px-3.5 py-1 rounded-2xl text-white bg-emerald-600 shadow-md';
      } else if (evalResult.accuracy >= 80) {
        scoreBadge.className = 'text-2xl font-black px-3.5 py-1 rounded-2xl text-white bg-teal-600 shadow-md';
      } else if (evalResult.accuracy >= 60) {
        scoreBadge.className = 'text-2xl font-black px-3.5 py-1 rounded-2xl text-white bg-amber-600 shadow-md';
      } else {
        scoreBadge.className = 'text-2xl font-black px-3.5 py-1 rounded-2xl text-white bg-rose-600 shadow-md';
      }
    }

    if (titleEl) {
      if (isSpeaking) {
        if (evalResult.accuracy === 100) titleEl.textContent = 'Phát âm xuất sắc! (发音非常标准 🎉)';
        else if (evalResult.accuracy >= 80) titleEl.textContent = 'Rất tốt! (发音很好 ⭐)';
        else if (evalResult.accuracy >= 60) titleEl.textContent = 'Đạt yêu cầu! (及格 👍)';
        else titleEl.textContent = 'Cần luyện tập thêm! (加油 💪)';
      } else {
        if (evalResult.accuracy === 100) titleEl.textContent = 'Xuất sắc! (完美)';
        else if (evalResult.accuracy >= 80) titleEl.textContent = 'Rất tốt! (优秀)';
        else if (evalResult.accuracy >= 60) titleEl.textContent = 'Đạt yêu cầu! (及格)';
        else titleEl.textContent = 'Cần luyện tập thêm! (加油)';
      }
    }

    if (subEl) subEl.textContent = evalResult.feedbackMessage;
    if (diffEl) {
      if (isSpeaking && currentSpokenTranscript) {
        diffEl.innerHTML = `<div class="mb-2 text-xs font-semibold text-slate-500">Bạn đã phát âm: <span class="text-rose-600 font-bold bg-white px-2 py-0.5 rounded border border-rose-200">${R.escapeHtml(currentSpokenTranscript)}</span></div>` + evalResult.diffHtml;
      } else {
        diffEl.innerHTML = evalResult.diffHtml;
      }
    }
    if (hanziEl) hanziEl.textContent = exercise.hanzi;
    if (pinyinEl) pinyinEl.textContent = exercise.pinyin;
    if (meaningEl) meaningEl.textContent = exercise.meaning;

    if (resCard) {
      resCard.classList.remove('hidden');
      if (evalResult.accuracy >= 80) {
        resCard.className = 'rounded-3xl border-2 border-emerald-300 bg-emerald-50/40 p-5 sm:p-6 space-y-4 transition-all duration-300';
      } else {
        resCard.className = 'rounded-3xl border-2 border-amber-300 bg-amber-50/30 p-5 sm:p-6 space-y-4 transition-all duration-300';
      }
    }

    dictSessionScores.push(evalResult.accuracy);
    updateDictationSessionStats();
  }

  function checkDictationAnswer() {
    if (isDictationChecked || dictationQueue.length === 0) return;

    const exercise = dictationQueue[dictationIndex];
    const input = document.getElementById('dictAnswerInput');
    const userAnswer = (input ? input.value : '').trim();

    if (!userAnswer) {
      R.showToast('Vui lòng nhập câu bạn vừa nghe được trước khi kiểm tra!', 'warning');
      if (input) input.focus();
      return;
    }

    isDictationChecked = true;
    const target = dictationMode === 'pinyin' ? exercise.pinyin : exercise.hanzi;
    const evalResult = DictationEngine.evaluateAnswer(userAnswer, target, dictationMode);

    renderDictationResultCard(evalResult, exercise, false);

    if (input) {
      input.disabled = true;
    }

    DictationEngine.saveDictationResult({
      exerciseId: exercise.id,
      level: exercise.level,
      topic: exercise.topic,
      hanzi: exercise.hanzi,
      userAnswer: userAnswer,
      accuracy: evalResult.accuracy,
      mode: dictationMode,
      speed: dictationSpeed
    });

    if (AppState.activeStudent) {
      DataStore.recordLearnedContent(AppState.activeStudent.id, {
        mode: 'dictation',
        setId: exercise.level,
        setName: `${exercise.level} • Nghe chép`,
        title: exercise.hanzi,
        accuracy: evalResult.accuracy,
        items: [{
          hanzi: exercise.hanzi,
          pinyin: exercise.pinyin,
          meaning: exercise.meaning,
          correct: evalResult.accuracy >= 80,
          userAnswer
        }]
      });
    }

    R.refreshIcons();
  }

  function skipCurrentDictation() {
    if (dictationQueue.length === 0) return;
    const input = document.getElementById('dictAnswerInput');
    if (input) input.value = '(Đã xem đáp án)';
    checkDictationAnswer();
  }

  function nextDictationExercise() {
    if (dictationIndex < dictationQueue.length - 1) {
      dictationIndex++;
      renderCurrentDictation();
    } else {
      AudioService.playCompletionFanfare();
      const avg = dictSessionScores.length > 0
        ? Math.round(dictSessionScores.reduce((s, x) => s + x, 0) / dictSessionScores.length)
        : 100;
      R.showToast(`Chúc mừng! Bạn đã hoàn thành lượt nghe chép (Điểm TB: ${avg}%) 🎉`, 'success');
      R.navigateTo('dashboard');
    }
  }

  function renderDictationVirtualKeyboard() {
    const container = document.getElementById('dictVirtualKeysContainer');
    if (!container || typeof PinyinUtils === 'undefined') return;

    container.innerHTML = PinyinUtils.VIRTUAL_KEYBOARD_KEYS.map(group => `
      <div class="flex items-center gap-1 bg-white px-2 py-1 rounded-xl border border-slate-200 shadow-2xs">
        <span class="text-[10px] font-bold text-slate-400 mr-1">${group.label}:</span>
        ${group.chars.map(c => `
          <button type="button" onclick="App.insertDictationPinyinChar('${c}')" class="w-7 h-7 flex items-center justify-center font-bold text-xs bg-slate-50 hover:bg-amber-500 hover:text-white rounded-lg border border-slate-200 transition text-slate-800 cursor-pointer">
            ${c}
          </button>
        `).join('')}
      </div>
    `).join('');
  }

  function insertDictationPinyinChar(char) {
    const input = document.getElementById('dictAnswerInput');
    if (!input || input.disabled) return;

    const start = input.selectionStart || input.value.length;
    const end = input.selectionEnd || input.value.length;
    const val = input.value;
    input.value = val.substring(0, start) + char + val.substring(end);
    input.focus();
    input.selectionStart = input.selectionEnd = start + char.length;
  }


  // ==========================================
  // CHỨC NĂNG NÓI LẠI CÂU MẪU (SPEAKING / SHADOWING)
  // ==========================================

  let isSpeakingRecording = false;
  let currentSpokenTranscript = '';

  function updateSpeakingSentenceDisplay() {
    if (dictationQueue.length === 0) return;
    const exercise = dictationQueue[dictationIndex];
    if (!exercise) return;

    const hanziEl = document.getElementById('dictSpeakTargetHanzi');
    const pinyinEl = document.getElementById('dictSpeakTargetPinyin');
    const meaningEl = document.getElementById('dictSpeakTargetMeaning');

    if (hanziEl) hanziEl.textContent = exercise.hanzi;
    if (pinyinEl) pinyinEl.textContent = exercise.pinyin;
    if (meaningEl) meaningEl.textContent = exercise.meaning;
  }

  function toggleSpeakingRecording() {
    if (isSpeakingRecording) {
      stopSpeakingPracticeAndEvaluate();
    } else {
      startSpeakingPractice();
    }
  }

  function resetSpeakingUI(customStatusHtml = null, customSubHint = null) {
    const micBtn = document.getElementById('dictMicBtn');
    const statusText = document.getElementById('dictMicStatusText');
    const subHint = document.getElementById('dictMicSubHint');

    if (micBtn) {
      micBtn.className = 'w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 hover:from-rose-700 hover:to-pink-600 text-white flex items-center justify-center shadow-xl shadow-rose-300/60 hover:scale-105 active:scale-95 transition-all cursor-pointer';
    }
    if (statusText) {
      statusText.innerHTML = customStatusHtml || '<span>Nhấp nút Micro màu đỏ và đọc to câu tiếng Trung trên</span>';
    }
    if (subHint) {
      subHint.textContent = customSubHint || '(Hệ thống tự động nhận diện giọng nói & chấm điểm độ chuẩn xác)';
    }
    R.refreshIcons();
  }

  function cancelSpeakingPractice(customStatusHtml = null) {
    isSpeakingRecording = false;
    AudioService.stopSpeechRecognition();
    AudioService.stopAudioRecording();
    resetSpeakingUI(customStatusHtml);
  }

  function startSpeakingPractice() {
    if (dictationQueue.length === 0) return;

    // Nếu mở từ file://, dừng ngay trước khi bật mic và hướng dẫn mở Localhost
    if (window.location.protocol === 'file:') {
      showMicPermissionModal(true);
      return;
    }

    const micBtn = document.getElementById('dictMicBtn');
    const statusText = document.getElementById('dictMicStatusText');
    const subHint = document.getElementById('dictMicSubHint');
    const transcriptBox = document.getElementById('dictLiveTranscriptBox');
    const transcriptText = document.getElementById('dictLiveTranscriptText');

    isSpeakingRecording = true;
    currentSpokenTranscript = '';

    if (micBtn) {
      micBtn.className = 'w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-2xl shadow-rose-500/80 animate-pulse ring-8 ring-rose-200 cursor-pointer';
    }
    if (statusText) {
      statusText.innerHTML = '<span class="text-rose-600 font-extrabold flex items-center gap-1.5"><i data-lucide="radio" class="w-4 h-4 animate-pulse"></i> Đang lắng nghe... Hãy đọc to câu tiếng Trung!</span>';
    }
    if (subHint) {
      subHint.textContent = 'Bấm lại nút Micro khi bạn đã nói xong để chấm điểm';
    }
    if (transcriptBox) {
      transcriptBox.classList.remove('hidden');
    }
    if (transcriptText) {
      transcriptText.textContent = 'Đang thu âm giọng nói...';
    }

    // Bắt đầu ghi âm qua MediaRecorder trước để tránh xung đột phần cứng Micro
    AudioService.startAudioRecording({
      onError: (err) => {
        console.warn('startAudioRecording error:', err);
        if (err && err.isNotAllowed) {
          cancelSpeakingPractice('<span class="text-rose-600 font-bold flex items-center justify-center gap-1.5"><i data-lucide="alert-triangle" class="w-4 h-4"></i> Chưa cấp quyền Micro! Bấm nút "Cấp quyền Micro ngay" bên dưới.</span>');
          checkMicPermissionStatus();
        }
      }
    }).then((started) => {
      if (!started || !isSpeakingRecording) return;

      // Bắt đầu nhận diện giọng nói tiếng Trung song song (nếu lỗi mạng/trình duyệt vẫn giữ ghi âm)
      if (AudioService.isSpeechRecognitionSupported()) {
        AudioService.startSpeechRecognition({
          lang: 'zh-CN',
          onStart: () => {},
          onResult: (res) => {
            currentSpokenTranscript = res.transcript;
            if (transcriptText) {
              transcriptText.textContent = currentSpokenTranscript || 'Đang thu âm giọng nói...';
            }
          },
          onError: (err) => {
            console.warn('SpeechRecognition error:', err);
            const isNotAllowed = (err === 'not-allowed') || (err && (err.isNotAllowed || err.error === 'not-allowed'));
            if (isNotAllowed) {
              cancelSpeakingPractice('<span class="text-rose-600 font-bold flex items-center justify-center gap-1.5"><i data-lucide="alert-triangle" class="w-4 h-4"></i> Chưa cấp quyền Micro!</span>');
              checkMicPermissionStatus();
            } else if (transcriptText && !currentSpokenTranscript) {
              transcriptText.textContent = 'Đang ghi âm giọng nói (bấm lại Micro để dừng & nghe lại)...';
            }
          },
          onEnd: () => {
            if (isSpeakingRecording) {
              stopSpeakingPracticeAndEvaluate();
            }
          }
        });
      }
    });

    R.refreshIcons();
  }

  function stopSpeakingPracticeAndEvaluate() {
    isSpeakingRecording = false;
    AudioService.stopSpeechRecognition();
    AudioService.stopAudioRecording();

    resetSpeakingUI(
      '<span class="text-slate-800 font-bold">Đã thu âm xong! Đang chấm điểm phát âm...</span>',
      'Nhấp nút Micro màu đỏ để nói lại lần nữa'
    );

    // Đợi 250ms để đảm bảo blob ghi âm sẵn sàng
    setTimeout(() => {
      evaluateSpokenResult();
    }, 250);
  }

  function evaluateSpokenResult() {
    if (dictationQueue.length === 0) return;
    const exercise = dictationQueue[dictationIndex];

    const evalResult = DictationEngine.evaluateSpeechAnswer(currentSpokenTranscript, exercise.hanzi);

    const myVoiceBtn = document.getElementById('dictPlayMyVoiceBtn');
    const resultMyVoiceBtn = document.getElementById('dictResultMyVoiceBtn');
    const transcriptBox = document.getElementById('dictLiveTranscriptBox');
    if (myVoiceBtn) myVoiceBtn.classList.remove('hidden');
    if (resultMyVoiceBtn) resultMyVoiceBtn.classList.remove('hidden');
    if (transcriptBox && !currentSpokenTranscript) {
      transcriptBox.classList.add('hidden');
    }

    resetSpeakingUI(
      '<span class="text-slate-800 font-bold">Đã thu âm xong! Bấm Micro để nói lại nếu muốn</span>',
      'Bạn có thể nghe lại giọng của mình hoặc chuyển câu tiếp theo'
    );

    renderDictationResultCard(evalResult, exercise, true);

    DictationEngine.saveDictationResult({
      exerciseId: exercise.id,
      level: exercise.level,
      topic: exercise.topic,
      hanzi: exercise.hanzi,
      userAnswer: currentSpokenTranscript || '(Nói lại câu)',
      accuracy: evalResult.accuracy,
      mode: 'speaking',
      speed: dictationSpeed
    });

    if (AppState.activeStudent) {
      DataStore.recordLearnedContent(AppState.activeStudent.id, {
        mode: 'speaking',
        setId: exercise.level,
        setName: `${exercise.level} • Luyện nói`,
        title: exercise.hanzi,
        accuracy: evalResult.accuracy,
        items: [{
          hanzi: exercise.hanzi,
          pinyin: exercise.pinyin,
          meaning: exercise.meaning,
          correct: evalResult.accuracy >= 80,
          userAnswer: currentSpokenTranscript || '(Nói lại câu)'
        }]
      });
    }

    R.refreshIcons();
  }

  function playRecordedStudentVoice() {
    const success = AudioService.playRecordedVoice();
    if (!success) {
      R.showToast('Chưa có bản ghi âm giọng nói của bạn hoặc micro chưa được cấp quyền.', 'warning');
    }
  }

  /**
   * Gắn bộ chuyển đổi thanh điệu trực tiếp (ví dụ: lao3 -> lǎo) và phím Enter dùng chung
   */

  function updateMicPermissionUI(state) {
    const readyBadge = document.getElementById('micPermissionReadyBadge');
    const actionBox = document.getElementById('micPermissionActionBox');
    const grantBtn = document.getElementById('btnGrantMicInline');
    const deniedHint = document.getElementById('micDeniedInlineHint');

    if (state === 'granted') {
      if (readyBadge) readyBadge.classList.remove('hidden');
      if (actionBox) actionBox.classList.add('hidden');
    } else if (state === 'denied') {
      if (readyBadge) readyBadge.classList.add('hidden');
      if (actionBox) actionBox.classList.remove('hidden');
      if (grantBtn) grantBtn.classList.add('hidden');
      if (deniedHint) deniedHint.classList.remove('hidden');
    } else {
      if (readyBadge) readyBadge.classList.add('hidden');
      if (actionBox) actionBox.classList.remove('hidden');
      if (grantBtn) grantBtn.classList.remove('hidden');
      if (deniedHint) deniedHint.classList.add('hidden');
    }
    R.refreshIcons();
  }

  async function checkMicPermissionStatus() {
    if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
      updateMicPermissionUI('denied');
      return 'denied';
    }
    if (typeof navigator !== 'undefined' && navigator.permissions && navigator.permissions.query) {
      try {
        const status = await navigator.permissions.query({ name: 'microphone' });
        updateMicPermissionUI(status.state);
        status.onchange = () => updateMicPermissionUI(status.state);
        return status.state;
      } catch (e) {
        // Fallback nếu trình duyệt không hỗ trợ permissions.query('microphone')
      }
    }
    updateMicPermissionUI('prompt');
    return 'prompt';
  }

  function requestMicDirectInline() {
    if (window.location.protocol === 'file:') {
      showMicPermissionModal(true);
      return;
    }
    AudioService.requestMicrophoneAccess()
      .then(() => {
        updateMicPermissionUI('granted');
        R.showToast('Đã cấp quyền Micro! Bạn có thể bấm nút Micro để ghi âm ngay.');
      })
      .catch(() => {
        updateMicPermissionUI('denied');
      });
  }

  function showMicPermissionModal(forceProtocolAlert = false) {
    const modal = document.getElementById('modalMicPermission');
    if (!modal) return;
    const alertEl = document.getElementById('micProtocolAlert');
    const isFileProtocol = (window.location.protocol === 'file:') || forceProtocolAlert;
    if (alertEl) {
      if (isFileProtocol) {
        alertEl.classList.remove('hidden');
      } else {
        alertEl.classList.add('hidden');
      }
    }
    const feedbackEl = document.getElementById('micStatusFeedback');
    if (feedbackEl) {
      feedbackEl.classList.add('hidden');
      feedbackEl.textContent = '';
    }
    modal.classList.remove('hidden');
    R.refreshIcons();
  }

  function closeMicPermissionModal() {
    const modal = document.getElementById('modalMicPermission');
    if (modal) modal.classList.add('hidden');
  }

  function openLocalhostServer() {
    window.location.href = 'http://localhost:8080';
  }

  function requestMicPermissionDirectly() {
    const btn = document.getElementById('btnRequestMicDirectly');
    const feedbackEl = document.getElementById('micStatusFeedback');
    if (btn) btn.disabled = true;

    if (feedbackEl) {
      feedbackEl.classList.remove('hidden');
      feedbackEl.className = 'p-3 rounded-2xl text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-2';
      feedbackEl.innerHTML = '<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i> Đang kết nối yêu cầu quyền Micro từ trình duyệt...';
      R.refreshIcons();
    }

    AudioService.requestMicrophoneAccess()
      .then(() => {
        if (feedbackEl) {
          feedbackEl.className = 'p-3 rounded-2xl text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-2';
          feedbackEl.innerHTML = '<i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600"></i> Cấp quyền Micro thành công! Micro đã sẵn sàng.';
          R.refreshIcons();
        }
        R.showToast('✅ Đã cấp quyền Micro thành công! Bạn có thể luyện nói ngay.');
        setTimeout(() => {
          closeMicPermissionModal();
          if (btn) btn.disabled = false;
        }, 1200);
      })
      .catch((err) => {
        if (btn) btn.disabled = false;
        if (feedbackEl) {
          feedbackEl.className = 'p-3 rounded-2xl text-xs font-semibold bg-rose-50 text-rose-800 border border-rose-200 flex items-start gap-2';
          const isFile = (window.location.protocol === 'file:');
          const msg = isFile 
            ? 'Không thể bật Micro trực tiếp trên file://. Vui lòng bấm "Mở qua Localhost" hoặc chạy KHOI_DONG.bat!'
            : 'Trình duyệt đang chặn Micro. Bạn hãy bấm vào biểu tượng Ổ khóa 🔒 ở góc trái thanh địa chỉ để chuyển sang "Cho phép" (Allow)!';
          feedbackEl.innerHTML = `<i data-lucide="alert-circle" class="w-4 h-4 text-rose-600 shrink-0 mt-0.5"></i> <div>${msg}</div>`;
          R.refreshIcons();
        }
      });
  }

  Object.assign(R, {
    updateDictationSessionStats,
    initDictationView,
    handleDictationFilterChange,
    setDictationMode,
    setDictationSpeed,
    renderCurrentDictation,
    playCurrentDictationAudio,
    renderDictationResultCard,
    checkDictationAnswer,
    skipCurrentDictation,
    nextDictationExercise,
    renderDictationVirtualKeyboard,
    insertDictationPinyinChar,
    updateSpeakingSentenceDisplay,
    toggleSpeakingRecording,
    resetSpeakingUI,
    cancelSpeakingPractice,
    startSpeakingPractice,
    stopSpeakingPracticeAndEvaluate,
    evaluateSpokenResult,
    playRecordedStudentVoice,
    checkMicPermissionStatus,
    requestMicDirectInline,
    showMicPermissionModal,
    closeMicPermissionModal,
    openLocalhostServer,
    requestMicPermissionDirectly
  });
})(typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this));
