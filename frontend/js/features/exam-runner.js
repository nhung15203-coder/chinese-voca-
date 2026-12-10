/**
 * CHINESE VOCABULARY MASTER - STUDENT EXAM RUNNER
 * Điều phối phòng thi học sinh: nhận đề, đếm giờ, làm bài, chấm điểm và lưu kết quả.
 */
(function (root) {
  'use strict';
  const R = root.AppRegistry || (root.AppRegistry = {});

  const examState = {
    currentExam: null,
    questions: [],
    answers: {},
    flagged: new Set(),
    currentIndex: 0,
    remainingSec: 0,
    timerId: null,
    startedAtMs: 0,
    lastSubmission: null
  };

  function stopExamTimer() {
    if (examState.timerId) {
      clearInterval(examState.timerId);
      examState.timerId = null;
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function gatherVocabPool(setIds) {
    const sets = root.DataStore ? root.DataStore.getVocabularySets() : [];
    const targetSets = Array.isArray(setIds) && setIds.length
      ? sets.filter((s) => setIds.includes(s.id))
      : sets;
    const pool = [];
    targetSets.forEach((s) => {
      if (Array.isArray(s.words)) pool.push(...s.words);
    });
    return pool;
  }

  function showPane(paneId) {
    ['examLobbyPane', 'examActivePane', 'examResultPane'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('hidden', id !== paneId);
    });
  }

  function renderQuickSetOptions() {
    const select = document.getElementById('quickExamSetSelect');
    if (!select || !root.DataStore) return;
    const sets = root.DataStore.getVocabularySets();
    select.innerHTML = [
      '<option value="ALL">Tổng hợp tất cả bộ từ (HSK 1–6)</option>',
      ...sets.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${(s.words || []).length} từ)</option>`)
    ].join('');
  }

  function renderAssignedExamsList() {
    const listEl = document.getElementById('examAssignedList');
    const countEl = document.getElementById('examAssignedCount');
    if (!listEl || !root.ExamStore) return;

    const exams = root.ExamStore.getExams().filter((e) => e.isOpen !== false);
    if (countEl) countEl.textContent = `${exams.length} bài`;

    if (!exams.length) {
      listEl.innerHTML = '<div class="p-6 text-center text-xs text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">Hiện chưa có bài thi nào được giáo viên phát. Bạn có thể dán mã đề hoặc tự tạo đề thi thử bên cạnh.</div>';
      return;
    }

    const student = root.DataStore ? root.DataStore.getCurrentStudent() : null;
    const submissions = root.ExamStore.getSubmissions();

    listEl.innerHTML = exams.map((ex) => {
      const mySub = student ? submissions.find((s) => s.examId === ex.id && s.studentId === student.id) : null;
      return `
        <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-extrabold text-sm text-slate-900">${escapeHtml(ex.title)}</span>
              ${mySub ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">Đã nộp: ${mySub.score10}/10</span>` : '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-700">Chưa làm</span>'}
            </div>
            <p class="text-xs text-slate-500 mt-1">${ex.totalQuestions} câu • ${ex.durationMin} phút • Mã đề: ${escapeHtml(ex.id)}</p>
          </div>
          <button onclick="App.startExamConfigById('${escapeHtml(ex.id)}')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition cursor-pointer shrink-0">
            ${mySub ? 'Làm lại' : 'Vào thi ngay'}
          </button>
        </div>
      `;
    }).join('');
  }

  function initExamView() {
    stopExamTimer();
    showPane('examLobbyPane');
    renderQuickSetOptions();
    renderAssignedExamsList();
    if (R.refreshIcons) R.refreshIcons();
  }

  function startExamSession(examConfig) {
    if (!examConfig || !root.ExamGenerator) return;
    stopExamTimer();

    const student = root.DataStore ? root.DataStore.getCurrentStudent() : null;
    const studentSeed = `${examConfig.seed || examConfig.id}_${student ? student.id : 'guest'}`;
    const cfgWithSeed = { ...examConfig, seed: studentSeed };

    const vocabPool = gatherVocabPool(cfgWithSeed.setIds);
    const grammarPool = Array.isArray(root.GrammarData) ? root.GrammarData : [];
    const questions = root.ExamGenerator.generateExamQuestions(cfgWithSeed, vocabPool, grammarPool);

    if (!questions.length) {
      if (R.showToast) R.showToast('Không đủ dữ liệu từ vựng/ngữ pháp để tạo đề thi.', 'error');
      return;
    }

    examState.currentExam = examConfig;
    examState.questions = questions;
    examState.answers = {};
    examState.flagged = new Set();
    examState.currentIndex = 0;
    examState.remainingSec = Math.max(60, (Number(examConfig.durationMin) || 15) * 60);
    examState.startedAtMs = Date.now();

    showPane('examActivePane');
    renderExamQuestion();
    renderExamPalette();
    updateExamTimerDisplay();

    examState.timerId = setInterval(() => {
      examState.remainingSec -= 1;
      updateExamTimerDisplay();
      if (examState.remainingSec <= 0) {
        stopExamTimer();
        submitExam(true);
      }
    }, 1000);
  }

  function updateExamTimerDisplay() {
    const textEl = document.getElementById('examTimerText');
    const badgeEl = document.getElementById('examTimerBadge');
    if (textEl) textEl.textContent = formatDuration(Math.max(0, examState.remainingSec));
    if (badgeEl) {
      const urgent = examState.remainingSec <= 60;
      badgeEl.className = urgent
        ? 'px-3.5 py-2 rounded-xl bg-rose-100 border border-rose-300 text-rose-700 font-extrabold text-sm flex items-center gap-1.5 animate-pulse'
        : 'px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 font-extrabold text-sm flex items-center gap-1.5';
    }
  }

  function renderExamQuestion() {
    const q = examState.questions[examState.currentIndex];
    if (!q) return;

    const answeredCount = Object.keys(examState.answers).length;
    const titleEl = document.getElementById('examActiveTitle');
    const progEl = document.getElementById('examActiveProgress');
    if (titleEl) titleEl.textContent = examState.currentExam ? examState.currentExam.title : 'Bài kiểm tra';
    if (progEl) progEl.textContent = `Đã trả lời ${answeredCount} / ${examState.questions.length} câu`;

    document.getElementById('examQNumber').textContent = `Câu ${examState.currentIndex + 1} / ${examState.questions.length}`;
    document.getElementById('examQTypeBadge').textContent = q.typeLabel || 'Trắc nghiệm';
    document.getElementById('examQPrompt').textContent = q.prompt || '';
    document.getElementById('examQSubPrompt').textContent = q.subPrompt || '';

    const audioBtn = document.getElementById('examQAudioBtn');
    if (audioBtn) {
      audioBtn.classList.toggle('hidden', !q.audioText);
    }

    const flagBtn = document.getElementById('examFlagBtn');
    if (flagBtn) {
      const isFlagged = examState.flagged.has(examState.currentIndex);
      flagBtn.className = isFlagged
        ? 'px-3 py-1.5 rounded-xl border border-amber-400 bg-amber-400 text-white text-xs font-bold transition cursor-pointer flex items-center gap-1'
        : 'px-3 py-1.5 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold transition cursor-pointer flex items-center gap-1';
    }

    const chosen = examState.answers[examState.currentIndex];
    const optEl = document.getElementById('examQOptions');
    if (optEl) {
      optEl.innerHTML = q.options.map((opt, idx) => {
        const selected = chosen === idx;
        return `
          <button type="button" onclick="App.selectExamAnswer(${idx})" class="text-left px-4 py-3 rounded-xl border-2 ${selected ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-bold' : 'border-slate-200 bg-slate-50 hover:border-indigo-300 text-slate-700 font-semibold'} text-sm transition cursor-pointer">
            <span class="inline-block w-6 font-extrabold ${selected ? 'text-indigo-700' : 'text-slate-500'}">${String.fromCharCode(65 + idx)}.</span> ${escapeHtml(opt)}
          </button>
        `;
      }).join('');
    }

    if (q.type === 'listen_to_meaning' && q.audioText && root.AudioService) {
      root.AudioService.speakChinese(q.audioText, 0.95);
    }
    if (R.refreshIcons) R.refreshIcons();
  }

  function renderExamPalette() {
    const palEl = document.getElementById('examQuestionPalette');
    if (!palEl) return;
    palEl.innerHTML = examState.questions.map((_, idx) => {
      const isCurrent = idx === examState.currentIndex;
      const isAnswered = typeof examState.answers[idx] === 'number';
      const isFlagged = examState.flagged.has(idx);
      let cls = 'bg-slate-100 text-slate-700 border-slate-200';
      if (isFlagged) cls = 'bg-amber-400 text-white border-amber-500';
      else if (isAnswered) cls = 'bg-indigo-600 text-white border-indigo-700';
      return `
        <button type="button" onclick="App.goToExamQuestion(${idx})" class="py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${cls} ${isCurrent ? 'ring-2 ring-offset-1 ring-slate-900' : ''}">
          ${idx + 1}
        </button>
      `;
    }).join('');
  }

  function selectExamAnswer(optIdx) {
    examState.answers[examState.currentIndex] = optIdx;
    renderExamQuestion();
    renderExamPalette();
  }

  function toggleFlagExamQuestion() {
    if (examState.flagged.has(examState.currentIndex)) examState.flagged.delete(examState.currentIndex);
    else examState.flagged.add(examState.currentIndex);
    renderExamQuestion();
    renderExamPalette();
  }

  function goToExamQuestion(idx) {
    if (idx < 0 || idx >= examState.questions.length) return;
    examState.currentIndex = idx;
    renderExamQuestion();
    renderExamPalette();
  }

  function nextExamQuestion() {
    goToExamQuestion((examState.currentIndex + 1) % examState.questions.length);
  }

  function prevExamQuestion() {
    goToExamQuestion((examState.currentIndex - 1 + examState.questions.length) % examState.questions.length);
  }

  function playExamAudio() {
    const q = examState.questions[examState.currentIndex];
    if (q && q.audioText && root.AudioService) {
      root.AudioService.speakChinese(q.audioText, 0.95);
    }
  }

  async function submitExam(isAutoTimeout) {
    if (!isAutoTimeout) {
      const unanswered = examState.questions.length - Object.keys(examState.answers).length;
      if (unanswered > 0 && typeof confirm === 'function') {
        if (!confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài không?`)) return;
      }
    }

    stopExamTimer();
    const graded = root.ExamGenerator.gradeExam(examState.questions, examState.answers);
    const durationSec = Math.max(1, Math.round((Date.now() - examState.startedAtMs) / 1000));
    const student = root.DataStore ? root.DataStore.getCurrentStudent() : null;
    const exam = examState.currentExam || { id: 'quick_exam', title: 'Đề thi thử' };

    const submission = {
      id: 'sub_' + Date.now(),
      examId: exam.id,
      examTitle: exam.title,
      studentId: student ? student.id : 'guest',
      studentName: student ? student.name : 'Học sinh',
      score10: graded.score10,
      score100: graded.score100,
      correctCount: graded.correctCount,
      totalCount: graded.totalCount,
      durationSec,
      submittedAt: new Date().toISOString()
    };
    examState.lastSubmission = submission;

    if (root.ExamStore) {
      await root.ExamStore.recordSubmission(submission);
    }
    if (student && root.DataStore && root.DataStore.recordLearnedContent) {
      root.DataStore.recordLearnedContent(student.id, {
        mode: 'exam',
        setId: exam.id,
        setName: exam.title,
        title: `Bài thi: ${exam.title} (${graded.score10}/10 điểm)`,
        accuracy: graded.score100,
        durationSec,
        items: graded.details.slice(0, 20).map((d) => ({
          wordId: d.id,
          hanzi: d.correctText,
          pinyin: d.typeLabel,
          meaning: d.prompt,
          isCorrect: d.isCorrect
        }))
      });
    }

    showPane('examResultPane');
    document.getElementById('examResultTitle').textContent = exam.title;
    document.getElementById('examResScore10').textContent = String(graded.score10);
    document.getElementById('examResCorrect').textContent = `${graded.correctCount}/${graded.totalCount}`;
    document.getElementById('examResPercent').textContent = `${graded.score100}%`;
    document.getElementById('examResDuration').textContent = `${durationSec}s`;

    const badge = document.getElementById('examResultBadge');
    if (badge) {
      badge.textContent = graded.passed ? 'Đạt yêu cầu (≥ 60%)' : 'Cần ôn tập thêm (< 60%)';
      badge.className = graded.passed
        ? 'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800'
        : 'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800';
    }

    document.getElementById('examResultDetails').innerHTML = graded.details.map((d) => `
      <div class="p-3.5 rounded-xl border ${d.isCorrect ? 'border-emerald-200 bg-emerald-50/50' : 'border-rose-200 bg-rose-50/50'} text-xs space-y-1">
        <div class="flex items-center justify-between gap-2">
          <span class="font-extrabold text-slate-800">Câu ${d.index}: ${escapeHtml(d.prompt)}</span>
          <span class="px-2 py-0.5 rounded-full font-bold ${d.isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">${d.isCorrect ? 'Đúng' : 'Sai'}</span>
        </div>
        <p class="text-slate-600">Bạn chọn: <strong>${escapeHtml(d.chosenText)}</strong> • Đáp án đúng: <strong class="text-emerald-700">${escapeHtml(d.correctText)}</strong></p>
        ${d.explain ? `<p class="text-slate-500">${escapeHtml(d.explain)}</p>` : ''}
      </div>
    `).join('');

    if (R.refreshIcons) R.refreshIcons();
  }

  function startQuickPracticeExam() {
    const setVal = document.getElementById('quickExamSetSelect')?.value || 'ALL';
    const totalQuestions = Number(document.getElementById('quickExamCount')?.value || 20);
    const durationMin = Number(document.getElementById('quickExamDuration')?.value || 15);
    const types = Array.from(document.querySelectorAll('.quick-exam-type:checked')).map((el) => el.value);

    startExamSession({
      id: 'quick_' + Date.now(),
      title: `Đề thi thử tự động (${totalQuestions} câu)`,
      setIds: setVal === 'ALL' ? [] : [setVal],
      grammarLevels: [],
      totalQuestions,
      durationMin,
      types: types.length ? types : ['hanzi_to_vi', 'pinyin_to_hanzi', 'listen_to_meaning', 'grammar'],
      seed: 'quick_' + Date.now()
    });
  }

  function startExamConfigById(examId) {
    const exam = root.ExamStore ? root.ExamStore.getExamById(examId) : null;
    if (!exam) {
      if (R.showToast) R.showToast('Không tìm thấy bài thi này.', 'error');
      return;
    }
    startExamSession(exam);
  }

  function openExamFromInput() {
    const raw = (document.getElementById('examTokenInput')?.value || '').trim();
    if (!raw) return;
    let token = raw;
    if (raw.includes('exam=')) {
      try {
        const url = new URL(raw, root.location.href);
        token = url.searchParams.get('exam') || raw;
      } catch (_) {}
    }
    const decoded = root.ExamGenerator ? root.ExamGenerator.decodeExamConfig(token) : null;
    if (decoded && decoded.title) {
      if (root.ExamStore) root.ExamStore.saveExam(decoded);
      startExamSession(decoded);
      return;
    }
    startExamConfigById(raw);
  }

  function checkUrlForExamToken() {
    if (!root.location || !root.location.search || !root.ExamGenerator) return false;
    const params = new URLSearchParams(root.location.search);
    const token = params.get('exam');
    if (!token) return false;
    const decoded = root.ExamGenerator.decodeExamConfig(token);
    if (!decoded) return false;
    if (root.ExamStore) root.ExamStore.saveExam(decoded);
    if (R.navigateTo) R.navigateTo('exam');
    startExamSession(decoded);
    return true;
  }

  function copyExamResultCode() {
    const sub = examState.lastSubmission;
    if (!sub) return;
    const summary = `[PHIẾU ĐIỂM] ${sub.studentName} | Đề: ${sub.examTitle} (${sub.examId}) | Điểm: ${sub.score10}/10 (${sub.correctCount}/${sub.totalCount}) | Thời gian: ${sub.durationSec}s`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary);
    }
    if (R.showToast) R.showToast('Đã sao chép phiếu điểm! Bạn có thể dán gửi cho giáo viên.', 'success');
  }

  R.initExamView = initExamView;
  R.startQuickPracticeExam = startQuickPracticeExam;
  R.startExamConfigById = startExamConfigById;
  R.openExamFromInput = openExamFromInput;
  R.checkUrlForExamToken = checkUrlForExamToken;
  R.selectExamAnswer = selectExamAnswer;
  R.toggleFlagExamQuestion = toggleFlagExamQuestion;
  R.goToExamQuestion = goToExamQuestion;
  R.nextExamQuestion = nextExamQuestion;
  R.prevExamQuestion = prevExamQuestion;
  R.playExamAudio = playExamAudio;
  R.submitExam = submitExam;
  R.copyExamResultCode = copyExamResultCode;
})(typeof window !== 'undefined' ? window : globalThis);
