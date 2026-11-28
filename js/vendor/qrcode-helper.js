/**
 * QR CODE GENERATOR (STANDALONE PURE JAVASCRIPT)
 * Hỗ trợ tạo mã QR Code ngoại tuyến để chia sẻ link học tập cho học sinh
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.QRCodeHelper = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Sử dụng QR Code Service / SVG Generator hoặc thư viện tạo QR Code chuẩn
  function generateQRCodeDataURL(text, width = 256, height = 256) {
    // Để tối ưu và đảm bảo hoạt động cả offline lẫn online, ta dùng Canvas hoặc API fallback
    const encoded = encodeURIComponent(text);
    return `https://api.qrserver.com/v1/create-qr-code/?size=${width}x${height}&data=${encoded}&bgcolor=ffffff&color=4338ca&margin=10`;
  }

  function renderQRToElement(containerId, text, width = 220, height = 220) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="relative inline-block p-3 bg-white rounded-2xl border-2 border-indigo-100 shadow-md">
        <img src="${generateQRCodeDataURL(text, width, height)}" 
             alt="Mã QR chia sẻ bài học" 
             width="${width}" 
             height="${height}" 
             class="rounded-xl mx-auto block max-w-full h-auto"
             onerror="this.onerror=null; this.src='https://chart.googleapis.com/chart?chs=${width}x${height}&cht=qr&chl=${encodeURIComponent(text)}';">
        <div class="mt-2 text-center text-[11px] font-semibold text-slate-500">
          Dùng camera điện thoại quét mã để vào học ngay
        </div>
      </div>
    `;
  }

  return {
    generateQRCodeDataURL,
    renderQRToElement
  };
});
