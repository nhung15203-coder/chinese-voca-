# Quy tắc Phát triển Dự án (Project Development Rules)

Tài liệu này là quy chuẩn bắt buộc cho mọi tác vụ phát triển, sửa lỗi hoặc mở rộng tính năng trong dự án **Chinese Vocabulary Master**.

---

## 1. Cấu trúc Thư mục & Phân chia Module theo Chức năng

- **Thư mục gốc (Quy tắc nghiêm ngặt)**: **TUYỆT ĐỐI KHÔNG để bất kỳ file mã nguồn nào (`.py`, `.js`, `.html`, `.css`, ...) ở thư mục gốc của dự án** — kể cả `server.py` hay `index.html`. Thư mục gốc chỉ được phép chứa các thư mục chức năng (`backend/`, `frontend/`, `develop/`, `docs/`, `scripts/`, `templates/`), file khởi chạy 1-click (`KHOI_DONG.bat`) và tài liệu/cấu hình gốc (`AGENTS.md`, `README.md`, `.gitignore`).
- `backend/`: Toàn bộ Python Backend và điểm chạy server (`server.py`, `config.py`, `storage.py`, `auth_service.py`, `api_routes.py`, `http_handler.py`, `data/`). Chạy server bằng `python -m backend.server` hoặc `python backend/server.py`.
- `frontend/`: Toàn bộ giao diện và logic trình duyệt:
  - `frontend/index.html`: Khung bố cục chính và điểm gắn (`mount`) các template.
  - `frontend/css/`: Stylesheet giao diện.
  - `frontend/js/core/`: Engine lõi thuần logic (`pinyin-utils.js`, `srs-engine.js`, `audio-service.js`, `dictation-engine.js`).
  - `frontend/js/data/`: Dữ liệu mẫu (`hsk1.js`, `hsk2.js`, `hsk3.js`).
  - `frontend/js/store/`: Quản lý lưu trữ, đồng bộ API backend, xác thực và nhập/xuất (`data-store.js`, `import-export.js`, `auth-store.js`).
  - `frontend/js/templates/`: Khối HTML template tách khỏi `index.html`.
  - `frontend/js/ui/`: Điều phối giao diện chung, điều hướng, phân quyền (`ui-helpers.js`, `auth-ui.js`).
  - `frontend/js/features/`: Từng tính năng độc lập (`flashcard.js`, `quiz.js`, `dictation.js`, `teacher-vocab.js`, `teacher-admin.js`).
  - `frontend/js/vendor/`: Thư viện bên thứ ba (`xlsx.full.min.js`, `qrcode-helper.js`).
  - `frontend/js/app.js`: Điểm khởi tạo (`init`) và cầu nối API công khai (`App`).
- `develop/`: Toàn bộ mã kiểm thử, chia theo module con tương ứng từng hạng mục:
  - `develop/backend/`: Kiểm thử Python backend (`test_storage.py`, `test_api.py`).
  - `develop/frontend/`: Kiểm thử logic frontend (`test_pinyin.js`, `test_srs.js`, `test_dictation.js`, `test_store.js`, `test_suite.html`).
  - `develop/architecture/`: Kiểm thử cấu trúc dự án & giới hạn dòng (`test_structure.js`).
  - `develop/run_all_tests.py` & `develop/run_all_tests.js`: Bộ chạy kiểm thử tổng hợp.
- `docs/`: Tài liệu hướng dẫn.
- `scripts/`: Các script phụ trợ (`CHIA_SE_MANG_NOI_BO.bat`, `CHAY_KIEM_THU.bat`, `DAY_LEN_GITHUB.bat`, `server.ps1`).
- `templates/`: File Excel/CSV mẫu.

---

## 2. Giới hạn Số dòng & Quy chuẩn Tách Module (Bắt buộc)

- **Giới hạn cứng**: Nội dung của **bất kỳ file mã nguồn nào** (`.py`, `.js`, `.html`, `.css` — trừ thư viện bên thứ ba trong `frontend/js/vendor/`) **KHÔNG ĐƯỢC vượt quá 1000 dòng**.
- **Chủ động tách module sớm**: Khi một file có xu hướng chạm ngưỡng **~800 dòng**, phải tách thành các module con theo chức năng hoặc dữ liệu.
- **Cấm tuyệt đối hành vi chống chế**: Không được gộp nhiều câu lệnh, thuộc tính object hoặc thẻ HTML lên cùng một dòng để giảm giả tạo số dòng.

---

## 3. Kiểm thử Tự động Bắt buộc (Automated Testing)

- **Mọi tính năng hoặc bản sửa lỗi mới đều phải đi kèm test tự động** đặt đúng vào thư mục con tương ứng trong `develop/` (`develop/backend/`, `develop/frontend/`, hoặc `develop/architecture/`).
- Trước khi kết thúc công việc, bắt buộc chạy `python develop/run_all_tests.py` và đảm bảo **100% test case đều PASS**, để người dùng không phải tự chạy kiểm tra thủ công.
