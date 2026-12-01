/**
 * CHINESE VOCABULARY MASTER - AUTH & PIN STORE MODULE
 * Quản lý mã PIN giáo viên, phân quyền vai trò (student / admin) và trạng thái đăng nhập
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AuthStore = factory();
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this), function () {
  'use strict';

  function createAuthStore(deps) {
    const { getState, saveDatabase } = deps;

    function getTeacherPin() {
      return getState().teacherPin || '1234';
    }

    function setTeacherPin(pin) {
      getState().teacherPin = String(pin || '').trim();
      getState().pinUpdatedAt = new Date().toISOString();
      saveDatabase();
    }

    function isDefaultPin() {
      return String(getTeacherPin()).trim() === '1234';
    }

    function getPinLastUpdated() {
      return getState().pinUpdatedAt || null;
    }

    function changeTeacherPin(oldPin, newPin, confirmPin) {
      const currentPin = String(getTeacherPin()).trim();
      const enteredOld = String(oldPin || '').trim();
      const enteredNew = String(newPin || '').trim();
      const enteredConfirm = String(confirmPin || '').trim();

      if (!enteredOld) {
        return { success: false, message: 'Vui lòng nhập mật khẩu quản trị hiện tại.' };
      }
      if (enteredOld !== currentPin) {
        return { success: false, message: 'Mật khẩu hiện tại không chính xác! Vui lòng thử lại.' };
      }
      if (!enteredNew) {
        return { success: false, message: 'Vui lòng nhập mật khẩu mới.' };
      }
      if (enteredNew.length < 4) {
        return { success: false, message: 'Mật khẩu mới phải có tối thiểu 4 ký tự để đảm bảo an toàn.' };
      }
      if (enteredNew.length > 32) {
        return { success: false, message: 'Mật khẩu mới không được vượt quá 32 ký tự.' };
      }
      if (enteredNew !== enteredConfirm) {
        return { success: false, message: 'Xác nhận mật khẩu mới không trùng khớp! Vui lòng nhập lại.' };
      }

      getState().teacherPin = enteredNew;
      getState().pinUpdatedAt = new Date().toISOString();
      saveDatabase();
      return { success: true, message: 'Đổi mật khẩu tài khoản Quản trị viên thành công!' };
    }

    function resetTeacherPinToDefault() {
      getState().teacherPin = '1234';
      getState().pinUpdatedAt = new Date().toISOString();
      saveDatabase();
      return { success: true, message: 'Đã khôi phục mã PIN về mặc định (1234) thành công!' };
    }

    function isPinRequired() {
      return !!getState().requirePinForTeacher;
    }

    function setPinRequired(required) {
      getState().requirePinForTeacher = Boolean(required);
      saveDatabase();
    }

    function getCurrentRole() {
      return getState().currentRole || 'none';
    }

    function setCurrentRole(role) {
      getState().currentRole = role;
      if (role === 'admin') {
        getState().isTeacherLoggedIn = true;
      } else if (role === 'student') {
        getState().isTeacherLoggedIn = false;
      }
      saveDatabase();
    }

    function isTeacherLoggedIn() {
      return Boolean(getState().isTeacherLoggedIn);
    }

    function setTeacherLoggedIn(val) {
      getState().isTeacherLoggedIn = Boolean(val);
      saveDatabase();
    }

    function verifyTeacherPin(pin) {
      const entered = String(pin || '').trim();
      const correct = String(getTeacherPin()).trim();
      return entered === correct;
    }

    function logout() {
      getState().currentRole = 'none';
      getState().isTeacherLoggedIn = false;
      getState().currentAccount = null;
      saveDatabase();
    }

    function getCurrentAccount() {
      return getState().currentAccount || null;
    }

    function setCurrentAccount(account) {
      getState().currentAccount = account || null;
      saveDatabase();
    }

    function ensureDefaultAccounts() {
      const state = getState();
      if (!Array.isArray(state.accounts)) state.accounts = [];
      const now = Date.now();

      if (!state.accounts.some(a => a.role === 'admin')) {
        const pin = String(state.teacherPin || '1234').trim();
        state.accounts.unshift({
          id: 'acc_admin_01',
          username: 'admin',
          password: pin,
          role: 'admin',
          displayName: 'Quản trị viên',
          studentId: null,
          isActive: true,
          createdAt: now,
          updatedAt: now
        });
      }

      const existingStuIds = new Set(state.accounts.filter(a => a.studentId).map(a => a.studentId));
      const existingUsernames = new Set(state.accounts.map(a => (a.username || '').toLowerCase()));

      (state.students || []).forEach(stu => {
        if (!stu || !stu.id || existingStuIds.has(stu.id)) return;
        let base = String(stu.code || stu.id).trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'student';
        let uname = base;
        let idx = 1;
        while (existingUsernames.has(uname)) {
          uname = `${base}${idx++}`;
        }
        existingUsernames.add(uname);
        state.accounts.push({
          id: 'acc_' + stu.id,
          username: uname,
          password: '123456',
          role: 'student',
          displayName: stu.name || uname,
          studentId: stu.id,
          isActive: true,
          createdAt: now,
          updatedAt: now
        });
      });

      return state.accounts;
    }

    function sanitizeAccount(acc) {
      if (!acc) return null;
      const copy = { ...acc };
      delete copy.password;
      delete copy.passwordHash;
      return copy;
    }

    async function callAdminApiWithFallback(endpoint, payload, localHandler) {
      const isHttp = typeof window !== 'undefined' && window.location && window.location.protocol && window.location.protocol.startsWith('http');
      if (isHttp && typeof fetch === 'function') {
        try {
          const resp = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload || {})
          });
          const ctype = (resp.headers && resp.headers.get && resp.headers.get('content-type')) || '';
          if (resp.status !== 404 && resp.status !== 405 && resp.status !== 501 && ctype.includes('application/json')) {
            const data = await resp.json();
            if (!resp.ok || !data.ok) {
              return { ok: false, error: (data && data.error) || 'Thao tác thất bại.' };
            }
            return { ok: true, ...data };
          }
        } catch (e) {
          // Static host (GitHub Pages / Netlify) hoặc offline: chuyển sang xử lý cục bộ
        }
      }
      return localHandler(payload || {});
    }

    async function listAccounts() {
      const isHttp = typeof window !== 'undefined' && window.location && window.location.protocol && window.location.protocol.startsWith('http');
      if (isHttp && typeof fetch === 'function') {
        try {
          const resp = await fetch('/api/admin/accounts', { cache: 'no-store' });
          const ctype = (resp.headers && resp.headers.get && resp.headers.get('content-type')) || '';
          if (resp.ok && ctype.includes('application/json')) {
            const data = await resp.json();
            if (data && data.ok && Array.isArray(data.accounts)) {
              return data.accounts;
            }
          }
        } catch (e) {
          // Fallback cục bộ
        }
      }
      return ensureDefaultAccounts().map(sanitizeAccount);
    }

    function updateAdminProfileLocally(payload) {
      const accounts = ensureDefaultAccounts();
      const state = getState();
      const accountId = String(payload.accountId || 'acc_admin_01');
      const account = accounts.find(a => a.id === accountId && a.role === 'admin');
      if (!account) {
        return { ok: false, error: 'Không tìm thấy tài khoản Quản trị viên.' };
      }

      const newUsername = String(payload.username || account.username).trim().toLowerCase();
      const newDisplay = String(payload.displayName || account.displayName).trim();
      const currentPwd = String(payload.currentPassword || '');
      const newPwd = String(payload.newPassword || '').trim();

      if (newUsername.length < 3) {
        return { ok: false, error: 'Tên đăng nhập phải có ít nhất 3 ký tự.' };
      }
      const duplicate = accounts.some(a => a.id !== accountId && (a.username || '').toLowerCase() === newUsername);
      if (duplicate) {
        return { ok: false, error: `Tên đăng nhập '${newUsername}' đã được sử dụng.` };
      }

      if (newPwd) {
        const matchesCurrent = (account.password !== undefined && account.password === currentPwd) ||
          (account.id === 'acc_admin_01' && verifyTeacherPin(currentPwd));
        if (!matchesCurrent) {
          return { ok: false, error: 'Mật khẩu hiện tại không chính xác.' };
        }
        if (newPwd.length < 4) {
          return { ok: false, error: 'Mật khẩu mới phải có tối thiểu 4 ký tự.' };
        }
        account.password = newPwd;
        if (account.id === 'acc_admin_01') {
          state.teacherPin = newPwd;
        }
      }

      account.username = newUsername;
      account.displayName = newDisplay || newUsername;
      account.updatedAt = Date.now();
      saveDatabase();
      return { ok: true, account: sanitizeAccount(account), offline: true };
    }

    function createAccountLocally(payload) {
      const accounts = ensureDefaultAccounts();
      const state = getState();
      const username = String(payload.username || '').trim().toLowerCase();
      const password = String(payload.password || '').trim();
      const displayName = String(payload.displayName || '').trim();
      const role = String(payload.role || 'student').trim().toLowerCase();

      if (role !== 'admin' && role !== 'student') {
        return { ok: false, error: 'Vai trò không hợp lệ (chỉ nhận admin hoặc student).' };
      }
      if (username.length < 3) {
        return { ok: false, error: 'Tên đăng nhập phải có ít nhất 3 ký tự.' };
      }
      if (password.length < 4) {
        return { ok: false, error: 'Mật khẩu phải có ít nhất 4 ký tự.' };
      }
      if (accounts.some(a => (a.username || '').toLowerCase() === username)) {
        return { ok: false, error: `Tên đăng nhập '${username}' đã tồn tại.` };
      }

      const now = Date.now();
      let studentId = null;
      if (role === 'student') {
        if (!Array.isArray(state.students)) state.students = [];
        studentId = 'stu_' + now;
        const colors = ['indigo', 'rose', 'emerald', 'amber', 'purple', 'sky', 'teal'];
        state.students.push({
          id: studentId,
          name: displayName || username,
          code: username.toUpperCase(),
          avatarColor: colors[state.students.length % colors.length],
          createdAt: now,
          wordStats: {},
          studyHistory: [],
          learnedLog: [],
          checkpoints: {}
        });
      }

      const newAcc = {
        id: 'acc_' + now + '_' + Math.random().toString(36).slice(2, 6),
        username,
        password,
        role,
        displayName: displayName || username,
        studentId,
        isActive: true,
        createdAt: now,
        updatedAt: now
      };
      accounts.push(newAcc);
      saveDatabase();
      return { ok: true, account: sanitizeAccount(newAcc), offline: true };
    }

    function resetAccountPasswordLocally(payload) {
      const accounts = ensureDefaultAccounts();
      const state = getState();
      const accountId = String(payload.accountId || '');
      const pwd = String(payload.newPassword || '').trim();
      if (pwd.length < 4) {
        return { ok: false, error: 'Mật khẩu mới phải có tối thiểu 4 ký tự.' };
      }
      const account = accounts.find(a => a.id === accountId);
      if (!account) {
        return { ok: false, error: 'Không tìm thấy tài khoản cần đặt lại mật khẩu.' };
      }
      account.password = pwd;
      account.updatedAt = Date.now();
      if (account.id === 'acc_admin_01') {
        state.teacherPin = pwd;
      }
      saveDatabase();
      return { ok: true, account: sanitizeAccount(account), offline: true };
    }

    function toggleAccountActiveLocally(payload) {
      const accounts = ensureDefaultAccounts();
      const accountId = String(payload.accountId || '');
      const isActive = Boolean(payload.isActive);
      const account = accounts.find(a => a.id === accountId);
      if (!account) {
        return { ok: false, error: 'Không tìm thấy tài khoản.' };
      }
      if (!isActive && account.role === 'admin') {
        const activeAdmins = accounts.filter(a => a.role === 'admin' && a.isActive !== false);
        if (activeAdmins.length <= 1 && account.isActive !== false) {
          return { ok: false, error: 'Không thể khóa tài khoản Quản trị viên hoạt động cuối cùng.' };
        }
      }
      account.isActive = isActive;
      account.updatedAt = Date.now();
      saveDatabase();
      return { ok: true, account: sanitizeAccount(account), offline: true };
    }

    function updateAdminProfile(payload) {
      return callAdminApiWithFallback('/api/admin/profile', payload, updateAdminProfileLocally);
    }

    function createAccount(payload) {
      return callAdminApiWithFallback('/api/admin/accounts', payload, createAccountLocally);
    }

    function resetAccountPassword(accountId, newPassword) {
      return callAdminApiWithFallback(
        '/api/admin/accounts/reset-password',
        { accountId, newPassword },
        resetAccountPasswordLocally
      );
    }

    function toggleAccountActive(accountId, isActive) {
      return callAdminApiWithFallback(
        '/api/admin/accounts/toggle',
        { accountId, isActive },
        toggleAccountActiveLocally
      );
    }

    function authenticateLocally(uname, pwd) {
      const accounts = ensureDefaultAccounts();
      const lowerUname = uname.toLowerCase();

      const matched = accounts.find(a => (a.username || '').toLowerCase() === lowerUname);
      if (matched) {
        if (matched.isActive === false) {
          return { ok: false, error: 'Tài khoản đã bị khóa. Vui lòng liên hệ Giáo viên.' };
        }
        const isPinAdminMatch = matched.role === 'admin' && verifyTeacherPin(pwd);
        if (matched.password === pwd || isPinAdminMatch) {
          return { ok: true, account: sanitizeAccount(matched) };
        }
        return { ok: false, error: 'Tên đăng nhập hoặc mật khẩu không chính xác.' };
      }

      return { ok: false, error: 'Tên đăng nhập hoặc mật khẩu không chính xác.' };
    }

    async function loginWithCredentials(username, password) {
      const uname = String(username || '').trim();
      const pwd = String(password || '');
      if (!uname || !pwd) {
        return { ok: false, error: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.' };
      }

      const isHttp = typeof window !== 'undefined' && window.location && window.location.protocol && window.location.protocol.startsWith('http');
      if (isHttp && typeof fetch === 'function') {
        try {
          const resp = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: uname, password: pwd })
          });
          const ctype = (resp.headers && resp.headers.get && resp.headers.get('content-type')) || '';
          if (resp.status !== 404 && resp.status !== 405 && resp.status !== 501 && ctype.includes('application/json')) {
            const data = await resp.json();
            if (!resp.ok || !data.ok) {
              return { ok: false, error: (data && data.error) || 'Đăng nhập thất bại.' };
            }
            return { ok: true, account: data.account };
          }
        } catch (e) {
          // Static host (GitHub Pages / Netlify) hoặc lỗi mạng: chuyển sang xác thực cục bộ
        }
      }

      return authenticateLocally(uname, pwd);
    }

    return {
      getTeacherPin,
      setTeacherPin,
      isDefaultPin,
      getPinLastUpdated,
      changeTeacherPin,
      resetTeacherPinToDefault,
      isPinRequired,
      setPinRequired,
      getCurrentRole,
      setCurrentRole,
      isTeacherLoggedIn,
      setTeacherLoggedIn,
      verifyTeacherPin,
      getCurrentAccount,
      setCurrentAccount,
      loginWithCredentials,
      listAccounts,
      updateAdminProfile,
      createAccount,
      resetAccountPassword,
      toggleAccountActive,
      logout
    };
  }

  return { createAuthStore };
});
