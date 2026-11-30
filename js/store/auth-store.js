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

    function authenticateLocally(uname, pwd) {
      const state = getState();
      const lowerUname = uname.toLowerCase();

      if (Array.isArray(state.accounts) && state.accounts.length > 0) {
        const matched = state.accounts.find(a => (a.username || '').toLowerCase() === lowerUname);
        if (matched) {
          if (matched.isActive === false) {
            return { ok: false, error: 'Tài khoản đã bị khóa. Vui lòng liên hệ Giáo viên.' };
          }
          const isPinAdminMatch = matched.role === 'admin' && verifyTeacherPin(pwd);
          if (matched.password === pwd || isPinAdminMatch) {
            const safeAcc = { ...matched };
            delete safeAcc.password;
            return { ok: true, account: safeAcc };
          }
          return { ok: false, error: 'Tên đăng nhập hoặc mật khẩu không chính xác.' };
        }
      }

      if (lowerUname === 'admin' && verifyTeacherPin(pwd)) {
        return {
          ok: true,
          account: { id: 'acc_admin_01', username: 'admin', role: 'admin', displayName: 'Quản trị viên', studentId: null, isActive: true }
        };
      }

      const stu = (state.students || []).find(s => (s.code || '').toLowerCase() === lowerUname);
      if (stu && pwd === '123456') {
        return {
          ok: true,
          account: { id: 'acc_' + stu.id, username: lowerUname, role: 'student', displayName: stu.name, studentId: stu.id, isActive: true }
        };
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
      logout
    };
  }

  return { createAuthStore };
});
