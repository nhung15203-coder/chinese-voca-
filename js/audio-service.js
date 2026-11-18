/**
 * CHINESE VOCABULARY MASTER - AUDIO & SPEECH SERVICE
 * Tích hợp phát âm tiếng Trung chuẩn Phổ thông (Mandarin) & Hiệu ứng âm thanh phản hồi
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AudioService = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  let selectedVoice = null;
  let isVoicesLoaded = false;
  let audioCtx = null;

  /**
   * Khởi tạo Web Audio Context cho hiệu ứng âm thanh (Sound FX)
   */
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  /**
   * Tải và lựa chọn giọng đọc tiếng Trung chất lượng cao nhất trong hệ thống
   */
  function initVoices() {
    if (!('speechSynthesis' in window)) {
      console.warn('Trình duyệt không hỗ trợ Web Speech API.');
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      // Ưu tiên các giọng tiếng Trung phổ thông zh-CN, cmn-Hans
      const zhVoices = voices.filter(v => 
        v.lang.startsWith('zh') || 
        v.lang.includes('cmn') || 
        v.lang === 'zh-CN' || 
        v.lang === 'zh-TW'
      );

      // Ưu tiên Microsoft Huihui, Yaoyao, Google 普通话, v.v.
      const preferred = zhVoices.find(v => 
        /huihui|yaoyao|kangkang|zhiwei|natural|google|chinese/i.test(v.name)
      );

      selectedVoice = preferred || zhVoices[0] || null;
      isVoicesLoaded = true;
    }
  }

  // Lắng nghe sự kiện nạp giọng đọc của trình duyệt
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
  }

  /**
   * Phát âm một từ hoặc câu tiếng Trung
   * @param {string} text Chữ Hán hoặc từ cần phát âm
   * @param {number} rate Tốc độ đọc (1.0 = bình thường, 0.75 = chậm)
   * @param {function} onStart Callback khi bắt đầu đọc
   * @param {function} onEnd Callback khi kết thúc đọc
   */
  function speakChinese(text, rate = 1.0, onStart = null, onEnd = null) {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt hiện tại không hỗ trợ phát âm tự động.');
      return;
    }

    // Dừng phát âm trước đó nếu có
    window.speechSynthesis.cancel();

    if (!text) return;

    if (!isVoicesLoaded) {
      initVoices();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = rate; // 0.75 đến 1.0
    utterance.pitch = 1.0;

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    if (onStart) utterance.onstart = onStart;
    if (onEnd) utterance.onend = onEnd;

    utterance.onerror = (e) => {
      console.warn('Lỗi phát âm SpeechSynthesis:', e);
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
  }

  /**
   * Dừng mọi âm thanh đang phát
   */
  function stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  /**
   * Phát âm thanh chúc mừng khi trả lời ĐÚNG (Ting Ting! vui tươi)
   */
  function playCorrectSound() {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      
      // Nốt 1: E5 (659.25 Hz)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(659.25, now);
      gain1.gain.setValueAtTime(0.15, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.25);

      // Nốt 2: G#5 (830.61 Hz) hoặc B5 (987.77 Hz)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(987.77, now + 0.12);
      gain2.gain.setValueAtTime(0.2, now + 0.12);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.12);
      osc2.stop(now + 0.45);
    } catch (e) {
      // Audio context có thể bị chặn nếu chưa có tương tác người dùng
    }
  }

  /**
   * Phát âm thanh nhẹ nhàng báo cần cố gắng khi trả lời SAI
   */
  function playWrongSound() {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.35);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {
      // Ignore
    }
  }

  /**
   * Phát âm thanh hoàn thành bài kiểm tra (Mini Fanfare)
   */
  function playCompletionFanfare() {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      const start = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const time = start + idx * 0.12;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, time);

        const duration = (idx === notes.length - 1) ? 0.6 : 0.15;
        gain.gain.setValueAtTime(0.15, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + duration);
      });
    } catch (e) {
      // Ignore
    }
  }

  return {
    speakChinese,
    stopSpeaking,
    playCorrectSound,
    playWrongSound,
    playCompletionFanfare
  };
});
