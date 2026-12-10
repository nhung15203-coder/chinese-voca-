/**
 * CHINESE VOCABULARY MASTER - EXAM GENERATOR CORE
 * Sinh đề thi tự động đa kỹ năng (Từ vựng, Ngữ pháp, Nghe) và chấm điểm.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ExamGenerator = factory();
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this), function () {
  'use strict';

  function createRng(seedInput) {
    let a = 0;
    const str = String(seedInput || 'cvm_exam');
    for (let i = 0; i < str.length; i++) {
      a = ((a << 5) - a + str.charCodeAt(i)) | 0;
    }
    a = (a >>> 0) || 123456789;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithRng(list, rng) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function pickDistractors(targetWord, pool, field, count, rng) {
    const targetVal = String(targetWord[field] || '').trim();
    const candidates = pool.filter((w) => {
      const val = String(w[field] || '').trim();
      return val && val !== targetVal;
    });
    const shuffled = shuffleWithRng(candidates, rng);
    const chosen = [];
    const seen = new Set([targetVal]);
    for (let i = 0; i < shuffled.length && chosen.length < count; i++) {
      const val = String(shuffled[i][field] || '').trim();
      if (!seen.has(val)) {
        seen.add(val);
        chosen.push(shuffled[i]);
      }
    }
    return chosen;
  }

  function buildVocabQuestion(word, pool, qType, rng, index) {
    if (qType === 'listen_to_meaning') {
      const distractors = pickDistractors(word, pool, 'meaning', 3, rng);
      if (distractors.length < 3) return null;
      const rawOptions = shuffleWithRng([
        { label: `${word.meaning} (${word.hanzi})`, isCorrect: true },
        ...distractors.map((d) => ({ label: `${d.meaning} (${d.hanzi})`, isCorrect: false }))
      ], rng);
      return {
        id: `q_${index}_${word.id || word.hanzi}`,
        type: 'listen_to_meaning',
        typeLabel: 'Nghe & Chọn đáp án',
        prompt: 'Nghe phát âm và chọn từ đúng:',
        audioText: word.hanzi,
        subPrompt: '',
        options: rawOptions.map((o) => o.label),
        answer: rawOptions.findIndex((o) => o.isCorrect),
        explain: `${word.hanzi} (${word.pinyin}): ${word.meaning}`
      };
    }

    if (qType === 'pinyin_to_hanzi') {
      const distractors = pickDistractors(word, pool, 'hanzi', 3, rng);
      if (distractors.length < 3) return null;
      const rawOptions = shuffleWithRng([
        { label: word.hanzi, isCorrect: true },
        ...distractors.map((d) => ({ label: d.hanzi, isCorrect: false }))
      ], rng);
      return {
        id: `q_${index}_${word.id || word.hanzi}`,
        type: 'pinyin_to_hanzi',
        typeLabel: 'Nghĩa → Chữ Hán',
        prompt: `Chọn chữ Hán đúng cho: "${word.meaning}"`,
        subPrompt: `Pinyin: ${word.pinyin}`,
        audioText: '',
        options: rawOptions.map((o) => o.label),
        answer: rawOptions.findIndex((o) => o.isCorrect),
        explain: `${word.hanzi} (${word.pinyin}): ${word.meaning}`
      };
    }

    // Default: hanzi_to_vi
    const distractors = pickDistractors(word, pool, 'meaning', 3, rng);
    if (distractors.length < 3) return null;
    const rawOptions = shuffleWithRng([
      { label: word.meaning, isCorrect: true },
      ...distractors.map((d) => ({ label: d.meaning, isCorrect: false }))
    ], rng);
    return {
      id: `q_${index}_${word.id || word.hanzi}`,
      type: 'hanzi_to_vi',
      typeLabel: 'Chữ Hán → Nghĩa',
      prompt: `Từ "${word.hanzi}" (${word.pinyin}) có nghĩa là gì?`,
      subPrompt: '',
      audioText: word.hanzi,
      options: rawOptions.map((o) => o.label),
      answer: rawOptions.findIndex((o) => o.isCorrect),
      explain: `${word.hanzi} (${word.pinyin}): ${word.meaning}`
    };
  }

  function buildGrammarQuestion(card, rng, index) {
    if (!card || !card.quiz || !Array.isArray(card.quiz.options)) return null;
    const indexed = card.quiz.options.map((opt, idx) => ({
      label: opt,
      isCorrect: idx === card.quiz.answer
    }));
    const shuffled = shuffleWithRng(indexed, rng);
    return {
      id: `q_${index}_${card.id}`,
      type: 'grammar',
      typeLabel: `Ngữ pháp ${card.level || ''}`.trim(),
      prompt: card.quiz.prompt,
      subPrompt: `Cấu trúc: ${card.formula}`,
      audioText: '',
      options: shuffled.map((o) => o.label),
      answer: shuffled.findIndex((o) => o.isCorrect),
      explain: card.quiz.explain || card.usage || ''
    };
  }

  function generateExamQuestions(config, vocabPool, grammarPool) {
    const cfg = config || {};
    const total = Math.max(5, Math.min(100, Number(cfg.totalQuestions) || 20));
    const seed = cfg.seed || `${cfg.id || 'exam'}_${Date.now()}`;
    const rng = createRng(seed);

    const enabledTypes = Array.isArray(cfg.types) && cfg.types.length
      ? cfg.types
      : ['hanzi_to_vi', 'pinyin_to_hanzi', 'listen_to_meaning', 'grammar'];

    const validVocab = (Array.isArray(vocabPool) ? vocabPool : []).filter(
      (w) => w && w.hanzi && w.pinyin && w.meaning
    );
    const grammarLevels = Array.isArray(cfg.grammarLevels) && cfg.grammarLevels.length
      ? cfg.grammarLevels
      : null;
    const validGrammar = (Array.isArray(grammarPool) ? grammarPool : []).filter((g) => {
      if (!g || !g.quiz || !Array.isArray(g.quiz.options) || g.quiz.options.length < 2) return false;
      return !grammarLevels || grammarLevels.includes(g.level);
    });

    const shuffledVocab = shuffleWithRng(validVocab, rng);
    const shuffledGrammar = shuffleWithRng(validGrammar, rng);

    const vocabTypes = enabledTypes.filter((t) => t !== 'grammar');
    const includeGrammar = enabledTypes.includes('grammar') && shuffledGrammar.length > 0;

    const questions = [];
    let vCursor = 0;
    let gCursor = 0;

    for (let i = 0; i < total; i++) {
      const wantGrammar = includeGrammar && (
        vocabTypes.length === 0 ||
        validVocab.length < 4 ||
        (i % Math.max(2, enabledTypes.length) === enabledTypes.length - 1 && gCursor < shuffledGrammar.length)
      );

      let q = null;
      if (wantGrammar && gCursor < shuffledGrammar.length) {
        q = buildGrammarQuestion(shuffledGrammar[gCursor++], rng, i + 1);
      }

      if (!q && validVocab.length >= 4 && vocabTypes.length > 0) {
        if (vCursor >= shuffledVocab.length) vCursor = 0;
        const word = shuffledVocab[vCursor++];
        const qType = vocabTypes[i % vocabTypes.length];
        q = buildVocabQuestion(word, validVocab, qType, rng, i + 1);
      }

      if (!q && gCursor < shuffledGrammar.length) {
        q = buildGrammarQuestion(shuffledGrammar[gCursor++], rng, i + 1);
      }

      if (q) questions.push(q);
    }

    return questions;
  }

  function gradeExam(questions, answersMap) {
    const list = Array.isArray(questions) ? questions : [];
    const answers = answersMap || {};
    let correctCount = 0;

    const details = list.map((q, idx) => {
      const chosen = typeof answers[idx] === 'number' ? answers[idx] : -1;
      const isCorrect = chosen === q.answer;
      if (isCorrect) correctCount += 1;
      return {
        index: idx + 1,
        id: q.id,
        typeLabel: q.typeLabel,
        prompt: q.prompt,
        chosenIndex: chosen,
        chosenText: chosen >= 0 && q.options[chosen] ? q.options[chosen] : '(Chưa trả lời)',
        correctIndex: q.answer,
        correctText: q.options[q.answer] || '',
        isCorrect,
        explain: q.explain || ''
      };
    });

    const totalCount = list.length;
    const score100 = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const score10 = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) / 10 : 0;

    return {
      correctCount,
      totalCount,
      score100,
      score10,
      passed: score100 >= 60,
      details
    };
  }

  function encodeExamConfig(examConfig) {
    const json = JSON.stringify(examConfig || {});
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(json, 'utf8').toString('base64url');
    }
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeExamConfig(token) {
    if (!token || typeof token !== 'string') return null;
    try {
      let b64 = token.replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      let json = '';
      if (typeof Buffer !== 'undefined') {
        json = Buffer.from(b64, 'base64').toString('utf8');
      } else {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        json = new TextDecoder().decode(bytes);
      }
      const parsed = JSON.parse(json);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  return {
    createRng,
    generateExamQuestions,
    gradeExam,
    encodeExamConfig,
    decodeExamConfig
  };
});
