/**
 * Grammar Cards Feature (HSK 1-6).
 * Provides 3D flip card learning, reference list, audio examples, mini-quiz, and progress saving.
 */
(function (root) {
  const R = root.AppRegistry || (root.AppRegistry = {});

  const grammarState = {
    level: 'all',
    search: '',
    viewMode: 'flip', // 'flip' | 'list'
    filtered: [],
    currentIndex: 0,
    isFlipped: false,
    quizAnswered: false,
    quizCorrectCount: 0,
    quizAttemptCount: 0,
    masteredIds: new Set(),
    sessionStartMs: 0
  };

  function getAllGrammarCards() {
    return Array.isArray(root.GrammarData) ? root.GrammarData : [];
  }

  function getMasteredStorageKey() {
    const student = root.DataStore && root.DataStore.getCurrentStudent ? root.DataStore.getCurrentStudent() : null;
    const id = student && student.id ? student.id : 'guest';
    return 'cvm_grammar_mastered_' + id;
  }

  function loadMasteredIds() {
    grammarState.masteredIds = new Set();
    try {
      const raw = root.localStorage ? root.localStorage.getItem(getMasteredStorageKey()) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach((id) => grammarState.masteredIds.add(id));
        }
      }
    } catch (_) {
      // Ignore storage read errors
    }
  }

  function persistMasteredIds() {
    try {
      if (root.localStorage) {
        root.localStorage.setItem(getMasteredStorageKey(), JSON.stringify(Array.from(grammarState.masteredIds)));
      }
    } catch (_) {
      // Ignore storage write errors
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function updateCountsAndFilterButtons() {
    const allCards = getAllGrammarCards();
    const masteredEl = document.getElementById('grammarMasteredCount');
    const totalEl = document.getElementById('grammarTotalCount');
    if (masteredEl) masteredEl.textContent = String(grammarState.masteredIds.size);
    if (totalEl) totalEl.textContent = String(allCards.length);

    document.querySelectorAll('.grammar-lvl-btn').forEach((btn) => {
      const lvl = btn.getAttribute('data-level');
      const active = lvl === grammarState.level;
      btn.className = active
        ? 'grammar-lvl-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-600 text-white shadow-sm transition cursor-pointer'
        : 'grammar-lvl-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition cursor-pointer';
    });
  }

  function renderCurrentGrammarCard() {
    const list = grammarState.filtered;
    const emptyEl = document.getElementById('grammarEmptyState');
    const flipPane = document.getElementById('grammarFlashcardPane');
    const listPane = document.getElementById('grammarListPane');

    if (!list.length) {
      if (emptyEl) emptyEl.classList.remove('hidden');
      if (flipPane) flipPane.classList.add('hidden');
      if (listPane) listPane.classList.add('hidden');
      return;
    }

    if (emptyEl) emptyEl.classList.add('hidden');
    if (grammarState.viewMode === 'list') {
      if (flipPane) flipPane.classList.add('hidden');
      if (listPane) listPane.classList.remove('hidden');
      renderGrammarList();
      return;
    }

    if (flipPane) flipPane.classList.remove('hidden');
    if (listPane) listPane.classList.add('hidden');

    if (grammarState.currentIndex >= list.length) grammarState.currentIndex = 0;
    if (grammarState.currentIndex < 0) grammarState.currentIndex = list.length - 1;

    const card = list[grammarState.currentIndex];
    const isMastered = grammarState.masteredIds.has(card.id);

    const counterEl = document.getElementById('grammarCardCounter');
    if (counterEl) counterEl.textContent = `Thẻ ${grammarState.currentIndex + 1} / ${list.length}`;

    const innerEl = document.getElementById('grammarCardInner');
    if (innerEl) {
      innerEl.style.transform = grammarState.isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
    }

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text || '';
    };

    setText('grammarFrontLevel', card.level);
    setText('grammarFrontCategory', card.category);
    setText('grammarFrontTitle', card.title);
    setText('grammarFrontFormula', card.formula);

    setText('grammarBackLevel', `${card.level} • ${card.category}`);
    setText('grammarBackTitle', card.title);
    setText('grammarBackUsage', card.usage);
    setText('grammarBackNote', card.note ? `Lưu ý: ${card.note}` : '');

    const badgeEl = document.getElementById('grammarMasteredBadge');
    if (badgeEl) badgeEl.classList.toggle('hidden', !isMastered);

    const masterBtn = document.getElementById('grammarMarkMasteredBtn');
    if (masterBtn) {
      masterBtn.innerHTML = isMastered
        ? '<i data-lucide="check-circle-2" class="w-4 h-4"></i><span>Đã thuộc (nhấn để bỏ)</span>'
        : '<i data-lucide="check-circle-2" class="w-4 h-4"></i><span>Đánh dấu đã thuộc</span>';
      masterBtn.className = isMastered
        ? 'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-800 text-white text-sm font-bold shadow-sm transition cursor-pointer'
        : 'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition cursor-pointer';
    }

    const examplesEl = document.getElementById('grammarBackExamples');
    if (examplesEl) {
      examplesEl.innerHTML = (card.examples || []).map((ex) => {
        const safeZh = escapeHtml(ex.zh).replace(/'/g, '&#39;');
        return `
          <div class="flex items-start justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3">
            <div class="space-y-0.5">
              <p class="text-base font-bold text-slate-800">${escapeHtml(ex.zh)}</p>
              <p class="text-xs font-medium text-amber-700">${escapeHtml(ex.pinyin)}</p>
              <p class="text-xs text-slate-600">${escapeHtml(ex.vi)}</p>
            </div>
            <button type="button" onclick="event.stopPropagation(); App.speakGrammarExample('${safeZh}')" class="p-2 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 shrink-0 transition cursor-pointer" title="Nghe phát âm ví dụ">
              <i data-lucide="volume-2" class="w-4 h-4"></i>
            </button>
          </div>
        `;
      }).join('');
    }

    renderMiniQuiz(card);
    if (R.refreshIcons) R.refreshIcons();
  }

  function renderMiniQuiz(card) {
    grammarState.quizAnswered = false;
    const quiz = card.quiz;
    const quizWrap = document.getElementById('grammarMiniQuiz');
    if (!quizWrap) return;

    if (!quiz || !Array.isArray(quiz.options)) {
      quizWrap.classList.add('hidden');
      return;
    }
    quizWrap.classList.remove('hidden');

    const statusEl = document.getElementById('grammarQuizStatus');
    const promptEl = document.getElementById('grammarQuizPrompt');
    const optionsEl = document.getElementById('grammarQuizOptions');
    const feedbackEl = document.getElementById('grammarQuizFeedback');

    if (statusEl) {
      statusEl.textContent = 'Chọn đáp án đúng';
      statusEl.className = 'text-xs font-semibold text-slate-400';
    }
    if (promptEl) promptEl.textContent = quiz.prompt;
    if (feedbackEl) {
      feedbackEl.classList.add('hidden');
      feedbackEl.textContent = '';
    }
    if (optionsEl) {
      optionsEl.innerHTML = quiz.options.map((opt, idx) => `
        <button type="button" data-quiz-idx="${idx}" onclick="App.answerGrammarQuiz(${idx})" class="grammar-quiz-opt text-left px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 text-sm font-semibold text-slate-700 transition cursor-pointer">
          <span class="inline-block w-5 text-indigo-600 font-bold">${String.fromCharCode(65 + idx)}.</span> ${escapeHtml(opt)}
        </button>
      `).join('');
    }
  }

  function renderGrammarList() {
    const listPane = document.getElementById('grammarListPane');
    if (!listPane) return;

    listPane.innerHTML = grammarState.filtered.map((card, idx) => {
      const isMastered = grammarState.masteredIds.has(card.id);
      const firstEx = (card.examples && card.examples[0]) || null;
      return `
        <div class="bg-white border ${isMastered ? 'border-emerald-300' : 'border-slate-200'} rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-3 hover:border-amber-300 transition">
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800">${escapeHtml(card.level)}</span>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">${escapeHtml(card.category)}</span>
              </div>
              ${isMastered ? '<span class="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">Đã thuộc</span>' : ''}
            </div>
            <h3 class="text-base font-extrabold text-slate-800">${escapeHtml(card.title)}</h3>
            <p class="px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-100 text-sm font-bold text-amber-800">${escapeHtml(card.formula)}</p>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(card.usage)}</p>
            ${firstEx ? `
              <div class="bg-slate-50 rounded-xl p-2.5 text-xs space-y-0.5 border border-slate-100">
                <p class="font-bold text-slate-800">${escapeHtml(firstEx.zh)} <span class="font-normal text-amber-700">(${escapeHtml(firstEx.pinyin)})</span></p>
                <p class="text-slate-500">${escapeHtml(firstEx.vi)}</p>
              </div>
            ` : ''}
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-slate-100">
            <button type="button" onclick="App.openGrammarCardAt(${idx})" class="text-xs font-bold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1 cursor-pointer">
              <i data-lucide="layers" class="w-3.5 h-3.5"></i> Học bằng thẻ lật
            </button>
            ${firstEx ? `
              <button type="button" onclick="App.speakGrammarExample('${escapeHtml(firstEx.zh).replace(/'/g, '&#39;')}')" class="text-xs font-bold text-slate-600 hover:text-amber-700 inline-flex items-center gap-1 cursor-pointer">
                <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> Nghe ví dụ
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    if (R.refreshIcons) R.refreshIcons();
  }

  function initGrammarView() {
    loadMasteredIds();
    grammarState.sessionStartMs = Date.now();
    grammarState.quizCorrectCount = 0;
    grammarState.quizAttemptCount = 0;
    filterGrammarCards(grammarState.level);
  }

  function filterGrammarCards(level) {
    if (typeof level === 'string') {
      grammarState.level = level;
    }
    const searchEl = document.getElementById('grammarSearchInput');
    grammarState.search = searchEl ? searchEl.value.trim().toLowerCase() : '';

    const allCards = getAllGrammarCards();
    grammarState.filtered = allCards.filter((card) => {
      if (grammarState.level !== 'all' && card.level !== grammarState.level) return false;
      if (!grammarState.search) return true;
      const hay = [
        card.level,
        card.category,
        card.title,
        card.formula,
        card.usage,
        card.note || '',
        ...(card.examples || []).map((e) => `${e.zh} ${e.pinyin} ${e.vi}`)
      ].join(' ').toLowerCase();
      return hay.includes(grammarState.search);
    });

    grammarState.currentIndex = 0;
    grammarState.isFlipped = false;
    updateCountsAndFilterButtons();
    renderCurrentGrammarCard();
  }

  function setGrammarViewMode(mode) {
    grammarState.viewMode = mode === 'list' ? 'list' : 'flip';
    const flipBtn = document.getElementById('grammarModeFlipBtn');
    const listBtn = document.getElementById('grammarModeListBtn');
    if (flipBtn && listBtn) {
      const isFlip = grammarState.viewMode === 'flip';
      flipBtn.className = isFlip
        ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-amber-700 shadow-sm transition cursor-pointer'
        : 'px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-800 transition cursor-pointer';
      listBtn.className = !isFlip
        ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-amber-700 shadow-sm transition cursor-pointer'
        : 'px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-800 transition cursor-pointer';
    }
    renderCurrentGrammarCard();
  }

  function openGrammarCardAt(index) {
    grammarState.currentIndex = Number(index) || 0;
    grammarState.isFlipped = false;
    setGrammarViewMode('flip');
  }

  function flipGrammarCard() {
    grammarState.isFlipped = !grammarState.isFlipped;
    const innerEl = document.getElementById('grammarCardInner');
    if (innerEl) {
      innerEl.style.transform = grammarState.isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
    }
  }

  function nextGrammarCard() {
    if (!grammarState.filtered.length) return;
    grammarState.currentIndex = (grammarState.currentIndex + 1) % grammarState.filtered.length;
    grammarState.isFlipped = false;
    renderCurrentGrammarCard();
  }

  function prevGrammarCard() {
    if (!grammarState.filtered.length) return;
    grammarState.currentIndex = (grammarState.currentIndex - 1 + grammarState.filtered.length) % grammarState.filtered.length;
    grammarState.isFlipped = false;
    renderCurrentGrammarCard();
  }

  function answerGrammarQuiz(selectedIndex) {
    if (grammarState.quizAnswered || !grammarState.filtered.length) return;
    const card = grammarState.filtered[grammarState.currentIndex];
    const quiz = card && card.quiz;
    if (!quiz) return;

    grammarState.quizAnswered = true;
    grammarState.quizAttemptCount += 1;
    const isCorrect = selectedIndex === quiz.answer;
    if (isCorrect) grammarState.quizCorrectCount += 1;

    if (root.AudioService) {
      if (isCorrect && root.AudioService.playCorrectSound) root.AudioService.playCorrectSound();
      if (!isCorrect && root.AudioService.playWrongSound) root.AudioService.playWrongSound();
    }

    document.querySelectorAll('.grammar-quiz-opt').forEach((btn) => {
      const idx = Number(btn.getAttribute('data-quiz-idx'));
      if (idx === quiz.answer) {
        btn.className = 'grammar-quiz-opt text-left px-4 py-2.5 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-sm font-bold text-emerald-800 transition';
      } else if (idx === selectedIndex) {
        btn.className = 'grammar-quiz-opt text-left px-4 py-2.5 rounded-xl border-2 border-rose-400 bg-rose-50 text-sm font-bold text-rose-700 transition';
      } else {
        btn.className = 'grammar-quiz-opt text-left px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-400 transition';
      }
    });

    const statusEl = document.getElementById('grammarQuizStatus');
    if (statusEl) {
      statusEl.textContent = isCorrect ? 'Chính xác!' : 'Chưa đúng';
      statusEl.className = isCorrect ? 'text-xs font-extrabold text-emerald-600' : 'text-xs font-extrabold text-rose-600';
    }

    const feedbackEl = document.getElementById('grammarQuizFeedback');
    if (feedbackEl) {
      feedbackEl.classList.remove('hidden');
      feedbackEl.className = isCorrect
        ? 'text-xs sm:text-sm font-medium rounded-xl p-3 bg-emerald-50 text-emerald-800 border border-emerald-200'
        : 'text-xs sm:text-sm font-medium rounded-xl p-3 bg-rose-50 text-rose-800 border border-rose-200';
      feedbackEl.textContent = `${isCorrect ? 'Đúng rồi!' : 'Chưa đúng.'} ${quiz.explain || ''}`;
    }
  }

  function markGrammarMastered() {
    if (!grammarState.filtered.length) return;
    const card = grammarState.filtered[grammarState.currentIndex];
    if (!card) return;

    if (grammarState.masteredIds.has(card.id)) {
      grammarState.masteredIds.delete(card.id);
    } else {
      grammarState.masteredIds.add(card.id);
    }
    persistMasteredIds();
    updateCountsAndFilterButtons();
    renderCurrentGrammarCard();
  }

  function speakGrammarExample(text) {
    if (!text || !root.AudioService || !root.AudioService.speakChinese) return;
    root.AudioService.speakChinese(text, 0.95);
  }

  function saveGrammarProgress() {
    persistMasteredIds();
    const student = root.DataStore && root.DataStore.getCurrentStudent ? root.DataStore.getCurrentStudent() : null;
    const allCards = getAllGrammarCards();
    const masteredList = allCards.filter((c) => grammarState.masteredIds.has(c.id));
    const accuracy = grammarState.quizAttemptCount > 0
      ? Math.round((grammarState.quizCorrectCount / grammarState.quizAttemptCount) * 100)
      : (allCards.length > 0 ? Math.round((masteredList.length / allCards.length) * 100) : 0);

    if (student && root.DataStore && root.DataStore.recordLearnedContent) {
      const durationSec = Math.max(1, Math.round((Date.now() - (grammarState.sessionStartMs || Date.now())) / 1000));
      const items = (masteredList.length ? masteredList : grammarState.filtered.slice(0, 5)).map((c) => ({
        wordId: c.id,
        hanzi: c.formula,
        pinyin: c.level,
        meaning: c.title,
        isCorrect: true
      }));
      root.DataStore.recordLearnedContent(student.id, {
        mode: 'grammar',
        setId: 'grammar_hsk1_6',
        setName: grammarState.level === 'all' ? 'Ngữ pháp HSK 1–6' : `Ngữ pháp ${grammarState.level}`,
        title: `Đã thuộc ${masteredList.length}/${allCards.length} cấu trúc ngữ pháp`,
        accuracy,
        durationSec,
        items
      });
    }

    if (R.showToast) {
      R.showToast(`Đã lưu tiến độ ngữ pháp (${masteredList.length}/${allCards.length} cấu trúc đã thuộc).`, 'success');
    }
  }

  R.initGrammarView = initGrammarView;
  R.filterGrammarCards = filterGrammarCards;
  R.setGrammarViewMode = setGrammarViewMode;
  R.openGrammarCardAt = openGrammarCardAt;
  R.flipGrammarCard = flipGrammarCard;
  R.nextGrammarCard = nextGrammarCard;
  R.prevGrammarCard = prevGrammarCard;
  R.answerGrammarQuiz = answerGrammarQuiz;
  R.markGrammarMastered = markGrammarMastered;
  R.speakGrammarExample = speakGrammarExample;
  R.saveGrammarProgress = saveGrammarProgress;
})(typeof window !== 'undefined' ? window : globalThis);
