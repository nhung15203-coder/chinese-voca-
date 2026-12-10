/**
 * CHINESE VOCABULARY MASTER - TEACHER EXAM PUBLISHER & GRADEBOOK
 */
(function (root) {
  'use strict';
  const R = root.AppRegistry || (root.AppRegistry = {});
  let selectedExamFilterId = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderTeacherExamsTab() {
    const selectEl = document.getElementById('teacherExamSetSelect');
    if (selectEl && root.DataStore) {
      const sets = root.DataStore.getVocabularySets();
      selectEl.innerHTML = [
        '<option value="ALL">Tổng hợp tất cả bộ từ (HSK 1–6)</option>',
        ...sets.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${(s.words || []).length} từ)</option>`)
      ].join('');
    }
    renderTeacherExamsList();
    renderTeacherSubmissionsList();
    if (R.refreshIcons) R.refreshIcons();
  }

  function renderTeacherExamsList() {
    const listEl = document.getElementById('teacherExamsList');
    const countEl = document.getElementById('teacherExamsCount');
    if (!listEl || !root.ExamStore) return;

    const exams = root.ExamStore.getExams();
    if (countEl) countEl.textContent = `${exams.length} đề`;

    if (!exams.length) {
      listEl.innerHTML = '<p class="text-xs text-slate-400 text-center py-6">Chưa có bài thi nào được phát.</p>';
      return;
    }

    listEl.innerHTML = exams.map((ex) => {
      const isOpen = ex.isOpen !== false;
      const subCount = root.ExamStore.getSubmissions(ex.id).length;
      return `
        <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div>
              <p class="font-extrabold text-xs sm:text-sm text-slate-900">${escapeHtml(ex.title)}</p>
              <p class="text-[11px] text-slate-500">${ex.totalQuestions} câu • ${ex.durationMin} phút • ${subCount} bài nộp • Mã: ${escapeHtml(ex.id)}</p>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${isOpen ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}">
              ${isOpen ? 'Đang mở' : 'Đã đóng'}
            </span>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button onclick="App.showExamShareBox('${escapeHtml(ex.id)}')" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold cursor-pointer">Lấy Link &amp; QR</button>
            <button onclick="App.filterSubmissionsByExam('${escapeHtml(ex.id)}')" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-[11px] font-bold cursor-pointer">Xem điểm</button>
            <button onclick="App.toggleTeacherExamStatus('${escapeHtml(ex.id)}', ${!isOpen})" class="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold cursor-pointer">${isOpen ? 'Đóng đề' : 'Mở lại'}</button>
            <button onclick="App.deleteTeacherExam('${escapeHtml(ex.id)}')" class="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-bold cursor-pointer">Xóa</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderTeacherSubmissionsList() {
    const listEl = document.getElementById('teacherExamSubmissionsList');
    if (!listEl || !root.ExamStore) return;

    const subs = root.ExamStore.getSubmissions(selectedExamFilterId);
    if (!subs.length) {
      listEl.innerHTML = '<p class="text-xs text-slate-400 text-center py-6">Chưa có học sinh nào nộp bài.</p>';
      return;
    }

    listEl.innerHTML = subs.map((s) => `
      <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-2 text-xs">
        <div>
          <p class="font-extrabold text-slate-900">${escapeHtml(s.studentName)}</p>
          <p class="text-[11px] text-slate-500">${escapeHtml(s.examTitle)} • ${s.correctCount}/${s.totalCount} câu đúng • ${s.durationSec}s</p>
        </div>
        <span class="px-2.5 py-1 rounded-lg font-black ${s.score10 >= 6 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'}">
          ${s.score10}/10
        </span>
      </div>
    `).join('');
  }

  function createAndPublishExam() {
    if (!root.ExamStore) return;
    const titleInput = document.getElementById('teacherExamTitle');
    const setSelect = document.getElementById('teacherExamSetSelect');
    const countInput = document.getElementById('teacherExamCount');
    const durInput = document.getElementById('teacherExamDuration');

    const title = (titleInput?.value || '').trim() || 'Bài kiểm tra HSK tự động';
    const setVal = setSelect?.value || 'ALL';
    const totalQuestions = Math.max(5, Math.min(100, Number(countInput?.value) || 20));
    const durationMin = Math.max(1, Math.min(180, Number(durInput?.value) || 15));
    const types = Array.from(document.querySelectorAll('.teacher-exam-type:checked')).map((el) => el.value);

    const exam = {
      id: 'EX' + String(Date.now()).slice(-6),
      title,
      setIds: setVal === 'ALL' ? [] : [setVal],
      grammarLevels: [],
      totalQuestions,
      durationMin,
      types: types.length ? types : ['hanzi_to_vi', 'pinyin_to_hanzi', 'listen_to_meaning', 'grammar'],
      seed: 'ex_' + Date.now(),
      isOpen: true,
      createdAt: new Date().toISOString()
    };

    root.ExamStore.saveExam(exam);
    if (titleInput) titleInput.value = '';
    renderTeacherExamsList();
    showExamShareBox(exam.id);
    if (R.showToast) R.showToast(`Đã phát bài thi "${exam.title}" (Mã: ${exam.id})!`, 'success');
  }

  function showExamShareBox(examId) {
    const exam = root.ExamStore ? root.ExamStore.getExamById(examId) : null;
    if (!exam || !root.ExamGenerator) return;

    const token = root.ExamGenerator.encodeExamConfig(exam);
    const baseUrl = root.location ? `${root.location.origin}${root.location.pathname}` : '';
    const shareUrl = `${baseUrl}?exam=${encodeURIComponent(token)}`;

    const box = document.getElementById('examShareInlineBox');
    const urlInput = document.getElementById('examShareUrlInput');
    const qrBox = document.getElementById('examShareQrBox');
    const titleEl = document.getElementById('examShareTitle');

    if (titleEl) titleEl.textContent = `Chia sẻ bài thi: ${exam.title} (Mã ${exam.id})`;
    if (urlInput) urlInput.value = shareUrl;
    if (qrBox) {
      qrBox.innerHTML = '';
      if (root.QRCodeHelper && typeof root.QRCodeHelper.render === 'function') {
        root.QRCodeHelper.render(qrBox, shareUrl, 132);
      } else if (typeof root.QRCode === 'function') {
        new root.QRCode(qrBox, { text: shareUrl, width: 132, height: 132 });
      }
    }
    if (box) box.classList.remove('hidden');
  }

  function copySharedExamUrl() {
    const input = document.getElementById('examShareUrlInput');
    if (!input) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(input.value);
    }
    if (R.showToast) R.showToast('Đã sao chép link bài thi!', 'success');
  }

  function filterSubmissionsByExam(examId) {
    selectedExamFilterId = selectedExamFilterId === examId ? null : examId;
    renderTeacherSubmissionsList();
  }

  function toggleTeacherExamStatus(examId, isOpen) {
    if (!root.ExamStore) return;
    root.ExamStore.toggleExamStatus(examId, isOpen);
    renderTeacherExamsList();
  }

  function deleteTeacherExam(examId) {
    if (!root.ExamStore) return;
    root.ExamStore.deleteExam(examId);
    renderTeacherExamsList();
  }

  function exportExamSubmissionsXlsx() {
    if (!root.ExamStore || typeof root.XLSX === 'undefined') {
      if (R.showToast) R.showToast('Không có dữ liệu hoặc thư viện Excel chưa sẵn sàng.', 'error');
      return;
    }
    const subs = root.ExamStore.getSubmissions(selectedExamFilterId);
    if (!subs.length) {
      if (R.showToast) R.showToast('Chưa có bài nộp nào để xuất.', 'error');
      return;
    }
    const rows = subs.map((s, idx) => ({
      STT: idx + 1,
      'Học sinh': s.studentName,
      'Bài thi': s.examTitle,
      'Mã đề': s.examId,
      'Điểm (10)': s.score10,
      'Tỷ lệ (%)': s.score100,
      'Số câu đúng': `${s.correctCount}/${s.totalCount}`,
      'Thời gian (giây)': s.durationSec,
      'Ngày nộp': s.submittedAt
    }));
    const ws = root.XLSX.utils.json_to_sheet(rows);
    const wb = root.XLSX.utils.book_new();
    root.XLSX.utils.book_append_sheet(wb, ws, 'BangDiem');
    root.XLSX.writeFile(wb, `Bang_Diem_Bai_Thi_${new Date().toISOString().slice(0, 10)}.xlsx`);
  }

  R.renderTeacherExamsTab = renderTeacherExamsTab;
  R.createAndPublishExam = createAndPublishExam;
  R.showExamShareBox = showExamShareBox;
  R.copySharedExamUrl = copySharedExamUrl;
  R.filterSubmissionsByExam = filterSubmissionsByExam;
  R.toggleTeacherExamStatus = toggleTeacherExamStatus;
  R.deleteTeacherExam = deleteTeacherExam;
  R.exportExamSubmissionsXlsx = exportExamSubmissionsXlsx;
})(typeof window !== 'undefined' ? window : globalThis);
