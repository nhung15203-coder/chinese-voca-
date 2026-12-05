/**
 * AI Conversation Feature Controller (Giao tiếp với AI - AI 会话练习)
 */
(function (root) {
  'use strict';
  root.AppState = root.AppState || {};
  root.AppRegistry = root.AppRegistry || {};
  const AppState = root.AppState;
  const R = root.AppRegistry;

  let activeScenarioId = 'greeting';
  let chatTurnIndex = 0;
  let chatHistory = [];
  let isVoiceListening = false;

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initAiChatView() {
    if (typeof AiChatEngine === 'undefined') return;
    renderScenarioPills();
    if (chatHistory.length === 0) {
      startScenario(activeScenarioId, false);
    } else {
      renderChatMessages();
    }
    R.refreshIcons();
  }

  function renderScenarioPills() {
    const bar = document.getElementById('aiChatScenarioBar');
    if (!bar) return;
    const scenarios = AiChatEngine.getScenarios();
    bar.innerHTML = scenarios.map(s => {
      const active = s.id === activeScenarioId;
      const cls = active
        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
        : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-700';
      return `
        <button type="button" onclick="App.selectAiChatScenario('${s.id}')"
          class="px-3.5 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${cls}">
          <span>${escapeHtml(s.title)}</span>
          <span class="text-[10px] px-1.5 py-0.5 rounded-md ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}">${escapeHtml(s.level)}</span>
        </button>`;
    }).join('');
  }

  function selectAiChatScenario(scenarioId) {
    startScenario(scenarioId, true);
  }

  function resetAiChatScenario() {
    startScenario(activeScenarioId, true);
  }

  function startScenario(scenarioId, shouldSpeak = true) {
    activeScenarioId = scenarioId;
    chatTurnIndex = 0;
    const scenario = AiChatEngine.getScenarioById(scenarioId);

    const metaEl = document.getElementById('aiChatPartnerMeta');
    if (metaEl) {
      metaEl.textContent = `Bạn đồng hành: ${scenario.aiName} • ${scenario.level} • ${scenario.title}`;
    }

    chatHistory = [{
      sender: 'ai',
      hanzi: scenario.opening.hanzi,
      pinyin: scenario.opening.pinyin,
      meaning: scenario.opening.meaning,
      tip: 'Hãy trả lời bằng tiếng Trung hoặc chọn một câu gợi ý bên dưới!'
    }];

    renderScenarioPills();
    renderChatMessages();
    renderSuggestions(scenario.suggestions);

    const autoSpeak = document.getElementById('aiChatAutoSpeak');
    if (shouldSpeak && autoSpeak && autoSpeak.checked) {
      AudioService.speakChinese(scenario.opening.hanzi);
    }
    R.refreshIcons();
  }

  function renderSuggestions(list) {
    const box = document.getElementById('aiChatSuggestions');
    if (!box) return;
    box.innerHTML = (list || []).map((item, idx) => `
      <button type="button" onclick="App.useAiChatSuggestion(${idx})"
        class="text-left px-3 py-2 rounded-xl bg-white hover:bg-indigo-100/70 border border-indigo-200 transition cursor-pointer shadow-2xs">
        <div class="text-xs font-extrabold text-slate-900 chinese-text">${escapeHtml(item.hanzi)}</div>
        <div class="text-[11px] text-indigo-700 font-semibold">${escapeHtml(item.pinyin)}</div>
        <div class="text-[10px] text-slate-500">${escapeHtml(item.meaning)}</div>
      </button>
    `).join('');
  }

  function useAiChatSuggestion(index) {
    const scenario = AiChatEngine.getScenarioById(activeScenarioId);
    const item = scenario.suggestions[index];
    if (!item) return;
    const input = document.getElementById('aiChatInput');
    if (input) input.value = item.hanzi;
    sendAiChatMessage();
  }

  function toggleAiChatPinyin() {
    renderChatMessages();
  }

  function renderChatMessages() {
    const container = document.getElementById('aiChatMessages');
    if (!container) return;
    const showPinyin = document.getElementById('aiChatShowPinyin')?.checked !== false;

    container.innerHTML = chatHistory.map(msg => {
      if (msg.sender === 'user') {
        return `
          <div class="flex justify-end">
            <div class="max-w-[82%] bg-gradient-to-tr from-indigo-600 to-sky-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 shadow-sm space-y-1">
              <div class="text-sm sm:text-base font-bold chinese-text">${escapeHtml(msg.hanzi)}</div>
            </div>
          </div>`;
      }

      const safeSpeech = escapeHtml(msg.hanzi).replace(/'/g, "\\'");
      return `
        <div class="flex items-start gap-2.5">
          <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs mt-1">
            <i data-lucide="bot" class="w-4 h-4"></i>
          </div>
          <div class="max-w-[85%] bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-2xs space-y-1.5">
            <div class="text-sm sm:text-base font-extrabold text-slate-900 chinese-text leading-relaxed">${escapeHtml(msg.hanzi)}</div>
            ${showPinyin && msg.pinyin ? `<div class="text-xs font-bold text-indigo-700">${escapeHtml(msg.pinyin)}</div>` : ''}
            ${msg.meaning ? `<div class="text-xs text-slate-600 italic">${escapeHtml(msg.meaning)}</div>` : ''}
            ${msg.tip ? `<div class="text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-xl px-2.5 py-1.5 mt-1">${escapeHtml(msg.tip)}</div>` : ''}
            <div class="flex items-center gap-2 pt-1">
              <button type="button" onclick="AudioService.speakChinese('${safeSpeech}', 1.0)"
                class="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer">
                <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                <span>Nghe chuẩn</span>
              </button>
              <button type="button" onclick="AudioService.speakChinese('${safeSpeech}', 0.75)"
                class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-[11px] font-bold cursor-pointer">
                0.75x
              </button>
            </div>
          </div>
        </div>`;
    }).join('');

    container.scrollTop = container.scrollHeight;
    R.refreshIcons();
  }

  function sendAiChatMessage() {
    const input = document.getElementById('aiChatInput');
    const rawText = (input ? input.value : '').trim();
    if (!rawText) {
      if (typeof R.showToast === 'function') {
        R.showToast('Vui lòng nhập câu hỏi hoặc chọn 1 gợi ý bên dưới!', 'warning');
      }
      if (input) input.focus();
      return;
    }

    const text = (typeof PinyinUtils !== 'undefined' && PinyinUtils.numberedToAccented && !/[\u4e00-\u9fff]/.test(rawText) && /[a-zA-ZüÜ]+[1-5]/.test(rawText))
      ? PinyinUtils.numberedToAccented(rawText)
      : rawText;

    chatHistory.push({ sender: 'user', hanzi: text });
    if (input) input.value = '';

    let result;
    try {
      result = AiChatEngine.generateReply(text, activeScenarioId, chatTurnIndex);
    } catch (err) {
      console.error('AiChatEngine error:', err);
      result = {
        reply: {
          hanzi: '抱歉，刚才信号有点问题，请再说一遍好吗？',
          pinyin: 'Bàoqiàn, gāngcái xìnhào yǒudiǎn wèntí, qǐng zài shuō yíbiàn hǎo ma?',
          meaning: 'Xin lỗi, vừa rồi tín hiệu có chút trục trặc, bạn nói lại lần nữa được không?'
        },
        tip: 'Đã khôi phục phiên trò chuyện.',
        suggestions: AiChatEngine.getScenarioById(activeScenarioId).suggestions
      };
    }
    chatTurnIndex++;

    chatHistory.push({
      sender: 'ai',
      hanzi: result.reply.hanzi,
      pinyin: result.reply.pinyin,
      meaning: result.reply.meaning,
      tip: result.tip
    });

    renderChatMessages();
    renderSuggestions(result.suggestions);

    const autoSpeak = document.getElementById('aiChatAutoSpeak');
    if (autoSpeak && autoSpeak.checked && typeof AudioService !== 'undefined') {
      try {
        AudioService.speakChinese(result.reply.hanzi);
      } catch (e) {
        // Bỏ qua lỗi TTS nếu trình duyệt không hỗ trợ
      }
    }
  }

  function toggleAiChatVoiceInput() {
    if (isVoiceListening) {
      isVoiceListening = false;
      AudioService.stopSpeechRecognition();
      updateMicBtnUI(false);
      return;
    }

    if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
      if (typeof R.showMicPermissionModal === 'function') R.showMicPermissionModal(true);
      return;
    }

    isVoiceListening = true;
    updateMicBtnUI(true);

    AudioService.startSpeechRecognition({
      lang: 'zh-CN',
      onResult: (res) => {
        const input = document.getElementById('aiChatInput');
        if (input && res && res.transcript) {
          input.value = res.transcript;
        }
      },
      onError: (err) => {
        isVoiceListening = false;
        updateMicBtnUI(false);
        const isNotAllowed = (err === 'not-allowed') || (err && (err.isNotAllowed || err.error === 'not-allowed'));
        if (isNotAllowed && typeof R.showMicPermissionModal === 'function') {
          R.showMicPermissionModal();
        } else if (typeof R.showToast === 'function') {
          R.showToast('Không nhận diện rõ giọng nói, bạn hãy thử nói lại hoặc nhập chữ nhé.', 'warning');
        }
      },
      onEnd: () => {
        isVoiceListening = false;
        updateMicBtnUI(false);
      }
    });
  }

  function updateMicBtnUI(listening) {
    const btn = document.getElementById('aiChatMicBtn');
    if (!btn) return;
    btn.className = listening
      ? 'p-3 rounded-2xl bg-rose-600 text-white border border-rose-600 animate-pulse ring-4 ring-rose-200 transition shrink-0 cursor-pointer'
      : 'p-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition shrink-0 cursor-pointer';
  }

  function saveAiChatSession() {
    const stu = AppState.activeStudent || DataStore.getCurrentStudent();
    if (!stu) return;
    const scenario = AiChatEngine.getScenarioById(activeScenarioId);
    const items = chatHistory
      .filter(m => m.hanzi)
      .map(m => ({
        hanzi: m.hanzi,
        pinyin: m.pinyin || '',
        meaning: m.meaning || (m.sender === 'user' ? 'Câu bạn đã nói/gõ' : ''),
        correct: true
      }));

    DataStore.recordLearnedContent(stu.id, {
      mode: 'ai_chat',
      setId: scenario.id,
      setName: `AI Hội thoại • ${scenario.title}`,
      title: `Giao tiếp AI (${items.length} lượt)`,
      accuracy: 100,
      items
    });

    if (typeof R.showToast === 'function') {
      R.showToast(`Đã lưu ${items.length} câu hội thoại vào Kho nội dung đã học!`, 'success');
    }
  }

  Object.assign(R, {
    initAiChatView,
    selectAiChatScenario,
    resetAiChatScenario,
    useAiChatSuggestion,
    toggleAiChatPinyin,
    sendAiChatMessage,
    toggleAiChatVoiceInput,
    saveAiChatSession
  });
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
