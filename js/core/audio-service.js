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
   * Chấm điểm ưu tiên giọng đọc tiếng Trung trong trẻo, nhẹ nhàng, tự nhiên
   */
  function scoreChineseVoice(voice) {
    const name = (voice.name || '').toLowerCase();
    const lang = (voice.lang || '').toLowerCase();
    let score = 0;

    if (lang === 'zh-cn' || lang.includes('cmn-hans')) score += 50;
    else if (lang.startsWith('zh')) score += 20;

    // Ưu tiên cao nhất cho giọng nữ tự nhiên / Online trong trẻo (Xiaoxiao, Xiaoyi, Yaoyao, Huihui, Tingting, Google)
    if (/xiaoxiao|xiaoyi/.test(name)) score += 100;
    else if (/yaoyao|huihui|tingting|meijia/.test(name)) score += 85;
    else if (/google.*(普通话|chinese|mandarin)/.test(name)) score += 80;
    else if (/natural|online|neural/.test(name)) score += 70;
    else if (/kangkang|zhiwei/.test(name)) score += 30;

    return score;
  }

  /**
   * Tải và lựa chọn giọng đọc tiếng Trung trong trẻo, chất lượng cao nhất trong hệ thống
   */
  function initVoices() {
    if (!('speechSynthesis' in window)) {
      console.warn('Trình duyệt không hỗ trợ Web Speech API.');
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const zhVoices = voices.filter(v =>
        v.lang.startsWith('zh') ||
        v.lang.includes('cmn') ||
        v.lang === 'zh-CN' ||
        v.lang === 'zh-TW'
      );

      if (zhVoices.length > 0) {
        zhVoices.sort((a, b) => scoreChineseVoice(b) - scoreChineseVoice(a));
        selectedVoice = zhVoices[0];
      } else {
        selectedVoice = null;
      }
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

    // Dừng phát âm trước đó nếu có và khôi phục nếu hàng đợi đang tạm dừng
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    if (!text) return;

    if (!isVoicesLoaded) {
      initVoices();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    // Nhịp đọc nhẹ nhàng, thanh thoát (0.94x ở mức chuẩn giúp nghe rõ từng thanh điệu)
    utterance.rate = Math.max(0.45, Math.min(1.5, Number(rate || 1.0) * 0.94));
    utterance.pitch = 1.05;
    utterance.volume = 1.0;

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

  // ==========================================
  // NHẬN DIỆN VÀ GHI ÂM GIỌNG NÓI HỌC SINH (SPEAKING / SHADOWING)
  // ==========================================

  let activeRecognition = null;
  let isRecognizing = false;

  let mediaRecorder = null;
  let audioChunks = [];
  let recordedAudioBlob = null;
  let recordedAudioUrl = null;
  let isRecording = false;

  /**
   * Kiểm tra xem trình duyệt có hỗ trợ Web Speech Recognition không
   */
  function isSpeechRecognitionSupported() {
    return Boolean(
      (typeof window !== 'undefined') &&
      (window.SpeechRecognition || window.webkitSpeechRecognition)
    );
  }

  /**
   * Bắt đầu nhận diện giọng nói tiếng Trung của học sinh
   */
  function startSpeechRecognition(options = {}) {
    const { lang = 'zh-CN', onResult, onError, onEnd, onStart } = options;

    if (!isSpeechRecognitionSupported()) {
      if (onError) onError('Trình duyệt hiện tại không hỗ trợ Web Speech Recognition.');
      return null;
    }

    try {
      stopSpeechRecognition();
      const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognitionClass();
      recognition.lang = lang || 'zh-CN';
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        isRecognizing = true;
        if (onStart) onStart();
      };

      recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        if (onResult) {
          onResult({
            finalTranscript: finalTranscript.trim(),
            interimTranscript: interimTranscript.trim(),
            transcript: (finalTranscript || interimTranscript).trim()
          });
        }
      };

      recognition.onerror = (event) => {
        console.warn('Lỗi SpeechRecognition:', event.error);
        const isNotAllowed = (event.error === 'not-allowed');
        if (onError) onError({ isNotAllowed, error: event.error });
      };

      recognition.onend = () => {
        isRecognizing = false;
        activeRecognition = null;
        if (onEnd) onEnd();
      };

      recognition.start();
      activeRecognition = recognition;
      return recognition;
    } catch (e) {
      console.warn('Không thể khởi chạy SpeechRecognition:', e);
      if (onError) onError(e.message || 'Lỗi khởi động micro');
      return null;
    }
  }

  /**
   * Dừng nhận diện giọng nói
   */
  function stopSpeechRecognition() {
    if (activeRecognition) {
      try {
        activeRecognition.stop();
      } catch (e) {
        // Ignore
      }
      activeRecognition = null;
    }
    isRecognizing = false;
  }

  /**
   * Bắt đầu ghi âm giọng nói qua MediaRecorder để học sinh tự nghe lại
   */
  function startAudioRecording(options = {}) {
    const { onStart, onStop, onError } = options;

    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (onError) onError('Trình duyệt không hỗ trợ truy cập Micro ghi âm.');
      return;
    }

    audioChunks = [];
    recordedAudioBlob = null;
    if (recordedAudioUrl) {
      try { URL.revokeObjectURL(recordedAudioUrl); } catch (e) { }
      recordedAudioUrl = null;
    }

    return navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        try {
          mediaRecorder = new MediaRecorder(stream);
          mediaRecorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) {
              audioChunks.push(e.data);
            }
          };
          mediaRecorder.onstop = () => {
            isRecording = false;
            stream.getTracks().forEach(track => track.stop());
            if (audioChunks.length > 0) {
              const mime = mediaRecorder.mimeType || 'audio/webm';
              recordedAudioBlob = new Blob(audioChunks, { type: mime });
              recordedAudioUrl = URL.createObjectURL(recordedAudioBlob);
            }
            if (onStop) onStop(recordedAudioUrl);
          };
          mediaRecorder.start(250);
          isRecording = true;
          if (onStart) onStart();
          return true;
        } catch (err) {
          stream.getTracks().forEach(track => track.stop());
          if (onError) onError({ isNotAllowed: false, message: err.message || 'Không thể ghi âm.' });
          return false;
        }
      })
      .catch(err => {
        console.warn('Lỗi getUserMedia:', err);
        const isNotAllowed = (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError');
        const errMsg = isNotAllowed
          ? 'Chưa được cấp quyền truy cập Micro. Hãy bấm Cho phép (Allow) trên thanh địa chỉ trình duyệt nhé!'
          : (err.message || 'Lỗi kết nối Micro.');
        if (onError) onError({ isNotAllowed, message: errMsg, raw: err });
        return false;
      });
  }

  /**
   * Dừng ghi âm giọng nói
   */
  function stopAudioRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      try {
        mediaRecorder.stop();
      } catch (e) {
        // Ignore
      }
    }
    isRecording = false;
  }

  /**
   * Phát lại giọng của học sinh vừa ghi âm
   */
  function playRecordedVoice(onEnd = null) {
    if (!recordedAudioUrl) return false;
    try {
      const audio = new Audio(recordedAudioUrl);
      if (onEnd) audio.onended = onEnd;
      audio.play();
      return true;
    } catch (e) {
      console.warn('Không thể phát lại giọng đã ghi:', e);
      return false;
    }
  }


  /**
   * Kiểm tra xem trình duyệt có hỗ trợ ghi âm MediaRecorder không
   */
  function isAudioRecordingSupported() {
    return Boolean(
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function' &&
      typeof window !== 'undefined' &&
      typeof window.MediaRecorder !== 'undefined'
    );
  }

  /**
   * Yêu cầu người dùng cấp quyền truy cập Micro trực tiếp
   */
  function requestMicrophoneAccess() {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return Promise.reject(new Error('Trình duyệt không hỗ trợ truy cập Micro qua getUserMedia.'));
    }
    return navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        // Dừng tracks ngay sau khi kiểm tra cấp quyền thành công
        stream.getTracks().forEach(track => track.stop());
        return true;
      });
  }

  function getSelectedVoiceName() {
    return selectedVoice ? selectedVoice.name : 'Mặc định hệ thống (zh-CN)';
  }

  return {
    speakChinese,
    stopSpeaking,
    getSelectedVoiceName,
    playCorrectSound,
    playWrongSound,
    playCompletionFanfare,
    // Tính năng nhận diện và ghi âm giọng nói (Luyện Nói / Shadowing)
    isSpeechRecognitionSupported,
    isAudioRecordingSupported,
    startSpeechRecognition,
    stopSpeechRecognition,
    startAudioRecording,
    stopAudioRecording,
    playRecordedVoice,
    requestMicrophoneAccess
  };
});
