/**
 * Teacher Accounts, Admin Profile & Password Reset Feature
 */
(function (root) {
  'use strict';
  root.AppRegistry = root.AppRegistry || {};
  const R = root.AppRegistry;

  let cachedAccounts = [];

  async function fetchAccountsList() {
    if (typeof window !== 'undefined' && window.location && window.location.protocol && window.location.protocol.startsWith('http')) {
      try {
        const resp = await fetch('/api/admin/accounts', { cache: 'no-store' });
        if (resp.ok) {
          const data = await resp.json();
          if (data && data.ok && Array.isArray(data.accounts)) {
            cachedAccounts = data.accounts;
            return cachedAccounts;
          }
        }
      } catch (e) {
        // Fallback offline
      }
    }
    cachedAccounts = DataStore.getState().accounts || [];
    return cachedAccounts;
  }

  async function renderAccountsTab() {
    await fetchAccountsList();
    const curAcc = typeof DataStore.getCurrentAccount === 'function' ? DataStore.getCurrentAccount() : null;
    const adminAcc = curAcc || cachedAccounts.find(a => a.role === 'admin') || { username: 'admin', displayName: 'Quản trị viên' };

    const uEl = document.getElementById('adminProfileUsername');
    const dEl = document.getElementById('adminProfileDisplayName');
    if (uEl) uEl.value = adminAcc.username || 'admin';
    if (dEl) dEl.value = adminAcc.displayName || 'Quản trị viên';

    renderAccountsTable();
    R.refreshIcons();
  }

  function renderAccountsTable() {
    const tbody = document.getElementById('accountsTableBody');
    if (!tbody) return;

    const search = (document.getElementById('accountSearchInput')?.value || '').trim().toLowerCase();
    const filtered = cachedAccounts.filter(acc => {
      if (!search) return true;
      return (acc.username || '').toLowerCase().includes(search) ||
             (acc.displayName || '').toLowerCase().includes(search);
    });

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" class="py-8 text-center text-slate-400">Không tìm thấy tài khoản phù hợp.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(acc => {
      const isAdmin = acc.role === 'admin';
      const roleBadge = isAdmin
        ? '<span class="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200 font-bold text-[11px]">Admin</span>'
        : '<span class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold text-[11px]">Học sinh</span>';
      const activeBadge = acc.isActive !== false
        ? '<span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold text-[11px]">Hoạt động</span>'
        : '<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 font-bold text-[11px]">Đã khóa</span>';
      const toggleLabel = acc.isActive !== false ? 'Khóa' : 'Mở khóa';
      const nextActive = acc.isActive === false;

      return `
        <tr class="hover:bg-slate-50/80 transition">
          <td class="py-3 px-4">
            <div class="font-bold text-slate-800">${R.escapeHtml(acc.displayName || acc.username)}</div>
            <div class="text-[11px] font-mono text-slate-500">@${R.escapeHtml(acc.username)}</div>
          </td>
          <td class="py-3 px-4">${roleBadge}</td>
          <td class="py-3 px-4">${activeBadge}</td>
          <td class="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
            <button onclick="App.resetAccountPasswordPrompt('${acc.id}', '${R.escapeHtml(acc.username)}')" class="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg font-bold text-[11px] transition">
              Reset mật khẩu
            </button>
            <button onclick="App.toggleAccountStatus('${acc.id}', ${nextActive})" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold text-[11px] transition">
              ${toggleLabel}
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  async function submitAdminProfileUpdate() {
    const curAcc = typeof DataStore.getCurrentAccount === 'function' ? DataStore.getCurrentAccount() : null;
    const accountId = (curAcc && curAcc.id) || 'acc_admin_01';
    const username = (document.getElementById('adminProfileUsername')?.value || '').trim();
    const displayName = (document.getElementById('adminProfileDisplayName')?.value || '').trim();
    const currentPassword = document.getElementById('adminProfileCurrentPwd')?.value || '';
    const newPassword = (document.getElementById('adminProfileNewPwd')?.value || '').trim();

    try {
      const resp = await fetch('/api/admin/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountId, username, displayName, currentPassword, newPassword })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        alert(data.error || 'Không thể cập nhật thông tin Quản trị.');
        return;
      }
      if (data.state) {
        DataStore.loadDatabase();
        await DataStore.syncFromServer();
      }
      DataStore.setCurrentAccount(data.account);
      R.applyRoleUI('admin');
      document.getElementById('adminProfileCurrentPwd').value = '';
      document.getElementById('adminProfileNewPwd').value = '';
      R.showToast('Đã cập nhật thông tin tài khoản Quản trị!');
      await renderAccountsTab();
    } catch (e) {
      alert('Lỗi kết nối server khi cập nhật tài khoản.');
    }
  }

  async function submitCreateAccount() {
    const username = (document.getElementById('newAccUsername')?.value || '').trim();
    const role = document.getElementById('newAccRole')?.value || 'student';
    const displayName = (document.getElementById('newAccDisplayName')?.value || '').trim();
    const password = (document.getElementById('newAccPassword')?.value || '').trim();

    if (!username || !password) {
      alert('Vui lòng nhập tên đăng nhập và mật khẩu.');
      return;
    }

    try {
      const resp = await fetch('/api/admin/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, role, displayName, password })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        alert(data.error || 'Không thể tạo tài khoản.');
        return;
      }
      await DataStore.syncFromServer();
      document.getElementById('newAccUsername').value = '';
      document.getElementById('newAccDisplayName').value = '';
      R.showToast(`Đã tạo tài khoản @${data.account.username} thành công!`);
      await renderAccountsTab();
      R.renderTeacherStudents();
    } catch (e) {
      alert('Lỗi kết nối server khi tạo tài khoản.');
    }
  }

  async function resetAccountPasswordPrompt(accountId, username) {
    const newPassword = prompt(`Nhập mật khẩu mới để Reset cho tài khoản @${username} (tối thiểu 4 ký tự):`, '123456');
    if (newPassword === null) return;
    if (newPassword.trim().length < 4) {
      alert('Mật khẩu mới phải có tối thiểu 4 ký tự.');
      return;
    }

    try {
      const resp = await fetch('/api/admin/accounts/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountId, newPassword: newPassword.trim() })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        alert(data.error || 'Không thể đặt lại mật khẩu.');
        return;
      }
      await DataStore.syncFromServer();
      R.showToast(`Đã Reset mật khẩu cho @${username}!`);
      await renderAccountsTab();
    } catch (e) {
      alert('Lỗi kết nối server khi đặt lại mật khẩu.');
    }
  }

  async function toggleAccountStatus(accountId, isActive) {
    try {
      const resp = await fetch('/api/admin/accounts/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountId, isActive })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        alert(data.error || 'Không thể thay đổi trạng thái tài khoản.');
        return;
      }
      await DataStore.syncFromServer();
      R.showToast(isActive ? 'Đã mở khóa tài khoản!' : 'Đã khóa tài khoản!');
      await renderAccountsTab();
    } catch (e) {
      alert('Lỗi kết nối server.');
    }
  }

  Object.assign(R, {
    renderAccountsTab,
    renderAccountsTable,
    submitAdminProfileUpdate,
    submitCreateAccount,
    resetAccountPasswordPrompt,
    toggleAccountStatus
  });
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
