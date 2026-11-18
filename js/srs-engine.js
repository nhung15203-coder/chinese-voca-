/**
 * CHINESE VOCABULARY MASTER - SPACED REPETITION SYSTEM (SRS)
 * Thuật toán ôn tập thông minh lặp lại ngắt quãng (SM-2 / Leitner cải tiến)
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SRSEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Định nghĩa các trạng thái ghi nhớ
  const STATUS = {
    NEW: 'new',           // Chưa học (chưa từng làm bài hoặc xem)
    LEARNING: 'learning', // Đang học (streak 1-2 lần đúng)
    REVIEW: 'review',     // Cần ôn tập lại (trả lời sai gần đây hoặc quá hạn ôn)
    MASTERED: 'mastered'  // Đã nhớ vững vàng (streak >= 3 lần đúng liên tiếp)
  };

  const STATUS_LABELS = {
    [STATUS.NEW]: { text: 'Chưa học', color: 'gray', bg: 'bg-gray-100 text-gray-700' },
    [STATUS.LEARNING]: { text: 'Đang học', color: 'blue', bg: 'bg-blue-100 text-blue-700' },
    [STATUS.REVIEW]: { text: 'Cần ôn tập', color: 'amber', bg: 'bg-amber-100 text-amber-700' },
    [STATUS.MASTERED]: { text: 'Đã nhớ', color: 'emerald', bg: 'bg-emerald-100 text-emerald-700' }
  };

  /**
   * Khởi tạo thông tin ghi nhớ ban đầu cho một từ vựng
   * @param {string} wordId 
   */
  function createInitialWordStat(wordId) {
    return {
      wordId: wordId,
      status: STATUS.NEW,
      streak: 0,             // Chuỗi trả lời đúng liên tiếp
      correctCount: 0,       // Tổng số lần trả lời đúng
      wrongCount: 0,         // Tổng số lần trả lời sai
      lastReviewed: null,    // Timestamp lần ôn gần nhất
      nextReviewDue: null,   // Timestamp cần ôn tập lần tới
      intervalDays: 1,       // Khoảng cách ngày ôn tập
      easeFactor: 2.5        // Hệ số ghi nhớ SM-2
    };
  }

  /**
   * Cập nhật tiến độ sau khi học sinh trả lời một từ
   * @param {object} currentStat Thống kê hiện tại của từ (hoặc null)
   * @param {boolean} isCorrect Đúng hay sai
   * @returns {object} Thống kê mới đã cập nhật
   */
  function updateWordMemory(currentStat, isCorrect) {
    const now = Date.now();
    let stat = currentStat ? { ...currentStat } : createInitialWordStat(null);

    stat.lastReviewed = now;

    if (isCorrect) {
      stat.correctCount += 1;
      stat.streak += 1;

      // Cập nhật khoảng cách ôn tập (Interval) theo thuật toán SM-2
      if (stat.streak === 1) {
        stat.intervalDays = 1;
        stat.status = STATUS.LEARNING;
      } else if (stat.streak === 2) {
        stat.intervalDays = 3;
        stat.status = STATUS.LEARNING;
      } else {
        // Streak >= 3: đã ghi nhớ tốt
        stat.intervalDays = Math.round(stat.intervalDays * stat.easeFactor);
        stat.status = STATUS.MASTERED;
        stat.easeFactor = Math.min(3.0, stat.easeFactor + 0.1);
      }

      // Thời điểm ôn tập tiếp theo
      stat.nextReviewDue = now + stat.intervalDays * 24 * 60 * 60 * 1000;
    } else {
      // Trả lời sai
      stat.wrongCount += 1;
      stat.streak = 0;
      stat.intervalDays = 1;
      stat.status = STATUS.REVIEW; // Đánh dấu cần ôn tập lại ngay!
      stat.easeFactor = Math.max(1.3, stat.easeFactor - 0.2);
      // Hạn ôn là ngay hôm nay
      stat.nextReviewDue = now;
    }

    return stat;
  }

  /**
   * Tạo hàng đợi bài kiểm tra thích ứng (Adaptive Quiz Queue)
   * Ưu tiên các từ:
   * 1. Cần ôn tập (REVIEW)
   * 2. Tỷ lệ sai cao
   * 3. Từ mới (NEW)
   * 4. Từ đã nhớ (MASTERED)
   * 
   * @param {Array} words Danh sách từ trong bộ từ vựng
   * @param {object} wordStatsMap Bản đồ thống kê từ { wordId: stat }
   * @param {object} settings Cài đặt bài kiểm tra { count, randomize, reviewOnly }
   */
  function buildAdaptiveQuizQueue(words, wordStatsMap = {}, settings = {}) {
    if (!words || words.length === 0) return [];

    let enriched = words.map(word => {
      const stat = wordStatsMap[word.id] || createInitialWordStat(word.id);
      
      // Tính điểm ưu tiên (Priority Score): càng cao càng ưu tiên xuất hiện
      let priorityScore = 0;
      if (stat.status === STATUS.REVIEW) priorityScore += 100;
      if (stat.status === STATUS.LEARNING) priorityScore += 50;
      if (stat.status === STATUS.NEW) priorityScore += 30;
      if (stat.status === STATUS.MASTERED) priorityScore += 10;

      // Cộng thêm điểm cho từ có tỷ lệ sai nhiều
      if (stat.wrongCount > 0) {
        priorityScore += (stat.wrongCount * 15);
      }

      return {
        ...word,
        _stat: stat,
        _priorityScore: priorityScore
      };
    });

    // Nếu giáo viên/học sinh chọn chế độ "Chỉ luyện từ cần ôn tập"
    if (settings.reviewOnly) {
      enriched = enriched.filter(w => w._stat.status === STATUS.REVIEW || w._stat.wrongCount > 0);
    }

    // Sắp xếp theo ưu tiên giảm dần hoặc trộn ngẫu nhiên tùy cấu hình
    if (settings.randomize) {
      // Trộn xáo trộn ngẫu nhiên (Fisher-Yates)
      for (let i = enriched.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [enriched[i], enriched[j]] = [enriched[j], enriched[i]];
      }
    } else {
      // Sắp xếp ưu tiên từ cần ôn tập lên trước
      enriched.sort((a, b) => b._priorityScore - a._priorityScore);
    }

    // Giới hạn số lượng câu hỏi theo cài đặt (nếu count > 0)
    const limit = (settings.count && settings.count > 0 && settings.count < enriched.length)
      ? settings.count
      : enriched.length;

    return enriched.slice(0, limit);
  }

  /**
   * Đưa một từ trả lời SAI quay lại hàng đợi bài kiểm tra (Re-queue)
   * Đảm bảo học sinh không chỉ gặp 1 lần rồi bỏ qua mà sẽ được kiểm tra lại sau 2-3 câu!
   * 
   * @param {Array} queue Hàng đợi câu hỏi hiện tại
   * @param {number} currentIndex Vị trí câu vừa trả lời
   * @param {object} wordItem Từ vựng vừa bị trả lời sai
   */
  function requeueFailedWord(queue, currentIndex, wordItem) {
    if (!queue || !wordItem) return queue;
    
    // Tạo bản sao đánh dấu là câu lặp lại ôn tập
    const retestItem = {
      ...wordItem,
      _isRetest: true
    };

    // Chèn lại vào sau khoảng 2 đến 3 câu tiếp theo (hoặc ở cuối nếu gần hết)
    const targetIndex = Math.min(queue.length, currentIndex + 3);
    queue.splice(targetIndex, 0, retestItem);

    return queue;
  }

  /**
   * Tổng hợp thống kê trạng thái ghi nhớ của bộ từ vựng
   * @param {Array} words 
   * @param {object} wordStatsMap 
   */
  function getMemoryOverview(words = [], wordStatsMap = {}) {
    let counts = {
      [STATUS.NEW]: 0,
      [STATUS.LEARNING]: 0,
      [STATUS.REVIEW]: 0,
      [STATUS.MASTERED]: 0,
      total: words.length
    };

    words.forEach(w => {
      const stat = wordStatsMap[w.id];
      const st = stat ? stat.status : STATUS.NEW;
      counts[st] = (counts[st] || 0) + 1;
    });

    const masteredPercent = counts.total > 0 
      ? Math.round((counts[STATUS.MASTERED] / counts.total) * 100) 
      : 0;

    return {
      counts,
      masteredPercent
    };
  }

  return {
    STATUS,
    STATUS_LABELS,
    createInitialWordStat,
    updateWordMemory,
    buildAdaptiveQuizQueue,
    requeueFailedWord,
    getMemoryOverview
  };
});
