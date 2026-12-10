/**
 * Learned Content & Study Log Feature (Lưu & Xem lại toàn bộ nội dung đã học)
 */
(function (root) {
  'use strict';
  root.AppState = root.AppState || {};
  root.AppRegistry = root.AppRegistry || {};
  const AppState = root.AppState;
  const R = root.AppRegistry;

  let activeTab = 'words'; // 'words' | 'sessions'

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function setLearnedTab(tab) {
    activeTab = tab === 'sessions' ? 'sessions' : 'words';
    const wordsBtn = document.getElementById('learnedTabWordsBtn');
    const sessionsBtn = document.getElementById('learnedTabSessionsBtn');
    const wordsPane = document.getElementById('learnedWordsPane');
    const sessionsPane = document.getElementById('learnedSessionsPane');

    if (wordsBtn && sessionsBtn) {
      if (activeTab === 'words') {
        wordsBtn.className = 'px-4 py-2 rounded-xl text-xs font-extrabold bg-white text-indigo-700 shadow-xs cursor-pointer';
        sessionsBtn.className = 'px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer';
      } else {
        sessionsBtn.className = 'px-4 py-2 rounded-xl text-xs font-extrabold bg-white text-indigo-700 shadow-xs cursor-pointer';
        wordsBtn.className = 'px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer';
      }
    }

    if (wordsPane) wordsPane.classList.toggle('hidden', activeTab !== 'words');
    if (sessionsPane) sessionsPane.classList.toggle('hidden', activeTab !== 'sessions');
    renderLearnedContent();
  }

  function collectLearnedWords() {
    const stu = AppState.activeStudent || DataStore.getCurrentStudent();
    if (!stu) return [];
    const wordStats = stu.wordStats || {};
    const filterSet = document.getElementById('learnedFilterSet')?.value || 'all';
    const filterStatus = document.getElementById('learnedFilterStatus')?.value || 'all';

    const sets = DataStore.getVocabularySets();
    const targetSets = filterSet === 'all' ? sets : sets.filter(s => s.id === filterSet);
    const seenIds = new Set();
    const result = [];

    targetSets.forEach(s => {
      (s.words || []).forEach(w => {
        if (seenIds.has(w.id)) return;
        const stat = wordStats[w.id];
        if (!stat) return;
        if (filterStatus !== 'all' && stat.status !== filterStatus) return;
        seenIds.add(w.id);
        result.push({
          word: w,
          setName: s.title,
          stat
        });
      });
    });

    return result.sort((a, b) => (b.stat.lastReviewed || 0) - (a.stat.lastReviewed || 0));
  }

  function renderLearnedSetFilter() {
    const select = document.getElementById('learnedFilterSet');
    if (!select) return;
    const prev = select.value || 'all';
    const sets = DataStore.getVocabularySets();
    select.innerHTML = '<option value="all">Tất cả bộ từ (HSK 1 - HSK 4)</option>' +
      sets.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.title)}</option>`).join('');
    if ([...select.options].some(o => o.value === prev)) {
      select.value = prev;
    }
  }

  function renderLearnedContent() {
    const stu = AppState.activeStudent || DataStore.getCurrentStudent();
    if (!stu) return;

    renderLearnedSetFilter();

    const learnedLog = DataStore.getLearnedContent(stu.id);
    const wordStats = stu.wordStats || {};
    const allStatValues = Object.values(wordStats);
    const masteredCount = allStatValues.filter(st => st.status === SRSEngine.STATUS.MASTERED).length;
    const avgAccuracy = learnedLog.length > 0
      ? Math.round(learnedLog.reduce((sum, item) => sum + (item.accuracy || 0), 0) / learnedLog.length)
      : 0;

    const totalEl = document.getElementById('learnedTotalWordsCount');
    const masteredEl = document.getElementById('learnedMasteredCount');
    const sessionsEl = document.getElementById('learnedSessionsCount');
    const avgEl = document.getElementById('learnedAvgAccuracy');

    if (totalEl) totalEl.textContent = `${allStatValues.length} từ`;
    if (masteredEl) masteredEl.textContent = `${masteredCount} từ`;
    if (sessionsEl) sessionsEl.textContent = `${learnedLog.length} buổi`;
    if (avgEl) avgEl.textContent = `${avgAccuracy}%`;

    renderLearnedWordsTable();
    renderLearnedSessionsList(learnedLog);
    R.refreshIcons();
  }

  function renderLearnedWordsTable() {
    const tbody = document.getElementById('learnedWordsTableBody');
    if (!tbody) return;

    const items = collectLearnedWords();
    if (items.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="p-8 text-center text-slate-400 text-xs">
            Chưa có từ vựng nào được lưu theo bộ lọc này. Hãy học Flashcard hoặc làm bài Kiểm tra để lưu lại nội dung đã học!
          </td>
        </tr>`;
      return;
    }

    tbody.innerHTML = items.slice(0, 200).map(({ word, stat }) => {
      const meta = SRSEngine.STATUS_LABELS[stat.status] || SRSEngine.STATUS_LABELS.new;
      const lastStr = stat.lastReviewed
        ? new Date(stat.lastReviewed).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
        : '—';

      return `
        <tr class="hover:bg-slate-50/80 transition">
          <td class="p-3.5 font-black text-base text-slate-900 chinese-text">${escapeHtml(word.hanzi)}</td>
          <td class="p-3.5 font-bold text-indigo-700">${escapeHtml(word.pinyin)}</td>
          <td class="p-3.5 text-slate-700">${escapeHtml(word.meaning)}</td>
          <td class="p-3.5 text-center">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${meta.bg}">${meta.text}</span>
          </td>
          <td class="p-3.5 text-center text-[11px] text-slate-500">
            <span class="text-emerald-600 font-bold">${stat.correctCount || 0}✓</span> /
            <span class="text-rose-500 font-bold">${stat.wrongCount || 0}✗</span>
            <div class="text-[10px] text-slate-400">${lastStr}</div>
          </td>
          <td class="p-3.5 text-right">
            <button onclick="AudioService.speakChinese('${escapeHtml(word.hanzi).replace(/'/g, "\\'")}')" class="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-600 transition cursor-pointer" title="Nghe phát âm">
              <i data-lucide="volume-2" class="w-4 h-4"></i>
            </button>
          </td>
        </tr>`;
    }).join('');
  }

  function renderLearnedSessionsList(learnedLog) {
    const container = document.getElementById('learnedSessionsList');
    if (!container) return;

    if (!learnedLog || learnedLog.length === 0) {
      container.innerHTML = '<p class="text-xs text-slate-400 py-8 text-center">Chưa có buổi học nào được lưu. Khi bạn học Flashcard, Kiểm tra hoặc Nghe Chép & Luyện Nói, nội dung sẽ tự động lưu tại đây!</p>';
      return;
    }

    const modeBadge = {
      flashcard: { label: 'Flashcard 3D', cls: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
      pinyin: { label: 'Kiểm tra Pinyin', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
      hanzi: { label: 'Kiểm tra Chữ Hán', cls: 'bg-purple-50 text-purple-700 border-purple-200' },
      mixed: { label: 'Kiểm tra Tổng hợp', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
      dictation: { label: 'Nghe chép lại', cls: 'bg-orange-50 text-orange-700 border-orange-200' },
      speaking: { label: 'Luyện nói câu', cls: 'bg-rose-50 text-rose-700 border-rose-200' },
      ai_chat: { label: 'Giao tiếp AI', cls: 'bg-sky-50 text-sky-700 border-sky-200' },
      grammar: { label: 'Ngữ pháp HSK', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
      exam: { label: 'Bài thi tự động', cls: 'bg-indigo-50 text-indigo-700 border-indigo-200' }
    };

    container.innerHTML = learnedLog.map(entry => {
      const dateStr = new Date(entry.timestamp).toLocaleString('vi-VN', {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
      const m = modeBadge[entry.mode] || { label: entry.mode, cls: 'bg-slate-100 text-slate-700 border-slate-200' };
      const itemsHtml = (entry.items || []).slice(0, 12).map(it => {
        const badgeCls = it.correct === false
          ? 'bg-rose-50 text-rose-700 border-rose-200'
          : 'bg-emerald-50 text-emerald-700 border-emerald-200';
        return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-semibold ${badgeCls}" title="${escapeHtml(it.pinyin || '')} - ${escapeHtml(it.meaning || '')}">
          <span class="chinese-text font-bold">${escapeHtml(it.hanzi)}</span>
          <span class="text-[10px] opacity-80">${escapeHtml(it.pinyin || '')}</span>
        </span>`;
      }).join(' ');
      const extraCount = (entry.items || []).length > 12 ? `<span class="text-[11px] text-slate-400 font-semibold">+${entry.items.length - 12} từ khác</span>` : '';

      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 shadow-2xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${m.cls}">${m.label}</span>
              <span class="font-bold text-slate-800 text-xs">${escapeHtml(entry.setName || entry.title)}</span>
            </div>
            <div class="flex items-center gap-3 text-[11px] text-slate-500">
              <span class="font-extrabold ${entry.accuracy >= 80 ? 'text-emerald-600' : 'text-amber-600'}">${entry.accuracy}%</span>
              <span>${dateStr}</span>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            ${itemsHtml || '<span class="text-[11px] text-slate-400 italic">Không có chi tiết từ vựng</span>'}
            ${extraCount}
          </div>
        </div>`;
    }).join('');
  }

  function exportLearnedContentCSV() {
    const stu = AppState.activeStudent || DataStore.getCurrentStudent();
    if (!stu) return;
    const items = collectLearnedWords();
    if (items.length === 0) {
      if (typeof R.showToast === 'function') {
        R.showToast('Chưa có từ vựng đã học để xuất file.', 'warning');
      }
      return;
    }

    const csvEscape = (v) => `"${String(v || '').replace(/"/g, '""')}"`;
    const rows = [
      ['Chữ Hán', 'Pinyin', 'Nghĩa tiếng Việt', 'Trạng thái', 'Số lần đúng', 'Số lần sai', 'Bộ từ vựng'].map(csvEscape).join(',')
    ];
    items.forEach(({ word, setName, stat }) => {
      const meta = SRSEngine.STATUS_LABELS[stat.status] || SRSEngine.STATUS_LABELS.new;
      rows.push([
        word.hanzi,
        word.pinyin,
        word.meaning,
        meta.text,
        stat.correctCount || 0,
        stat.wrongCount || 0,
        setName
      ].map(csvEscape).join(','));
    });

    const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `noi_dung_da_hoc_${stu.code || 'hoc_sinh'}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    if (typeof R.showToast === 'function') {
      R.showToast(`Đã xuất ${items.length} từ đã học ra file CSV!`, 'success');
    }
  }

  Object.assign(R, {
    setLearnedTab,
    renderLearnedContent,
    exportLearnedContentCSV
  });
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
