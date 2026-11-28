/**
 * Auto-Updater & Stale Cache Cleaner
 * Đảm bảo học sinh mở đường link cũ luôn nhận được phiên bản mới nhất mà không mất dữ liệu học tập.
 */
(function (root) {
  'use strict';

  const VERSION_KEY = 'CVM_APP_VERSION';
  const RELOAD_GUARD_KEY = 'CVM_AUTO_RELOADED_VER';
  const CHECK_INTERVAL_MS = 5 * 60 * 1000;

  async function clearLegacyCaches() {
    try {
      if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.unregister()));
      }
      if (typeof caches !== 'undefined' && typeof caches.keys === 'function') {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
    } catch (e) {
      // Bỏ qua nếu trình duyệt không hỗ trợ Cache API
    }
  }

  async function checkForUpdates() {
    if (typeof window === 'undefined' || typeof fetch !== 'function') return false;
    if (window.location && window.location.protocol === 'file:') return false;

    try {
      const resp = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!resp.ok) return false;
      const info = await resp.json();
      if (!info || !info.version) return false;

      const latestVersion = String(info.version);
      const currentVersion = typeof localStorage !== 'undefined' ? localStorage.getItem(VERSION_KEY) : null;

      if (currentVersion !== latestVersion) {
        await clearLegacyCaches();
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(VERSION_KEY, latestVersion);
        }

        // Nếu người dùng đang mở bản cũ trước đó, tự động nạp lại 1 lần để nhận code mới
        const alreadyReloaded = typeof sessionStorage !== 'undefined'
          ? sessionStorage.getItem(RELOAD_GUARD_KEY) === latestVersion
          : true;

        if (currentVersion && !alreadyReloaded) {
          if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem(RELOAD_GUARD_KEY, latestVersion);
          }
          if (root.AppRegistry && typeof root.AppRegistry.showToast === 'function') {
            root.AppRegistry.showToast(`🔄 Đang cập nhật lên phiên bản mới ${latestVersion}...`, 'info');
          }
          setTimeout(() => {
            window.location.reload();
          }, 800);
          return true;
        }
      }
    } catch (e) {
      // Offline hoặc lỗi mạng tạm thời: giữ nguyên phiên bản hiện tại
    }
    return false;
  }

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
      checkForUpdates();
      setInterval(checkForUpdates, CHECK_INTERVAL_MS);
    });
  }

  root.AutoUpdater = {
    checkForUpdates,
    clearLegacyCaches
  };
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
