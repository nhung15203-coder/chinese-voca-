/**
 * CHINESE VOCABULARY MASTER - PINYIN UTILITIES MODULE
 * Chuyên xử lý chuyển đổi, chuẩn hóa và kiểm tra Pinyin tiếng Trung
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PinyinUtils = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Bản đồ ký tự nguyên âm có dấu thanh điệu
  const TONE_MAP = {
    a: ['ā', 'á', 'ǎ', 'à'],
    o: ['ō', 'ó', 'ǒ', 'ò'],
    e: ['ē', 'é', 'ě', 'è'],
    i: ['ī', 'í', 'ǐ', 'ì'],
    u: ['ū', 'ú', 'ǔ', 'ù'],
    ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
    v: ['ǖ', 'ǘ', 'ǚ', 'ǜ'], // 'v' thường được gõ thay cho 'ü'
  };

  // Bản đồ đảo ngược: từ nguyên âm có dấu sang [nguyên âm gốc, số thanh điệu]
  const ACCENT_TO_TONE = {
    'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4],
    'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4],
    'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4],
    'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4],
    'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4],
    'ǖ': ['ü', 1], 'ǘ': ['ü', 2], 'ǚ': ['ü', 3], 'ǜ': ['ü', 4],
    'ü': ['ü', 5]
  };

  /**
   * Đặt dấu thanh điệu lên một âm tiết đơn lẻ (syllable)
   * Ví dụ: syllable = 'lao', tone = 3 => 'lǎo'
   * @param {string} syllable 
   * @param {number} tone 1..5 (5 là thanh nhẹ, không dấu)
   * @returns {string}
   */
  function toneSingleSyllable(syllable, tone) {
    if (!syllable) return '';
    syllable = syllable.toLowerCase().replace(/u:/g, 'ü').replace(/v/g, 'ü');
    
    // Nếu tone = 5 hoặc không dấu hoặc tone > 4, giữ nguyên
    if (!tone || tone < 1 || tone > 4) {
      return syllable;
    }

    const toneIndex = tone - 1;

    // Quy tắc đặt dấu thanh:
    // 1. Nếu có 'a' hoặc 'e', đặt dấu trên 'a' hoặc 'e'
    if (syllable.includes('a')) {
      return syllable.replace('a', TONE_MAP.a[toneIndex]);
    }
    if (syllable.includes('e')) {
      return syllable.replace('e', TONE_MAP.e[toneIndex]);
    }

    // 2. Nếu có 'ou', đặt dấu trên 'o'
    if (syllable.includes('ou')) {
      return syllable.replace('o', TONE_MAP.o[toneIndex]);
    }

    // 3. Nếu không, đặt dấu trên nguyên âm cuối cùng trong nhóm nguyên âm
    // Các nguyên âm: o, i, u, ü
    const vowels = ['o', 'i', 'u', 'ü'];
    let lastVowelIndex = -1;
    let targetChar = '';

    for (let i = 0; i < syllable.length; i++) {
      const ch = syllable[i];
      if (vowels.includes(ch)) {
        lastVowelIndex = i;
        targetChar = ch;
      }
    }

    if (lastVowelIndex !== -1 && targetChar) {
      const accented = TONE_MAP[targetChar][toneIndex];
      return syllable.substring(0, lastVowelIndex) + accented + syllable.substring(lastVowelIndex + 1);
    }

    return syllable;
  }

  /**
   * Chuyển đổi chuỗi Pinyin có số thanh sang Pinyin có dấu thanh điệu chuẩn
   * Hỗ trợ các định dạng: 'lao3shi1' -> 'lǎoshī', 'xue2 xi2' -> 'xuéxí', 'nu:3' -> 'nǚ'
   * @param {string} str 
   * @returns {string}
   */
  function numberedToAccented(str) {
    if (!str) return '';
    
    // Chuẩn hóa 'u:' hoặc 'v' thành 'ü'
    let text = str.trim()
      .replace(/u:/gi, 'ü')
      .replace(/v/gi, 'ü');

    // Tách các âm tiết có số thanh điệu phía sau: ví dụ lao3, shi1, xue2, sheng5
    // Regex tìm từ chứa chữ cái + số thanh (1-5)
    const regex = /([a-züÜ]+)([1-5])/gi;

    let result = text.replace(regex, (match, syl, tone) => {
      return toneSingleSyllable(syl, parseInt(tone, 10));
    });

    return result;
  }

  /**
   * Chuyển đổi Pinyin có dấu thanh sang dạng số (Numbered Pinyin)
   * Ví dụ: 'lǎoshī' -> 'lao3shi1', 'xuéxí' -> 'xue2xi2', 'xuésheng' -> 'xue2sheng5'
   * @param {string} str 
   * @returns {string}
   */
  function accentedToNumbered(str) {
    if (!str) return '';
    let result = '';
    const words = str.trim().split(/\s+/);

    return words.map(word => {
      // Tách các âm tiết nếu có thể, hoặc phân tích từng ký tự
      // Để chính xác và hỗ trợ ghép âm, ta duyệt qua các ký tự và gom thanh điệu
      let plain = '';
      let detectedTone = 5; // Mặc định thanh nhẹ

      for (const char of word) {
        if (ACCENT_TO_TONE[char]) {
          const [baseChar, tone] = ACCENT_TO_TONE[char];
          plain += baseChar;
          detectedTone = tone;
        } else {
          plain += char;
        }
      }

      // Nếu không có dấu nhưng là pinyin thông thường, gán tone tương ứng
      return plain + (detectedTone <= 4 ? detectedTone : '5');
    }).join(' ');
  }

  /**
   * Chuyển một chuỗi Pinyin thành danh sách các âm tiết có kèm số thanh điệu chuẩn hóa
   * Giúp so khớp chính xác từng âm tiết và dấu thanh
   * @param {string} pinyinStr 
   * @returns {Array<{syllable: string, tone: number, original: string}>}
   */
  function parseSyllables(pinyinStr) {
    if (!pinyinStr) return [];
    
    // Nếu đầu vào có số thanh (ví dụ: lao3shi1 hoặc lao3 shi1)
    let processed = pinyinStr.trim();
    if (/[1-5]/.test(processed)) {
      processed = numberedToAccented(processed);
    }

    // Tách theo khoảng trắng hoặc ranh giới nguyên âm - phụ âm
    // Đơn giản hóa: tách theo khoảng trắng, dấu gạch nối hoặc dựa trên các nguyên âm có dấu
    let rawTokens = processed.toLowerCase().split(/[\s\-]+/);
    let syllables = [];

    rawTokens.forEach(token => {
      if (!token) return;

      // Phân tích âm tiết và dấu
      let baseSyllable = '';
      let tone = 5;

      for (let i = 0; i < token.length; i++) {
        const ch = token[i];
        if (ACCENT_TO_TONE[ch]) {
          baseSyllable += ACCENT_TO_TONE[ch][0];
          tone = ACCENT_TO_TONE[ch][1];
        } else {
          baseSyllable += (ch === 'v' ? 'ü' : ch);
        }
      }

      syllables.push({
        syllable: baseSyllable,
        tone: tone,
        original: token
      });
    });

    return syllables;
  }

  /**
   * Bỏ toàn bộ dấu thanh điệu, chỉ giữ lại chữ cái không dấu (thanh trơn)
   * Ví dụ: 'lǎoshī' -> 'laoshi', 'xuéxí' -> 'xuexi'
   * @param {string} str 
   * @returns {string}
   */
  function removeAccents(str) {
    if (!str) return '';
    let result = '';
    for (const ch of str.toLowerCase()) {
      if (ACCENT_TO_TONE[ch]) {
        result += ACCENT_TO_TONE[ch][0];
      } else if (ch === 'v') {
        result += 'ü';
      } else {
        result += ch;
      }
    }
    // Xóa các số thanh và dấu nối, dấu nháy nếu có
    return result.replace(/[1-5]/g, '').replace(/[\s\-_\'’]/g, '');
  }

  /**
   * Chuẩn hóa Pinyin để so sánh chuỗi
   * - Xóa khoảng trắng thừa
   * - Chuyển sang chữ thường
   * - Quy đổi v -> ü
   */
  function normalizePinyin(str) {
    if (!str) return '';
    let s = str.trim().toLowerCase();
    
    // Nếu có chứa số thanh, đổi về có dấu
    if (/[a-z]+[1-5]/i.test(s)) {
      s = numberedToAccented(s);
    }
    
    return s.replace(/v/g, 'ü')
            .replace(/\s+/g, ' ')
            .trim();
  }

  /**
   * HÀM KIỂM TRA PINYIN CHÍNH: SO KHỚP CÂU TRẢ LỜI CỦA HỌC SINH VỚI ĐÁP ÁN CHUẨN
   * 
   * @param {string} userAnswer Câu trả lời của học sinh (có thể là 'lǎoshī', 'lao3shi1', 'lao3 shi1', 'laoshi')
   * @param {string} standardPinyin Đáp án chuẩn từ dữ liệu (ví dụ: 'lǎoshī' hoặc 'xuéxí')
   * @param {boolean} isStrict Chế độ chấm nghiêm ngặt (bắt buộc chuẩn cả thanh điệu)
   * @returns {object} Kết quả phân tích chi tiết
   */
  function verifyPinyin(userAnswer, standardPinyin, isStrict = true) {
    if (!userAnswer || !standardPinyin) {
      return {
        isValid: false,
        isExactMatch: false,
        isToneMatch: false,
        isSyllableMatch: false,
        normalizedUser: '',
        normalizedStandard: '',
        message: 'Vui lòng nhập câu trả lời Pinyin',
        feedbackType: 'empty',
        diffDetail: null
      };
    }

    const normUser = normalizePinyin(userAnswer);
    const normStandard = normalizePinyin(standardPinyin);

    // Xóa khoảng trắng và dấu nháy để so khớp dạng linh hoạt (ví dụ 'lǎo shī' vs 'lǎoshī', 'nǚ\'ér' vs 'nǚér')
    const compactUser = normUser.replace(/[\s\'’\-]/g, '');
    const compactStandard = normStandard.replace(/[\s\'’\-]/g, '');

    // 1. Kiểm tra khớp chính xác 100% (cả chữ lẫn dấu thanh)
    if (compactUser === compactStandard) {
      return {
        isValid: true,
        isExactMatch: true,
        isToneMatch: true,
        isSyllableMatch: true,
        normalizedUser: normUser,
        normalizedStandard: normStandard,
        message: 'Chính xác! Rất tốt! 🎉',
        feedbackType: 'correct',
        diffDetail: null
      };
    }

    // 2. Phân tích âm tiết không dấu để xem có đúng chính tả (chữ cái) không
    const plainUser = removeAccents(userAnswer);
    const plainStandard = removeAccents(standardPinyin);

    const isSyllableMatch = (plainUser === plainStandard);

    if (isSyllableMatch) {
      // Đúng chữ cái nhưng sai thanh điệu hoặc thiếu dấu
      const hasToneUser = /[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ1-4]/.test(userAnswer);

      if (!hasToneUser) {
        // Học sinh quên gõ dấu hoàn toàn (ví dụ gõ 'laoshi' thay vì 'lǎoshī')
        if (isStrict) {
          return {
            isValid: false,
            isExactMatch: false,
            isToneMatch: false,
            isSyllableMatch: true,
            normalizedUser: normUser,
            normalizedStandard: normStandard,
            message: 'Đúng âm đọc nhưng thiếu dấu thanh điệu! Hãy nhập dấu hoặc thêm số thanh (ví dụ: lao3shi1).',
            feedbackType: 'missing_tone',
            diffDetail: {
              hint: `Pinyin chuẩn cần có dấu: ${normStandard}`
            }
          };
        } else {
          // Chế độ linh hoạt: cho phép nhưng có cảnh báo
          return {
            isValid: true,
            isExactMatch: false,
            isToneMatch: false,
            isSyllableMatch: true,
            normalizedUser: normUser,
            normalizedStandard: normStandard,
            message: 'Đúng âm đọc, nhưng hãy chú ý luyện thêm dấu thanh điệu nhé!',
            feedbackType: 'warning_tone',
            diffDetail: {
              hint: `Pinyin chuẩn: ${normStandard}`
            }
          };
        }
      } else {
        // Học sinh gõ có dấu nhưng sai thanh điệu (ví dụ gõ 'lǎoshí' thay vì 'lǎoshī')
        return {
          isValid: !isStrict,
          isExactMatch: false,
          isToneMatch: false,
          isSyllableMatch: true,
          normalizedUser: normUser,
          normalizedStandard: normStandard,
          message: isStrict 
            ? 'Sai dấu thanh điệu! Hãy chú ý phân biệt thanh 1, 2, 3, 4.'
            : 'Đúng âm đọc, sai dấu thanh điệu.',
          feedbackType: 'wrong_tone',
          diffDetail: {
            expected: normStandard,
            actual: normUser
          }
        };
      }
    }

    // 3. Sai hoàn toàn cả âm đọc (chính tả / từ vựng)
    return {
      isValid: false,
      isExactMatch: false,
      isToneMatch: false,
      isSyllableMatch: false,
      normalizedUser: normUser,
      normalizedStandard: normStandard,
      message: 'Chưa chính xác! Hãy xem lại chữ Hán và Pinyin chuẩn.',
      feedbackType: 'wrong_spelling',
      diffDetail: {
        expected: normStandard,
        actual: normUser
      }
    };
  }

  /**
   * Bàn phím ảo Pinyin hỗ trợ học sinh chèn nhanh ký tự
   */
  const VIRTUAL_KEYBOARD_KEYS = [
    { label: 'Thanh 1 (Ngang)', chars: ['ā', 'ō', 'ē', 'ī', 'ū', 'ǖ'] },
    { label: 'Thanh 2 (Sắc)', chars: ['á', 'ó', 'é', 'í', 'ú', 'ǘ'] },
    { label: 'Thanh 3 (Hỏi)', chars: ['ǎ', 'ǒ', 'ě', 'ǐ', 'ǔ', 'ǚ'] },
    { label: 'Thanh 4 (Huyền)', chars: ['à', 'ò', 'è', 'ì', 'ù', 'ǜ'] },
    { label: 'Đặc biệt', chars: ['ü', 'r', 'zh', 'ch', 'sh'] }
  ];

  return {
    toneSingleSyllable,
    numberedToAccented,
    accentedToNumbered,
    removeAccents,
    normalizePinyin,
    verifyPinyin,
    VIRTUAL_KEYBOARD_KEYS
  };
});
