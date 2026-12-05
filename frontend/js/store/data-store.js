/**
 * CHINESE VOCABULARY MASTER - CORE DATA STORE MODULE
 * Quản lý CSDL cục bộ bền vững (LocalStorage), Học sinh, Bộ từ vựng & Cài đặt
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(root);
  } else {
    root.DataStore = factory(root);
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this), function (root) {
  'use strict';

  const STORAGE_KEY = 'CHINESE_VOCAB_MASTER_DB_V2';

  function resolveVocabData() {
    if (root.VocabData && root.VocabData.HSK1 && root.VocabData.HSK2 && root.VocabData.HSK3 && root.VocabData.HSK4 && root.VocabData.HSK5 && root.VocabData.HSK6) {
      return root.VocabData;
    }
    if (typeof require === 'function') {
      return {
        HSK1: [
          ...require('../data/hsk1.js'),
          ...require('../data/hsk1_extra.js'),
          ...require('../data/hsk1_v3.js')
        ],
        HSK2: [
          ...require('../data/hsk2.js'),
          ...require('../data/hsk2_extra.js'),
          ...require('../data/hsk2_v3.js')
        ],
        HSK3: [
          ...require('../data/hsk3.js'),
          ...require('../data/hsk3_extra.js'),
          ...require('../data/hsk3_v3.js')
        ],
        HSK4: [
          ...require('../data/hsk4.js'),
          ...require('../data/hsk4_part2.js'),
          ...require('../data/hsk4_v3.js')
        ],
        HSK5: [
          ...require('../data/hsk5.js'),
          ...require('../data/hsk5_part2.js'),
          ...require('../data/hsk5_part3.js')
        ],
        HSK6: [
          ...require('../data/hsk6.js'),
          ...require('../data/hsk6_part2.js'),
          ...require('../data/hsk6_part3.js')
        ]
      };
    }
    return {
      HSK1: (root.VocabData && root.VocabData.HSK1) || [],
      HSK2: (root.VocabData && root.VocabData.HSK2) || [],
      HSK3: (root.VocabData && root.VocabData.HSK3) || [],
      HSK4: (root.VocabData && root.VocabData.HSK4) || [],
      HSK5: (root.VocabData && root.VocabData.HSK5) || [],
      HSK6: (root.VocabData && root.VocabData.HSK6) || []
    };
  }

  const vocabData = resolveVocabData();
  const DEFAULT_HSK1_WORDS = vocabData.HSK1 || [];
  const DEFAULT_HSK2_WORDS = vocabData.HSK2 || [];
  const DEFAULT_HSK3_WORDS = vocabData.HSK3 || [];
  const DEFAULT_HSK4_WORDS = vocabData.HSK4 || [];
  const DEFAULT_HSK5_WORDS = vocabData.HSK5 || [];
  const DEFAULT_HSK6_WORDS = vocabData.HSK6 || [];
  const DEFAULT_SAMPLE_WORDS = [
    ...DEFAULT_HSK1_WORDS,
    ...DEFAULT_HSK2_WORDS,
    ...DEFAULT_HSK3_WORDS,
    ...DEFAULT_HSK4_WORDS,
    ...DEFAULT_HSK5_WORDS,
    ...DEFAULT_HSK6_WORDS
  ];

  const DEFAULT_INITIAL_STATE = {
    version: '5.0',
    vocabularySets: [
      {
        id: 'set_hsk1',
        title: `HSK 3.0 - Cấp 1 Sơ cấp (${DEFAULT_HSK1_WORDS.length} từ)`,
        description: `Bộ từ vựng chuẩn giáo trình HSK 3.0 Cấp 1 (${DEFAULT_HSK1_WORDS.length} từ) với đầy đủ Chữ Hán, Pinyin chuẩn thanh điệu, Nghĩa tiếng Việt và Câu ví dụ.`,
        createdAt: 1700000000001,
        updatedAt: 1700000000001,
        words: DEFAULT_HSK1_WORDS
      },
      {
        id: 'set_hsk2',
        title: `HSK 3.0 - Cấp 2 Sơ trung cấp (${DEFAULT_HSK2_WORDS.length} từ)`,
        description: `Bộ từ vựng chuẩn giáo trình HSK 3.0 Cấp 2 (${DEFAULT_HSK2_WORDS.length} từ): Hoạt động hằng ngày, học tập, giao tiếp, du lịch và đời sống.`,
        createdAt: 1700000000002,
        updatedAt: 1700000000002,
        words: DEFAULT_HSK2_WORDS
      },
      {
        id: 'set_hsk3',
        title: `HSK 3.0 - Cấp 3 Trung cấp (${DEFAULT_HSK3_WORDS.length} từ)`,
        description: `Bộ từ vựng chuẩn giáo trình HSK 3.0 Cấp 3 (${DEFAULT_HSK3_WORDS.length} từ): Công sở, học thuật, công nghệ, kỹ năng diễn đạt trung cấp.`,
        createdAt: 1700000000003,
        updatedAt: 1700000000003,
        words: DEFAULT_HSK3_WORDS
      },
      {
        id: 'set_hsk4',
        title: `HSK 3.0 - Cấp 4 Trung cao cấp (${DEFAULT_HSK4_WORDS.length} từ)`,
        description: `Bộ từ vựng chuẩn giáo trình HSK 3.0 Cấp 4 (${DEFAULT_HSK4_WORDS.length} từ): Tư duy phản biện, xã hội, kinh tế, văn hóa và đọc hiểu nâng cao.`,
        createdAt: 1700000000004,
        updatedAt: 1700000000004,
        words: DEFAULT_HSK4_WORDS
      },
      {
        id: 'set_hsk5',
        title: `HSK 3.0 - Cấp 5 Cao cấp (${DEFAULT_HSK5_WORDS.length} từ)`,
        description: `Bộ từ vựng chuẩn HSK 5 (${DEFAULT_HSK5_WORDS.length} từ): Báo chí, văn hóa, kinh tế, học thuật và diễn đạt chuyên sâu.`,
        createdAt: 1700000000005,
        updatedAt: 1700000000005,
        words: DEFAULT_HSK5_WORDS
      },
      {
        id: 'set_hsk6',
        title: `HSK 3.0 - Cấp 6 Cao cấp (${DEFAULT_HSK6_WORDS.length} từ)`,
        description: `Bộ từ vựng & thành ngữ chuẩn HSK 6 (${DEFAULT_HSK6_WORDS.length} từ): Thành ngữ điển cố, tranh luận và đọc hiểu đỉnh cao.`,
        createdAt: 1700000000006,
        updatedAt: 1700000000006,
        words: DEFAULT_HSK6_WORDS
      },
      {
        id: 'set_default_01',
        title: `Trọn bộ Giáo trình HSK 1 - HSK 6 (${DEFAULT_SAMPLE_WORDS.length} từ)`,
        description: `Tổng hợp toàn bộ ${DEFAULT_SAMPLE_WORDS.length} từ vựng cốt lõi từ HSK 1 đến HSK 6 kèm Pinyin chuẩn và câu ví dụ song ngữ.`,
        createdAt: 1700000000007,
        updatedAt: 1700000000007,
        words: DEFAULT_SAMPLE_WORDS
      }
    ],
    students: [
      {
        id: 'stu_01',
        name: 'Nguyễn Văn An',
        code: 'HS01',
        avatarColor: 'indigo',
        createdAt: Date.now(),
        wordStats: {},
        studyHistory: [],
        learnedLog: [],
        checkpoints: {}
      },
      {
        id: 'stu_02',
        name: 'Trần Thị Mai',
        code: 'HS02',
        avatarColor: 'rose',
        createdAt: Date.now(),
        wordStats: {},
        studyHistory: [],
        learnedLog: [],
        checkpoints: {}
      }
    ],
    currentStudentId: 'stu_01',
    currentSetId: 'set_default_01',
    currentRole: 'none',
    isTeacherLoggedIn: false,
    teacherPin: '1234',
    requirePinForTeacher: false,
    settings: {
      questionCount: 0,
      isStrictTone: true,
      allowRetryCount: 1,
      liveToneConvert: true,
      autoSpeak: true,
      speechRate: 1.0,
      timeLimitSec: 0,
      randomOrder: true
    }
  };

  let dbState = null;

  function normalizeAndMergeState(state) {
    if (!state.settings) state.settings = { ...DEFAULT_INITIAL_STATE.settings };
    if (!state.students || state.students.length === 0) {
      state.students = JSON.parse(JSON.stringify(DEFAULT_INITIAL_STATE.students));
      state.currentStudentId = 'stu_01';
    } else {
      state.students.forEach(stu => {
        if (!stu.wordStats) stu.wordStats = {};
        if (!Array.isArray(stu.studyHistory)) stu.studyHistory = [];
        if (!Array.isArray(stu.learnedLog)) stu.learnedLog = [];
        if (!stu.checkpoints || typeof stu.checkpoints !== 'object') stu.checkpoints = {};
      });
    }
    if (!state.vocabularySets || state.vocabularySets.length === 0) {
      state.vocabularySets = JSON.parse(JSON.stringify(DEFAULT_INITIAL_STATE.vocabularySets));
      state.currentSetId = state.vocabularySets[0].id;
    } else {
      DEFAULT_INITIAL_STATE.vocabularySets.forEach(defSet => {
        const existingIdx = state.vocabularySets.findIndex(s => s.id === defSet.id);
        if (existingIdx === -1) {
          state.vocabularySets.push(JSON.parse(JSON.stringify(defSet)));
        } else if (state.vocabularySets[existingIdx].words.length < defSet.words.length) {
          state.vocabularySets[existingIdx].words = JSON.parse(JSON.stringify(defSet.words));
          state.vocabularySets[existingIdx].title = defSet.title;
          state.vocabularySets[existingIdx].description = defSet.description;
        }
      });
    }
    return state;
  }

  function loadDatabase() {
    try {
      const storage = typeof localStorage !== 'undefined' ? localStorage : null;
      const raw = storage ? storage.getItem(STORAGE_KEY) : null;
      if (raw) {
        dbState = normalizeAndMergeState(JSON.parse(raw));
      } else {
        dbState = JSON.parse(JSON.stringify(DEFAULT_INITIAL_STATE));
        saveDatabase();
      }
    } catch (e) {
      console.error('Lỗi khi đọc LocalStorage, khởi tạo dữ liệu mặc định:', e);
      dbState = JSON.parse(JSON.stringify(DEFAULT_INITIAL_STATE));
    }
    return dbState;
  }

  function saveDatabase() {
    try {
      if (dbState && typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dbState));
      }
      if (dbState && typeof window !== 'undefined' && window.location && window.location.protocol && window.location.protocol.startsWith('http') && typeof fetch === 'function') {
        fetch('/api/state', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ state: dbState }),
          keepalive: true
        }).then(r => updateServerStatusDot(r.ok)).catch(() => updateServerStatusDot(false));
      }
    } catch (e) {
      console.error('Lỗi khi lưu dữ liệu:', e);
      if (typeof alert === 'function') {
        alert('Không thể lưu dữ liệu! Bộ nhớ trình duyệt có thể đã đầy.');
      }
    }
  }

  function updateServerStatusDot(isConnected) {
    if (typeof document === 'undefined') return;
    const dot = document.getElementById('serverStatusDot');
    if (!dot) return;
    dot.classList.remove('bg-emerald-500', 'bg-rose-500');
    dot.classList.add(isConnected ? 'bg-emerald-500' : 'bg-rose-500');
    dot.title = isConnected ? 'Đã kết nối máy chủ' : 'Mất kết nối máy chủ';
  }

  async function checkServerHealth() {
    if (typeof window === 'undefined' || !window.location || !window.location.protocol || !window.location.protocol.startsWith('http') || typeof fetch !== 'function') {
      updateServerStatusDot(false);
      return false;
    }
    try {
      const resp = await fetch('/api/health', { cache: 'no-store' });
      updateServerStatusDot(resp.ok);
      return resp.ok;
    } catch (e) {
      updateServerStatusDot(false);
      return false;
    }
  }

  async function syncFromServer() {
    if (typeof window === 'undefined' || !window.location || !window.location.protocol || !window.location.protocol.startsWith('http') || typeof fetch !== 'function') {
      updateServerStatusDot(false);
      return false;
    }
    try {
      const resp = await fetch('/api/state', { cache: 'no-store' });
      if (!resp.ok) {
        updateServerStatusDot(false);
        return false;
      }
      updateServerStatusDot(true);
      const data = await resp.json();
      if (data && data.ok && data.state && Array.isArray(data.state.vocabularySets)) {
        dbState = normalizeAndMergeState(data.state);
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(dbState));
        }
        return true;
      }
      if (data && data.ok && data.state === null && dbState) {
        await fetch('/api/state', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ state: dbState })
        });
      }
    } catch (e) {
      updateServerStatusDot(false);
    }
    return false;
  }

  function getState() {
    if (!dbState) loadDatabase();
    return dbState;
  }

  function replaceDatabaseState(newState) {
    dbState = newState;
  }

  function getVocabularySets() {
    return getState().vocabularySets;
  }

  function getVocabularySetById(setId) {
    const sets = getVocabularySets();
    return sets.find(s => s.id === setId) || sets[0] || null;
  }

  function createVocabularySet(title, description = '', words = []) {
    const newSet = {
      id: 'set_' + Date.now(),
      title: title.trim() || 'Bộ từ vựng mới',
      description: description.trim(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      words: words
    };
    getState().vocabularySets.push(newSet);
    saveDatabase();
    return newSet;
  }

  function updateVocabularySet(setId, title, description) {
    const target = getVocabularySetById(setId);
    if (target) {
      target.title = title.trim();
      target.description = description.trim();
      target.updatedAt = Date.now();
      saveDatabase();
    }
    return target;
  }

  function deleteVocabularySet(setId) {
    const state = getState();
    if (state.vocabularySets.length <= 1) {
      if (typeof alert === 'function') alert('Không thể xóa bộ từ vựng duy nhất còn lại!');
      return false;
    }
    state.vocabularySets = state.vocabularySets.filter(s => s.id !== setId);
    if (state.currentSetId === setId) {
      state.currentSetId = state.vocabularySets[0].id;
    }
    saveDatabase();
    return true;
  }

  function addWordToSet(setId, hanzi, pinyin, meaning, example = '') {
    const setObj = getVocabularySetById(setId);
    if (!setObj) return null;

    const newWord = {
      id: 'w_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      hanzi: hanzi.trim(),
      pinyin: pinyin.trim(),
      meaning: meaning.trim(),
      example: example.trim()
    };

    setObj.words.push(newWord);
    setObj.updatedAt = Date.now();
    saveDatabase();
    return newWord;
  }

  function updateWordInSet(setId, wordId, hanzi, pinyin, meaning, example = '') {
    const setObj = getVocabularySetById(setId);
    if (!setObj) return null;

    const word = setObj.words.find(w => w.id === wordId);
    if (word) {
      word.hanzi = hanzi.trim();
      word.pinyin = pinyin.trim();
      word.meaning = meaning.trim();
      word.example = example.trim();
      setObj.updatedAt = Date.now();
      saveDatabase();
    }
    return word;
  }

  function deleteWordFromSet(setId, wordId) {
    const setObj = getVocabularySetById(setId);
    if (!setObj) return false;

    setObj.words = setObj.words.filter(w => w.id !== wordId);
    setObj.updatedAt = Date.now();
    saveDatabase();
    return true;
  }

  function batchAddWordsToSet(setId, wordsList) {
    const setObj = getVocabularySetById(setId);
    if (!setObj || !Array.isArray(wordsList)) return 0;

    let addedCount = 0;
    wordsList.forEach(item => {
      if (item.hanzi && item.pinyin && item.meaning) {
        setObj.words.push({
          id: 'w_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
          hanzi: item.hanzi.trim(),
          pinyin: item.pinyin.trim(),
          meaning: item.meaning.trim(),
          example: (item.example || '').trim()
        });
        addedCount++;
      }
    });

    setObj.updatedAt = Date.now();
    saveDatabase();
    return addedCount;
  }

  function getStudents() {
    return getState().students;
  }

  function getCurrentStudent() {
    const state = getState();
    let stu = state.students.find(s => s.id === state.currentStudentId);
    if (!stu && state.students.length > 0) {
      stu = state.students[0];
      state.currentStudentId = stu.id;
      saveDatabase();
    }
    return stu;
  }

  function setCurrentStudent(studentId) {
    const state = getState();
    const found = state.students.find(s => s.id === studentId);
    if (found) {
      state.currentStudentId = studentId;
      saveDatabase();
    }
  }

  function createStudent(name, code = '') {
    const colors = ['indigo', 'rose', 'emerald', 'amber', 'purple', 'sky', 'teal'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newStudent = {
      id: 'stu_' + Date.now(),
      name: name.trim(),
      code: code.trim() || ('HS' + (getState().students.length + 1).toString().padStart(2, '0')),
      avatarColor: randomColor,
      createdAt: Date.now(),
      wordStats: {},
      studyHistory: []
    };

    getState().students.push(newStudent);
    saveDatabase();
    return newStudent;
  }

  function deleteStudent(studentId) {
    const state = getState();
    if (state.students.length <= 1) {
      if (typeof alert === 'function') alert('Không thể xóa học sinh duy nhất!');
      return false;
    }
    state.students = state.students.filter(s => s.id !== studentId);
    if (state.currentStudentId === studentId) {
      state.currentStudentId = state.students[0].id;
    }
    saveDatabase();
    return true;
  }

  function saveQuizHistory(studentId, historyRecord) {
    const state = getState();
    const student = state.students.find(s => s.id === studentId);
    if (!student) return;

    if (!student.studyHistory) student.studyHistory = [];
    student.studyHistory.unshift({
      id: 'hist_' + Date.now(),
      timestamp: Date.now(),
      ...historyRecord
    });

    if (student.studyHistory.length > 50) {
      student.studyHistory = student.studyHistory.slice(0, 50);
    }

    saveDatabase();
  }

  function updateStudentWordStat(studentId, wordId, updatedStat) {
    const state = getState();
    const student = state.students.find(s => s.id === studentId);
    if (!student) return;

    if (!student.wordStats) student.wordStats = {};
    student.wordStats[wordId] = updatedStat;
    saveDatabase();
  }

  function recordLearnedContent(studentId, entry) {
    const state = getState();
    const student = state.students.find(s => s.id === studentId);
    if (!student || !entry) return null;

    if (!Array.isArray(student.learnedLog)) student.learnedLog = [];
    const record = {
      id: 'learn_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      timestamp: Date.now(),
      mode: entry.mode || 'flashcard',
      setId: entry.setId || '',
      setName: entry.setName || 'Bộ từ vựng',
      title: entry.title || 'Buổi học từ vựng',
      accuracy: typeof entry.accuracy === 'number' ? entry.accuracy : 100,
      durationSec: entry.durationSec || 0,
      items: Array.isArray(entry.items) ? entry.items.slice(0, 200) : []
    };

    student.learnedLog.unshift(record);
    if (student.learnedLog.length > 100) {
      student.learnedLog = student.learnedLog.slice(0, 100);
    }
    saveDatabase();
    return record;
  }

  function getLearnedContent(studentId) {
    const state = getState();
    const student = state.students.find(s => s.id === studentId);
    return (student && Array.isArray(student.learnedLog)) ? student.learnedLog : [];
  }

  function saveLearningCheckpoint(studentId, key, data) {
    const state = getState();
    const student = state.students.find(s => s.id === studentId);
    if (!student || !key) return;

    if (!student.checkpoints || typeof student.checkpoints !== 'object') {
      student.checkpoints = {};
    }
    student.checkpoints[key] = { ...data, updatedAt: Date.now() };
    saveDatabase();
  }

  function getLearningCheckpoint(studentId, key) {
    const state = getState();
    const student = state.students.find(s => s.id === studentId);
    if (!student || !student.checkpoints) return null;
    return student.checkpoints[key] || null;
  }

  function clearLearningCheckpoint(studentId, key) {
    const state = getState();
    const student = state.students.find(s => s.id === studentId);
    if (!student || !student.checkpoints || !student.checkpoints[key]) return;
    delete student.checkpoints[key];
    saveDatabase();
  }

  function getSettings() {
    return getState().settings;
  }

  function updateSettings(newSettings) {
    const state = getState();
    state.settings = { ...state.settings, ...newSettings };
    saveDatabase();
    return state.settings;
  }

  const ieFactory = root.ImportExportStore || (typeof require === 'function' ? require('./import-export.js') : null);
  const authFactory = root.AuthStore || (typeof require === 'function' ? require('./auth-store.js') : null);

  const importExportApi = ieFactory
    ? ieFactory.createImportExport({
        getState,
        getVocabularySetById,
        createVocabularySet,
        saveDatabase,
        replaceDatabaseState,
        getRoot: () => root
      })
    : {};

  const authApi = authFactory
    ? authFactory.createAuthStore({ getState, saveDatabase })
    : {};

  loadDatabase();

  return {
    DEFAULT_SAMPLE_WORDS,
    loadDatabase,
    saveDatabase,
    syncFromServer,
    checkServerHealth,
    getState,
    getVocabularySets,
    getVocabularySetById,
    createVocabularySet,
    updateVocabularySet,
    deleteVocabularySet,
    addWordToSet,
    updateWordInSet,
    deleteWordFromSet,
    batchAddWordsToSet,
    getStudents,
    getCurrentStudent,
    setCurrentStudent,
    createStudent,
    deleteStudent,
    saveQuizHistory,
    updateStudentWordStat,
    recordLearnedContent,
    getLearnedContent,
    saveLearningCheckpoint,
    getLearningCheckpoint,
    clearLearningCheckpoint,
    getSettings,
    updateSettings,
    ...authApi,
    ...importExportApi
  };
});
