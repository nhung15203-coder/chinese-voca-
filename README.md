# 🇨🇳 Chinese Vocabulary Master (中华词汇通)
> **Phần mềm Học & Kiểm Tra Từ Vựng Tiếng Trung Chuẩn Pinyin (HSK 1 - HSK 3)**

![Version](https://img.shields.io/badge/version-3.0.0-indigo)
![License](https://img.shields.io/badge/license-MIT-green)
![Platform](https://img.shields.io/badge/platform-Web%20%7C%20Windows%20%7C%20Mobile-blue)
![Offline](https://img.shields.io/badge/100%25-Offline%20Ready-emerald)

---

## 📖 Giới thiệu

**Chinese Vocabulary Master** là giải pháp phần mềm giáo dục (EdTech) chuyên sâu, hiện đại được thiết kế riêng cho việc học và khảo thí từ vựng tiếng Trung.

Khác với các ứng dụng trắc nghiệm thông thường (chỉ nhìn mặt chữ đoán nghĩa), phần mềm đặt **trọng tâm cốt lõi vào việc học sinh bắt buộc phải tự tay gõ Pinyin có dấu thanh điệu bằng bàn phím** (hoặc gõ số thanh điệu `1-4`) để vượt qua bài kiểm tra.

Phần mềm hoạt động **100% ngoại tuyến (Offline)**, lưu trữ dữ liệu an toàn ngay trên trình duyệt và máy tính giáo viên/học sinh, không đòi hỏi cài đặt máy chủ phức tạp.

---

## ✨ Tính năng nổi bật

### 1. 🎓 Khu vực Học sinh (Student Portal)
- **Học Flashcard 3D**: Lật thẻ trực quan, chữ Hán kích thước lớn, phát âm chuẩn Mandarin, nút "Đã nhớ" / "Chưa nhớ".
- **Kiểm tra Pinyin (Chức năng cốt lõi)**: 
  - Hiển thị nghĩa tiếng Việt $\to$ Học sinh tự gõ Pinyin.
  - Chấm điểm nghiêm ngặt thanh điệu (hỗ trợ nhập có dấu như `lǎoshī` hoặc phím số `lao3shi1`).
  - Hỗ trợ thanh nhẹ (neutral tone) và chuẩn hóa khoảng trắng.
- **Kiểm tra Chữ Hán & Kiểm tra Tổng hợp**: Đa dạng 4 hình thức thi.
- **Thuật toán Spaced Repetition (Lặp lại ngắt quãng)**:
  - Tự động phân loại 4 trạng thái: *Chưa học*, *Đang học*, *Đã nhớ*, *Cần ôn tập*.
  - Từ trả lời sai sẽ tự động xuất hiện với tần suất dày hơn.
  - Sổ tay riêng "Từ vựng cần ôn tập" giúp củng cố lỗ hổng kiến thức.
- **Phát âm Phổ thông chuẩn (Mandarin Speech Synthesis)**: Tích hợp giọng đọc bản xứ, có thể nghe đi nghe lại nhiều lần.

### 2. 👨‍🏫 Khu vực Quản trị & Giáo viên (Admin & Teacher Portal)
- **Bảo mật phân quyền**: Truy cập quản trị bằng mã PIN bảo vệ (mặc định: `1234`, có thể thay đổi linh hoạt).
- **Nhập dữ liệu đa dạng**:
  - Tải file Excel (`.xlsx`), file `.csv` đa cấu trúc (tự động map cột thông minh).
  - Tải nhanh dữ liệu từ **Google Sheets / Google Drive** bằng liên kết công khai.
  - Tải trọn bộ từ vựng mẫu HSK 1 - 3 (323 từ có sẵn câu ví dụ).
- **Quản trị từ vựng**: Thêm, sửa, xóa, xem trước bảng từ, lọc theo bộ đề.
- **Cấu hình bài thi linh hoạt**: Số lượng câu hỏi, thời gian giới hạn, chế độ chấm nghiêm ngặt thanh điệu, trộn đề ngẫu nhiên.
- **Theo dõi tiến độ học sinh**: Quản lý hồ sơ học sinh, xem lịch sử làm bài, phân tích biểu đồ tỷ lệ chính xác và danh sách từ học sinh còn yếu.
- **Sao lưu & Khôi phục (Backup & Restore)**: Xuất và nhập toàn bộ cơ sở dữ liệu dạng JSON một chạm.

---

## 📦 Dữ liệu tích hợp sẵn

Phần mềm tích hợp sẵn **323 từ vựng chuẩn HSK 1 - HSK 3**:
- **HSK 1 (150 từ)**: Chữ Hán, Pinyin chuẩn, Nghĩa tiếng Việt, Câu ví dụ minh họa và dịch nghĩa.
- **HSK 2 (100 từ)**: Mở rộng giao tiếp căn bản.
- **HSK 3 (73 từ tiêu biểu)**: Từ vựng trung cấp và mẫu câu thực tế.

File mẫu chuẩn đính kèm trong thư mục:
- `mau_tu_vung_tieng_trung.xlsx` (Gồm 4 sheets: HSK 1, HSK 2, HSK 3, Tổng hợp).
- `mau_tu_vung_tieng_trung.csv`

---

## 🚀 Hướng dẫn khởi chạy

### Cách 1: Sử dụng ngay trên Windows (Khuyên dùng)
1. Tải toàn bộ mã nguồn về máy tính.
2. Nhấp đúp vào file **`KHOI_DONG.bat`**.
3. Phần mềm sẽ tự động mở trên trình duyệt mặc định của bạn.

### Cách 2: Mở trực tiếp file HTML
- Mở trực tiếp file **`index.html`** bằng trình duyệt bất kỳ (Google Chrome, Microsoft Edge, Cốc Cốc, Safari, Firefox).

### Cách 3: Chia sẻ trong mạng LAN / Wi-Fi lớp học
1. Nhấp đúp vào file **`CHIA_SE_MANG_NOI_BO.bat`**.
2. Giáo viên chia sẻ địa chỉ IP nội bộ (ví dụ: `http://192.168.1.10:8080`) cho các học sinh trong lớp truy cập bằng điện thoại hoặc máy tính bảng.

---

## 🧪 Kiểm thử tự động (Test Suite)
Dự án đi kèm bộ 30 bài kiểm thử tự động toàn diện:
- Mở file **`test_suite.html`** hoặc chạy **`CHAY_KIEM_THU.bat`** để kiểm tra tính đúng đắn của thuật toán chấm Pinyin, chuẩn hóa thanh điệu, thuật toán Spaced Repetition và xử lý Excel.

---

## 🛠️ Cấu trúc thư mục

```text
├── index.html                  # Giao diện chính phần mềm (Single Page Application)
├── test_suite.html             # Bộ kiểm thử tự động 30 bài test
├── KHOI_DONG.bat               # File chạy nhanh 1-click cho người dùng
├── CHIA_SE_MANG_NOI_BO.bat     # File mở server chia sẻ mạng LAN cho học sinh
├── CHAY_KIEM_THU.bat           # File chạy bộ kiểm thử
├── mau_tu_vung_tieng_trung.xlsx# File Excel mẫu HSK 1-3 chuẩn
├── mau_tu_vung_tieng_trung.csv # File CSV mẫu HSK 1-3
├── HUONG_DAN_SU_DUNG.html      # Tài liệu hướng dẫn sử dụng chi tiết (bản web)
├── HUONG_DAN_SU_DUNG.md        # Tài liệu hướng dẫn sử dụng chi tiết (bản markdown)
├── css/
│   └── app.css                 # Tùy biến kiểu dáng, hiệu ứng chuyển động, font chữ Hán
└── js/
    ├── app.js                  # Điều phối giao diện người dùng (UI Controller)
    ├── data-store.js           # Quản lý cơ sở dữ liệu LocalStorage & thuật toán ôn tập
    ├── pinyin-engine.js        # Bộ xử lý và chuẩn hóa thanh điệu Pinyin
    ├── audio-service.js        # Dịch vụ phát âm tiếng Trung Mandarin TTS
    ├── excel-importer.js       # Bộ phân tích và trích xuất file Excel / CSV
    └── exam-engine.js          # Hệ thống chấm thi và tạo đề trắc nghiệm
```

---

## 📄 Bản quyền & Tác giả
- Phát triển phục vụ mục đích giáo dục tiếng Trung phi thương mại.
- Giấy phép: MIT License.
