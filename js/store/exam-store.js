/**
 * CHINESE VOCABULARY MASTER - EXAM STORE
 * Lưu trữ bài thi do giáo viên phát và bài nộp của học sinh.
 */
(function (root) {
  'use strict';

  function ensureExamCollections() {
    const state = root.DataStore ? root.DataStore.getState() : null;
    if (!state) return null;
    if (!Array.isArray(state.exams)) state.exams = [];
    if (!Array.isArray(state.examSubmissions)) state.examSubmissions = [];
    return state;
  }

  function getExams() {
    const state = ensureExamCollections();
    return state ? state.exams : [];
  }

  function getExamById(examId) {
    return getExams().find((e) => e.id === examId) || null;
  }

  function saveExam(exam) {
    const state = ensureExamCollections();
    if (!state || !exam || !exam.id) return null;
    const idx = state.exams.findIndex((e) => e.id === exam.id);
    if (idx >= 0) {
      state.exams[idx] = { ...state.exams[idx], ...exam };
    } else {
      state.exams.unshift(exam);
    }
    root.DataStore.saveDatabase();
    return exam;
  }

  function toggleExamStatus(examId, isOpen) {
    const state = ensureExamCollections();
    if (!state) return null;
    const exam = state.exams.find((e) => e.id === examId);
    if (!exam) return null;
    exam.isOpen = !!isOpen;
    root.DataStore.saveDatabase();
    return exam;
  }

  function deleteExam(examId) {
    const state = ensureExamCollections();
    if (!state) return;
    state.exams = state.exams.filter((e) => e.id !== examId);
    root.DataStore.saveDatabase();
  }

  function getSubmissions(examId) {
    const state = ensureExamCollections();
    if (!state) return [];
    const list = state.examSubmissions || [];
    return examId ? list.filter((s) => s.examId === examId) : list;
  }

  function getPendingExamsForStudent(studentId) {
    const exams = getExams().filter((e) => e.isOpen !== false);
    if (!studentId) return exams;
    const submittedIds = new Set(
      getSubmissions()
        .filter((s) => s.studentId === studentId)
        .map((s) => s.examId)
    );
    return exams.filter((e) => !submittedIds.has(e.id));
  }

  async function recordSubmission(submission) {
    const state = ensureExamCollections();
    if (!state || !submission) return null;

    state.examSubmissions.unshift(submission);
    root.DataStore.saveDatabase();

    if (typeof fetch === 'function' && root.location && root.location.protocol && root.location.protocol.startsWith('http')) {
      try {
        await fetch('/api/exams/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ submission })
        });
      } catch (_) {
        // Offline or static GitHub Pages mode: local save already succeeded
      }
    }
    return submission;
  }

  root.ExamStore = {
    getExams,
    getExamById,
    saveExam,
    toggleExamStatus,
    deleteExam,
    getSubmissions,
    getPendingExamsForStudent,
    recordSubmission
  };
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
