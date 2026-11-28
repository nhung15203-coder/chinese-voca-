/**
 * Auto-mounted HTML template for modals
 */
(function () {
  'use strict';
const el = document.getElementById('mountModals');
  if (el) {
    el.outerHTML = `
  <!-- ==================== MODALS ==================== -->

  <!-- Modal: Thêm / Sửa Từ Vựng Đơn Lẻ -->
  <div id="modalWord" class="hidden fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4">
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 id="modalWordTitle" class="font-bold text-slate-900 text-base">Thêm từ vựng mới</h3>
        <button onclick="App.closeWordModal()" class="text-slate-400 hover:text-slate-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <input type="hidden" id="modalWordEditId">

      <div class="space-y-3 text-xs">
        <div>
          <label class="font-bold text-slate-700 block mb-1">Chữ Hán (汉字) <span class="text-rose-500">*</span></label>
          <input type="text" id="modalInputHanzi" placeholder="Ví dụ: 老师" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-300 font-bold text-slate-800 chinese-text text-base">
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">Pinyin có dấu thanh điệu <span class="text-rose-500">*</span></label>
          <div class="relative">
            <input type="text" id="modalInputPinyin" placeholder="Ví dụ: lǎoshī (hoặc gõ lao3shi1)" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-300 font-semibold text-slate-800">
          </div>
          <span class="text-[11px] text-slate-400 mt-1 block">Gõ số thanh như <code>lao3shi1</code> hệ thống sẽ tự đổi thành <code>lǎoshī</code>!</span>
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">Nghĩa tiếng Việt <span class="text-rose-500">*</span></label>
          <input type="text" id="modalInputMeaning" placeholder="Ví dụ: Giáo viên, thầy cô giáo" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-300 font-semibold text-slate-800">
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">Câu ví dụ minh họa (tùy chọn)</label>
          <input type="text" id="modalInputExample" placeholder="Ví dụ: 李老师很热心。(Thầy Lý rất nhiệt tình.)" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-300 text-slate-700">
        </div>
      </div>

      <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
        <button onclick="App.closeWordModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Hủy</button>
        <button onclick="App.saveWordModal()" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm">Lưu từ vựng</button>
      </div>
    </div>
  </div>

  <!-- Modal: Tải File Excel / CSV & Xem Trước Dữ Liệu Trước Khi Lưu -->
  <div id="modalImport" class="hidden fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4">
    <div class="bg-white rounded-3xl max-w-3xl w-full p-6 shadow-2xl space-y-4 max-h-[92vh] flex flex-col">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h3 class="font-bold text-slate-900 text-base flex items-center gap-2">
            <i data-lucide="file-spreadsheet" class="w-5 h-5 text-emerald-600"></i>
            Tải lên từ vựng (Excel, Google Sheets, Clipboard, CSV)
          </h3>
          <p class="text-xs text-slate-500">Hỗ trợ nhận diện thông minh mọi định dạng file Excel (.xlsx, .xls) hoặc dán trực tiếp.</p>
        </div>
        <button onclick="App.closeImportModal()" class="text-slate-400 hover:text-slate-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <!-- Tab Chuyển Đổi Nguồn Dữ Liệu -->
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <div class="flex items-center gap-2">
          <button id="importTabFile" onclick="App.switchImportTab('file')" class="px-3.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 font-bold text-xs flex items-center gap-1.5 border border-emerald-200 transition">
            <i data-lucide="file-up" class="w-4 h-4 text-emerald-600"></i>
            <span>Tải File Excel / CSV (.xlsx) ⭐</span>
          </button>
          <button id="importTabGdrive" onclick="App.switchImportTab('gdrive')" class="px-3.5 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100 font-semibold text-xs flex items-center gap-1.5 transition">
            <i data-lucide="cloud-download" class="w-4 h-4 text-sky-600"></i>
            <span>Từ Google Drive / Sheets</span>
          </button>
          <button id="importTabPaste" onclick="App.switchImportTab('paste')" class="px-3.5 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100 font-semibold text-xs flex items-center gap-1.5 transition">
            <i data-lucide="clipboard" class="w-4 h-4 text-slate-500"></i>
            <span>Dán văn bản</span>
          </button>
        </div>

        <!-- NÚT 1-CLICK DÁN NHANH TỪ BỘ NHỚ TẠM (CLIPBOARD) SIÊU TIỆN -->
        <button onclick="App.pasteFromClipboard()" class="px-3 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition" title="Đọc dữ liệu vừa Copy từ Excel hoặc Google Sheets chỉ trong 1 giây">
          <i data-lucide="clipboard-paste" class="w-4 h-4"></i>
          <span>Dán nhanh từ Clipboard (1-Click)</span>
        </button>
      </div>

      <div class="space-y-4 overflow-y-auto flex-1 text-xs pr-1">
        
        <!-- NGUỒN 1: CHỌN FILE EXCEL / CSV TỪ MÁY TÍNH (MẶC ĐỊNH) -->
        <div id="importViewFile" class="space-y-3">
          <div id="fileDropZone" 
               ondragover="event.preventDefault(); this.classList.add('border-emerald-500', 'bg-emerald-100/50');"
               ondragleave="this.classList.remove('border-emerald-500', 'bg-emerald-100/50');"
               ondrop="App.handleFileDrop(event)"
               onclick="document.getElementById('importFileInput').click()"
               class="border-2 border-dashed border-emerald-300 bg-emerald-50/20 rounded-2xl p-7 text-center hover:border-emerald-500 hover:bg-emerald-50/40 transition cursor-pointer">
            <div class="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-2 shadow-sm">
              <i data-lucide="file-spreadsheet" class="w-7 h-7"></i>
            </div>
            <p class="font-black text-slate-800 text-sm">Bấm để chọn file Excel (.xlsx, .xls) hoặc Kéo & Thả file vào đây</p>
            <p class="text-slate-500 text-[11px] mt-1">Hỗ trợ nhận diện tự động cột Chữ Hán, Pinyin (có dấu hoặc số thanh), Nghĩa tiếng Việt, Ví dụ</p>
            <div class="mt-3 inline-flex items-center gap-2 bg-emerald-600 text-white font-bold px-4 py-1.5 rounded-xl text-xs shadow-xs">
              <i data-lucide="folder-open" class="w-3.5 h-3.5"></i>
              <span>Chọn file từ máy tính</span>
            </div>
            <input type="file" id="importFileInput" accept=".xlsx, .xls, .xlsm, .xlsb, .csv, .txt, .tsv" onchange="App.handleImportFileSelect(event)" class="hidden">
          </div>
        </div>

        <!-- NGUỒN 2: GOOGLE DRIVE / GOOGLE SHEETS -->
        <div id="importViewGdrive" class="hidden space-y-3">
          <div class="bg-gradient-to-r from-sky-50 to-indigo-50/40 border border-sky-200 rounded-2xl p-5 space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold shadow-md shadow-sky-200">
                <i data-lucide="cloud-download" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="font-bold text-slate-900 text-sm">Nhập dữ liệu trực tiếp từ Google Sheets / Google Drive</h4>
                <p class="text-[11px] text-slate-500">Chỉ cần dán link bảng tính Google Sheets để phần mềm tự động nạp bài học.</p>
              </div>
            </div>

            <div class="space-y-2 pt-1">
              <label class="font-bold text-slate-700 block text-xs">Dán đường link Google Sheets vào đây (Ctrl + V):</label>
              <div class="flex flex-col sm:flex-row items-center gap-2">
                <input type="text" id="gdriveUrlInput" placeholder="Ví dụ: https://docs.google.com/spreadsheets/d/1BxiMVs.../edit?usp=sharing" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-sky-400 bg-white">
                <button onclick="App.handleImportFromGoogleDrive()" id="btnFetchGdrive" class="w-full sm:w-auto px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md shadow-sky-200 transition flex items-center justify-center gap-1.5 whitespace-nowrap">
                  <i data-lucide="download-cloud" class="w-4 h-4"></i>
                  <span>Tải dữ liệu</span>
                </button>
              </div>
            </div>

            <!-- Hướng dẫn chia sẻ Google Sheets -->
            <div class="p-3 bg-white rounded-xl border border-sky-100 text-[11px] text-slate-600 space-y-1">
              <div class="font-bold text-sky-900 flex items-center gap-1">
                <i data-lucide="info" class="w-3.5 h-3.5 text-sky-600"></i>
                <span>Mẹo khi dùng Google Sheets:</span>
              </div>
              <p>1. Nếu mở trực tiếp phần mềm từ máy tính (file:///), trình duyệt chặn kết nối tự động. Thầy/Cô chỉ cần mở Google Sheets, bấm <strong class="text-indigo-600">Ctrl + A</strong> rồi <strong class="text-indigo-600">Ctrl + C</strong>, sau đó bấm nút <strong class="text-purple-600">"Dán nhanh từ Clipboard"</strong> ở trên là xong ngay!</p>
              <p>2. Hoặc đảm bảo quyền chia sẻ: <strong>"Bất kỳ ai có đường liên kết"</strong> có quyền <strong>"Người xem"</strong>.</p>
            </div>
          </div>
        </div>

        <!-- NGUỒN 3: DÁN VĂN BẢN TRỰC TIẾP -->
        <div id="importViewPaste" class="hidden space-y-2">
          <textarea id="importPasteArea" rows="5" placeholder="Sao chép (Copy) các ô từ Google Sheets / Excel rồi dán (Paste) vào đây...&#10;Ví dụ:&#10;学习&#9;xuéxí&#9;Học tập&#10;老师&#9;lǎoshī&#9;Giáo viên" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono text-xs focus:ring-2 focus:ring-indigo-300"></textarea>
          <div class="flex items-center gap-2">
            <button onclick="App.previewPastedData()" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-xs">
              <i data-lucide="play" class="w-3.5 h-3.5"></i>
              <span>Phân tích dữ liệu vừa dán</span>
            </button>
            <button onclick="App.pasteFromClipboard()" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition flex items-center gap-1">
              <i data-lucide="clipboard" class="w-3.5 h-3.5"></i>
              <span>Dán từ Clipboard</span>
            </button>
          </div>
        </div>

        <!-- KHUNG XEM TRƯỚC DỮ LIỆU & ÁNH XẠ CỘT (DÙNG CHUNG CHO CÁC NGUỒN) -->
        <div id="importPreviewContainer" class="hidden space-y-3 pt-2">
          
          <!-- Hàng thông tin kết quả và chọn đích lưu -->
          <div class="bg-indigo-50/60 p-3.5 rounded-2xl border border-indigo-100 space-y-2.5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h4 class="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                <i data-lucide="check-circle" class="w-4 h-4 text-emerald-600"></i>
                <span>Đã nạp thành công: <strong id="importPreviewCount" class="text-indigo-700 font-black text-sm">0</strong> từ vựng</span>
              </h4>
              <div id="importSheetSelectGroup" class="hidden flex items-center gap-1.5 text-xs">
                <span class="text-slate-500 font-semibold">Chọn Sheet:</span>
                <select id="importSheetSelect" onchange="App.handleImportSheetChange(this.value)" class="bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-800 text-xs"></select>
              </div>
            </div>

            <!-- Tùy chọn nơi lưu -->
            <div class="pt-2 border-t border-indigo-100/80 flex flex-col sm:flex-row sm:items-center gap-4 text-xs">
              <span class="font-bold text-slate-700">Lưu vào đâu:</span>
              <label class="flex items-center gap-1.5 cursor-pointer">
                <input type="radio" name="importDestination" value="current" id="importDestCurrent" checked onchange="App.handleImportDestChange()" class="text-indigo-600 focus:ring-indigo-400">
                <span>Thêm vào bộ hiện tại (<strong id="importCurrentSetNameDisplay">Bộ đang chọn</strong>)</span>
              </label>
              <label class="flex items-center gap-1.5 cursor-pointer">
                <input type="radio" name="importDestination" value="new" id="importDestNew" onchange="App.handleImportDestChange()" class="text-indigo-600 focus:ring-indigo-400">
                <span>Tạo thành bộ từ vựng mới</span>
              </label>
            </div>

            <!-- Ô nhập tên bộ mới (hiển thị khi chọn tạo bộ mới) -->
            <div id="importNewSetInputGroup" class="hidden pt-1">
              <input type="text" id="importNewSetTitleInput" placeholder="Nhập tên bộ từ vựng mới (ví dụ: HSK 1 - Bài 5: Trường học)..." class="w-full bg-white border border-indigo-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-indigo-300">
            </div>
          </div>

          <!-- Bộ điều chỉnh ánh xạ cột (Column Mapper) - LUÔN HIỂN THỊ -->
          <div class="space-y-1">
            <div class="flex items-center justify-between text-[11px] text-slate-500 font-semibold px-1">
              <span>Khớp nối các cột trong file:</span>
              <span>Đổi tên cột bên dưới nếu hệ thống nhận diện chưa đúng</span>
            </div>
            <div id="columnMappingSection" class="bg-slate-50 p-3 rounded-2xl border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              <div>
                <label class="font-bold text-slate-700 block mb-1">Cột Chữ Hán:</label>
                <select id="mapColHanzi" onchange="App.handleColumnMappingChange()" class="w-full bg-white border border-slate-300 rounded-lg p-1.5 font-bold text-indigo-700"></select>
              </div>
              <div>
                <label class="font-bold text-slate-700 block mb-1">Cột Pinyin:</label>
                <select id="mapColPinyin" onchange="App.handleColumnMappingChange()" class="w-full bg-white border border-slate-300 rounded-lg p-1.5 font-bold text-slate-800"></select>
              </div>
              <div>
                <label class="font-bold text-slate-700 block mb-1">Cột Nghĩa tiếng Việt:</label>
                <select id="mapColMeaning" onchange="App.handleColumnMappingChange()" class="w-full bg-white border border-slate-300 rounded-lg p-1.5 font-bold text-slate-800"></select>
              </div>
              <div>
                <label class="font-bold text-slate-700 block mb-1">Cột Ví dụ minh họa:</label>
                <select id="mapColExample" onchange="App.handleColumnMappingChange()" class="w-full bg-white border border-slate-300 rounded-lg p-1.5 font-medium text-slate-600"></select>
              </div>
            </div>
          </div>

          <!-- Bảng xem trước -->
          <div class="border border-slate-200 rounded-2xl max-h-52 overflow-y-auto shadow-inner bg-white">
            <table class="w-full text-left border-collapse text-[11px]">
              <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold sticky top-0 z-10">
                <tr>
                  <th class="p-2.5 w-10 text-center">STT</th>
                  <th class="p-2.5">Chữ Hán</th>
                  <th class="p-2.5">Pinyin</th>
                  <th class="p-2.5">Nghĩa tiếng Việt</th>
                  <th class="p-2.5">Ví dụ minh họa</th>
                </tr>
              </thead>
              <tbody id="importPreviewTableBody" class="divide-y divide-slate-100 text-slate-700">
                <!-- Preview rows -->
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <div class="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <button onclick="App.downloadRealExcelTemplate()" class="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1">
            <i data-lucide="file-spreadsheet" class="w-3.5 h-3.5"></i>
            Tải file mẫu Excel (.xlsx)
          </button>
          <span class="text-slate-300">•</span>
          <button onclick="App.downloadExcelTemplate()" class="text-xs font-medium text-slate-500 hover:underline flex items-center gap-1">
            <i data-lucide="file-text" class="w-3.5 h-3.5"></i>
            Tải mẫu CSV
          </button>
        </div>
        <div class="flex items-center gap-2 ml-auto">
          <button onclick="App.closeImportModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Hủy</button>
          <button id="importConfirmBtn" disabled onclick="App.confirmImportData()" class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl shadow-md shadow-emerald-200 flex items-center gap-1.5 transition">
            <i data-lucide="check" class="w-4 h-4"></i>
            <span id="importConfirmBtnText">Lưu vào bộ từ vựng</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal: Tạo Bộ Từ Mới -->
  <div id="modalCreateSet" class="hidden fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4">
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="font-bold text-slate-900 text-base">Tạo bộ từ vựng mới</h3>
        <button onclick="App.closeCreateSetModal()" class="text-slate-400 hover:text-slate-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="space-y-3 text-xs">
        <div>
          <label class="font-bold text-slate-700 block mb-1">Tên bộ từ vựng <span class="text-rose-500">*</span></label>
          <input type="text" id="modalSetName" placeholder="Ví dụ: Bài 3: Ở nhà hàng" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-300 font-semibold text-slate-800">
        </div>
        <div>
          <label class="font-bold text-slate-700 block mb-1">Mô tả bộ từ</label>
          <input type="text" id="modalSetDesc" placeholder="Ví dụ: Từ vựng gọi món ăn, đồ uống và thanh toán" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-300 text-slate-700">
        </div>
      </div>

      <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
        <button onclick="App.closeCreateSetModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Hủy</button>
        <button onclick="App.confirmCreateSet()" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm">Tạo bộ từ</button>
      </div>
    </div>
  </div>

  <!-- Modal: Tạo Học Sinh Mới -->
  <div id="modalCreateStudent" class="hidden fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4">
    <div class="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="font-bold text-slate-900 text-base">Thêm học sinh mới</h3>
        <button onclick="App.closeCreateStudentModal()" class="text-slate-400 hover:text-slate-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="space-y-3 text-xs">
        <div>
          <label class="font-bold text-slate-700 block mb-1">Họ và tên học sinh <span class="text-rose-500">*</span></label>
          <input type="text" id="modalStudentName" placeholder="Ví dụ: Lê Minh Hùng" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-300 font-semibold text-slate-800">
        </div>
        <div>
          <label class="font-bold text-slate-700 block mb-1">Mã học sinh / Lớp</label>
          <input type="text" id="modalStudentCode" placeholder="Ví dụ: HS03 hoặc Lớp 6A" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-300 text-slate-700">
        </div>
      </div>

      <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
        <button onclick="App.closeCreateStudentModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Hủy</button>
        <button onclick="App.confirmCreateStudent()" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm">Thêm học sinh</button>
      </div>
    </div>
  </div>

  <!-- Modal: Chia Sẻ Bộ Từ Vựng Cho Học Sinh (Link & QR Code) -->
  <div id="modalShareSet" class="hidden fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4">
    <div class="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h3 class="font-bold text-slate-900 text-base flex items-center gap-2">
            <i data-lucide="share-2" class="w-5 h-5 text-indigo-600"></i>
            Chia sẻ bài học cho học sinh
          </h3>
          <p id="shareModalSubtitle" class="text-xs text-slate-500">Gửi link hoặc mã QR để học sinh truy cập vào học ngay trên điện thoại/máy tính.</p>
        </div>
        <button onclick="App.closeShareModal()" class="text-slate-400 hover:text-slate-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="space-y-4 text-xs">
        <!-- Đường link chia sẻ -->
        <div>
          <label class="font-bold text-slate-700 block mb-1">Đường link bài học (gửi qua Zalo / Facebook / Google Classroom):</label>
          <div class="flex items-center gap-2">
            <input type="text" id="shareLinkInput" readonly class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-[11px] text-indigo-700 select-all">
            <button id="copyShareLinkBtn" onclick="App.copyShareLink()" class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-sm transition whitespace-nowrap flex items-center gap-1.5">
              <i data-lucide="copy" class="w-4 h-4"></i>
              <span>Sao chép Link</span>
            </button>
          </div>
        </div>

        <!-- Khung Mã QR Code -->
        <div class="text-center pt-2">
          <span class="font-bold text-slate-700 block mb-2">Hoặc quét mã QR Code bằng điện thoại:</span>
          <div id="shareQrContainer" class="flex justify-center my-2">
            <!-- QR code render từ JS -->
          </div>
          <p class="text-[11px] text-slate-400 mt-1">Giáo viên có thể chiếu mã QR này trên máy chiếu hoặc chụp gửi vào nhóm lớp.</p>
        </div>
      </div>

      <div class="pt-3 border-t border-slate-100 flex justify-end">
        <button onclick="App.closeShareModal()" class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition">
          Đóng
        </button>
      </div>
    </div>
  </div>

  <!-- Modal: Xác Thực Mã PIN Giáo Viên -->
  <div id="modalTeacherPin" class="hidden fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4">
    <div class="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="font-bold text-slate-900 text-base flex items-center gap-2">
          <i data-lucide="lock" class="w-5 h-5 text-indigo-600"></i>
          Xác thực quyền Giáo viên
        </h3>
        <button onclick="App.closeTeacherPinModal()" class="text-slate-400 hover:text-slate-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="space-y-3 text-xs text-center">
        <p class="text-slate-600">Khu vực Giáo viên đang được khóa bảo vệ. Vui lòng nhập mã PIN để tiếp tục:</p>
        <input type="password" id="inputTeacherPin" maxlength="6" placeholder="Mã PIN (Mặc định: 1234)" class="w-40 mx-auto px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-center font-mono font-black text-xl text-slate-900 focus:ring-2 focus:ring-indigo-300 tracking-widest">
        <p id="pinErrorMsg" class="hidden text-rose-600 font-bold text-[11px]">Mã PIN không chính xác! Vui lòng thử lại.</p>
      </div>

      <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
        <button onclick="App.closeTeacherPinModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Hủy</button>
        <button onclick="App.confirmTeacherPin()" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm">Xác nhận</button>
      </div>
    </div>
  </div>

  <!-- Modal: Báo Cáo Kết Quả Gửi Thầy/Cô (Zalo) -->
  <div id="modalShareResult" class="hidden fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4">
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="font-bold text-slate-900 text-base flex items-center gap-2">
          <i data-lucide="send" class="w-5 h-5 text-emerald-600"></i>
          Gửi kết quả bài kiểm tra cho Thầy/Cô
        </h3>
        <button onclick="App.closeShareResultModal()" class="text-slate-400 hover:text-slate-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="space-y-3 text-xs">
        <p class="text-slate-600">Đoạn tin nhắn kết quả đã được soạn sẵn đầy đủ thông tin:</p>
        <textarea id="shareResultTextArea" rows="7" readonly class="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-sans text-xs text-slate-800 leading-relaxed select-all"></textarea>
      </div>

      <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
        <span id="copiedToast" class="hidden text-xs text-emerald-600 font-bold">✓ Đã sao chép!</span>
        <div class="flex items-center gap-2 ml-auto">
          <button onclick="App.closeShareResultModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Đóng</button>
          <button onclick="App.copyResultToClipboard()" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5">
            <i data-lucide="copy" class="w-4 h-4"></i>
            <span>Sao chép gửi Zalo</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal: Đổi Mật Khẩu Quản Trị Viên (Admin PIN) -->
  <div id="modalChangeAdminPin" class="hidden fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4">
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
            <i data-lucide="key-round" class="w-5 h-5"></i>
          </div>
          <div>
            <h3 class="font-extrabold text-slate-900 text-base leading-tight">Đổi Mật Khẩu Quản Trị</h3>
            <p class="text-[11px] text-slate-400">Thiết lập mã PIN bảo mật cho tài khoản Giáo viên</p>
          </div>
        </div>
        <button onclick="App.closeChangePinModal()" class="text-slate-400 hover:text-slate-600 transition">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="space-y-3.5 text-xs">
        <!-- Thông báo lỗi hoặc thành công -->
        <div id="changePinAlertMsg" class="hidden px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2"></div>

        <!-- Mật khẩu hiện tại -->
        <div>
          <label class="block font-bold text-slate-700 mb-1">Mật khẩu hiện tại:</label>
          <div class="relative">
            <input type="password" id="inputCurrentAdminPin" placeholder="Nhập mật khẩu hiện tại (mặc định: 1234)" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 pr-10 focus:ring-2 focus:ring-indigo-300 focus:bg-white transition">
            <button type="button" onclick="App.toggleInputVisibility('inputCurrentAdminPin', 'iconEyeCurrent')" class="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
              <i id="iconEyeCurrent" data-lucide="eye" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- Mật khẩu mới -->
        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="font-bold text-slate-700">Mật khẩu mới:</label>
            <span class="text-[10px] text-slate-400 font-medium">Tối thiểu 4 ký tự (chữ hoặc số)</span>
          </div>
          <div class="relative">
            <input type="password" id="inputNewAdminPin" placeholder="Nhập mật khẩu mới (tối thiểu 4 ký tự)" oninput="App.checkNewPinStrength(this.value)" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 pr-10 focus:ring-2 focus:ring-indigo-300 focus:bg-white transition">
            <button type="button" onclick="App.toggleInputVisibility('inputNewAdminPin', 'iconEyeNew')" class="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
              <i id="iconEyeNew" data-lucide="eye" class="w-4 h-4"></i>
            </button>
          </div>
          <!-- Thanh hiển thị độ mạnh -->
          <div class="mt-1.5 flex items-center gap-2">
            <div class="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
              <div id="pinStrengthBar" class="h-full w-0 bg-rose-500 transition-all duration-300"></div>
            </div>
            <span id="pinStrengthText" class="text-[10px] font-bold text-slate-400">Chưa nhập</span>
          </div>
        </div>

        <!-- Xác nhận mật khẩu mới -->
        <div>
          <label class="block font-bold text-slate-700 mb-1">Xác nhận mật khẩu mới:</label>
          <div class="relative">
            <input type="password" id="inputConfirmAdminPin" placeholder="Nhập lại mật khẩu mới" oninput="App.checkPinConfirmationMatch()" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 pr-10 focus:ring-2 focus:ring-indigo-300 focus:bg-white transition">
            <button type="button" onclick="App.toggleInputVisibility('inputConfirmAdminPin', 'iconEyeConfirm')" class="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
              <i id="iconEyeConfirm" data-lucide="eye" class="w-4 h-4"></i>
            </button>
          </div>
          <p id="pinMatchStatusText" class="hidden text-[10px] font-bold mt-1"></p>
        </div>

        <div class="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100 text-[11px] text-slate-600 flex items-start gap-2">
          <i data-lucide="info" class="w-4 h-4 text-indigo-600 shrink-0 mt-0.5"></i>
          <span>Sau khi đổi, bạn sẽ dùng mật khẩu mới này để đăng nhập vào quyền Quản trị viên/Giáo viên trên máy tính này.</span>
        </div>
      </div>

      <div class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
        <button onclick="App.closeChangePinModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition">
          Hủy bỏ
        </button>
        <button onclick="App.submitChangeAdminPin()" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5">
          <i data-lucide="check" class="w-4 h-4"></i>
          <span>Lưu mật khẩu mới</span>
        </button>
      </div>
    </div>
  </div>

  <!-- Modal: Quên / Khôi Phục Mã PIN Quản Trị Viên -->
  <div id="modalForgotPin" class="hidden fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4">
    <div class="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div class="flex items-center gap-2">
          <div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
            <i data-lucide="help-circle" class="w-5 h-5"></i>
          </div>
          <div>
            <h3 class="font-extrabold text-slate-900 text-base">Quên mã PIN Quản trị?</h3>
            <p class="text-[11px] text-slate-400">Khôi phục quyền truy cập Giáo viên</p>
          </div>
        </div>
        <button onclick="App.closeForgotPinModal()" class="text-slate-400 hover:text-slate-600 transition">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="space-y-3 text-xs leading-relaxed text-slate-600">
        <p>Hệ thống học tập hoạt động hoàn toàn bảo mật trên máy tính của bạn.</p>
        <div class="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 space-y-1">
          <p class="font-bold">Cách khôi phục nhanh:</p>
          <p class="text-[11px]">Bấm vào nút <strong>"Đặt lại về mặc định (1234)"</strong> bên dưới để đưa mật khẩu quản trị về mã ban đầu <strong>1234</strong>.</p>
        </div>
        <p class="text-[11px] text-slate-400 italic text-center">Sau khi đặt lại, bạn có thể đăng nhập ngay bằng mã 1234 và đổi sang mật khẩu mới trong phần Cài đặt.</p>
      </div>

      <div class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
        <button onclick="App.closeForgotPinModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition">
          Đóng
        </button>
        <button onclick="App.executeResetAdminPinFromModal()" class="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-extrabold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
          <span>Đặt lại về 1234</span>
        </button>
      </div>
    </div>
  </div>

  <!-- Modal: Hướng Dẫn & Cấp Quyền Truy Cập Micro (Microphone Permission) -->
<div id="modalMicPermission" class="hidden fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4">
  <div class="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in duration-200 border border-slate-100">
    <div class="flex items-center justify-between border-b border-slate-100 pb-3">
      <div class="flex items-center gap-2.5">
        <div class="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100 shadow-sm">
          <i data-lucide="mic" class="w-5 h-5"></i>
        </div>
        <div>
          <h3 class="font-black text-slate-900 text-base">Cấp Quyền Sử Dụng Micro (Microphone)</h3>
          <p class="text-[11px] text-slate-400">Kích hoạt để luyện nói & chấm điểm phát âm tiếng Trung</p>
        </div>
      </div>
      <button onclick="App.closeMicPermissionModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>

    <!-- Cảnh báo nếu đang mở bằng file:// -->
    <div id="micProtocolAlert" class="hidden p-3.5 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 text-xs space-y-2">
      <div class="flex items-center gap-2 font-bold text-amber-900">
        <i data-lucide="alert-triangle" class="w-4 h-4 text-amber-600"></i>
        <span>Bạn đang mở trực tiếp từ tệp (file:///...)</span>
      </div>
      <p class="leading-relaxed">
        Trình duyệt (Chrome / Cốc Cốc / Edge) mặc định sẽ <strong>khóa Micro</strong> đối với các trang mở trực tiếp từ ổ cứng máy tính vì chính sách bảo mật trình duyệt.
      </p>
      <div class="p-2.5 bg-white/80 rounded-xl border border-amber-200/80 font-semibold text-slate-800">
        👉 <strong>Cách bật Micro 100% cực nhanh:</strong> Hãy nhấp đúp file <strong class="text-indigo-600">KHOI_DONG.bat</strong> trong thư mục phần mềm (sẽ tự động chạy máy chủ nội bộ <code class="text-indigo-600 font-mono">http://localhost:8080</code>) rồi bấm <strong>"Cho phép" (Allow)</strong> khi trình duyệt hỏi!
      </div>
    </div>

    <!-- Hướng dẫn bật quyền trên trình duyệt -->
    <div class="space-y-2.5 text-xs text-slate-600">
      <div class="font-bold text-slate-800 flex items-center gap-1.5 text-xs">
        <i data-lucide="help-circle" class="w-4 h-4 text-indigo-600"></i>
        <span>Các bước bật quyền Micro trong 5 giây:</span>
      </div>

      <div class="grid grid-cols-1 gap-2">
        <div class="flex items-start gap-2.5 p-2.5 bg-slate-50 rounded-2xl border border-slate-100">
          <span class="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-[11px] shrink-0">1</span>
          <div class="space-y-0.5">
            <p class="font-bold text-slate-800">Nhìn lên thanh địa chỉ trên cùng của trình duyệt</p>
            <p class="text-slate-500 text-[11px]">Bấm vào biểu tượng <strong>Ổ khóa 🔒</strong> (hoặc biểu tượng <strong>Tùy chỉnh trang web</strong> / <strong>Micro gạch chéo 🚫🎙️</strong> ngay cạnh URL).</p>
          </div>
        </div>

        <div class="flex items-start gap-2.5 p-2.5 bg-slate-50 rounded-2xl border border-slate-100">
          <span class="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-[11px] shrink-0">2</span>
          <div class="space-y-0.5">
            <p class="font-bold text-slate-800">Chuyển Microphone sang "Cho phép" (Allow)</p>
            <p class="text-slate-500 text-[11px]">Gạt công tắc hoặc chọn menu thả xuống đổi từ <strong>Chặn (Block)</strong> sang <strong>Cho phép (Allow)</strong>.</p>
          </div>
        </div>

        <div class="flex items-start gap-2.5 p-2.5 bg-slate-50 rounded-2xl border border-slate-100">
          <span class="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-[11px] shrink-0">3</span>
          <div class="space-y-0.5">
            <p class="font-bold text-slate-800">Bấm thử lại hoặc nhấn F5 tải lại</p>
            <p class="text-slate-500 text-[11px]">Bấm nút <strong>"Kiểm tra & Cấp quyền Micro"</strong> bên dưới để hệ thống kích hoạt trực tiếp.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Trạng thái phản hồi kiểm tra -->
    <div id="micStatusFeedback" class="hidden p-3 rounded-2xl text-xs font-semibold"></div>

    <div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
      <button type="button" onclick="App.openLocalhostServer()" class="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-sm cursor-pointer">
        <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        <span>Mở qua Localhost (Khuyên dùng)</span>
      </button>

      <div class="flex items-center gap-2">
        <button type="button" onclick="App.closeMicPermissionModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs rounded-xl transition cursor-pointer">
          Đóng
        </button>
        <button type="button" id="btnRequestMicDirectly" onclick="App.requestMicPermissionDirectly()" class="px-4 py-2 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-md shadow-rose-200 cursor-pointer">
          <i data-lucide="mic" class="w-3.5 h-3.5"></i>
          <span>Kiểm tra & Cấp quyền</span>
        </button>
      </div>
    </div>
  </div>
</div>

<!-- SCRIPTS -->
`;
  }
})();
