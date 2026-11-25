# HƯỚNG DẪN SỬ DỤNG PHẦN MỀM
# CHINESE VOCABULARY MASTER (中华词汇通)
### PHẦN MỀM HỌC VÀ KIỂM TRA TỪ VỰNG TIẾNG TRUNG CHUẨN PINYIN CÓ DẤU THANH ĐIỆU

> **Dành cho Giáo viên và Học sinh** (Không yêu cầu bất kỳ kiến thức lập trình nào).  
> **100% Ngoại tuyến (Offline)**: Sử dụng trực tiếp trên máy tính mọi lúc, mọi nơi, không cần mạng Internet.

---

## MỤC LỤC
1. [Giới thiệu tổng quan](#1-giới-thiệu-tổng-quan)
2. [Cách khởi động phần mềm (1 thao tác)](#2-cách-khởi-động-phần-mềm-1-thao-tác)
3. [Hệ thống phân quyền 2 Vai trò: Admin vs Học sinh](#3-hệ-thống-phân-quyền-2-vai-trò-admin-vs-học-sinh-⭐)
4. [Dành cho Học sinh: Luyện tập & Kiểm tra](#4-dành-cho-học-sinh-luyện-tập--kiểm-tra)
   - [Chế độ 1: Học Flashcard (Lật thẻ 3D)](#chế-độ-1-học-flashcard-lật-thẻ-3d)
   - [Chế độ 2: Kiểm tra Pinyin (Trọng tâm cốt lõi)](#chế-độ-2-kiểm-tra-pinyin-trọng-tâm-cốt-lõi-⭐)
   - [Cách gõ Pinyin có dấu thanh điệu cực nhanh](#cách-gõ-pinyin-có-dấu-thanh-điệu-cực-nhanh)
   - [Chế độ 3: Kiểm tra Chữ Hán](#chế-độ-3-kiểm-tra-chữ-hán)
   - [Chế độ 4: Kiểm tra Tổng hợp](#chế-độ-4-kiểm-tra-tổng-hợp)
   - [Xem kết quả và luyện lại từ sai](#xem-kết-quả-và-luyện-lại-từ-sai)
   - [Sổ tay từ cần ôn tập (Spaced Repetition)](#sổ-tay-từ-cần-ôn-tập-spaced-repetition)
5. [Dành cho Giáo viên: Quản lý & Tải lên Từ vựng Siêu Tốc](#5-dành-cho-giáo-viên-quản-lý--tải-lên-từ-vựng-siêu-tốc)
   - [Tạo và quản lý các bộ từ vựng](#tạo-và-quản-lý-các-bộ-từ-vựng)
   - [4 Cách nạp từ vựng mới cực nhanh (Excel, Kéo thả, Clipboard, Drive)](#4-cách-nạp-từ-vựng-mới-cực-nhanh-cho-giáo-viên-⭐)
   - [Tải file Excel mẫu chuẩn (.xlsx)](#tải-file-excel-mẫu-chuẩn-xlsx)
   - [Cài đặt cấu hình bài kiểm tra](#cài-đặt-cấu-hình-bài-kiểm-tra)
   - [Quản lý học sinh và xem báo cáo từ yếu](#quản-lý-học-sinh-và-xem-báo-cáo-từ-yếu)
   - [Sao lưu và Khôi phục dữ liệu](#sao-lưu-và-khôi-phục-dữ-liệu)
6. [Kiểm thử tự động](#6-kiểm-thử-tự-động)
7. [Bảng quy tắc gõ Pinyin bằng số thanh](#7-bảng-quy-tắc-gõ-pinyin-bằng-số-thanh)

---

## 1. GIỚI THIỆU TỔNG QUAN

**Chinese Vocabulary Master (中华词汇通)** là phần mềm chuyên biệt được thiết kế để giải quyết dứt điểm thói quen học vẹt: học sinh không chỉ nhìn mặt chữ Hán rồi đoán nghĩa bập bõm, mà **bắt buộc phải ghi nhớ sâu và tự tay gõ chính xác Pinyin có dấu thanh điệu** (hoặc gõ chữ Hán) trên bàn phím.

### Ưu điểm nổi bật:
- **Phân quyền 2 hướng độc lập**: Giao diện Học sinh (chỉ luyện tập, ẩn sạch quản trị) & Giao diện Giáo viên (toàn quyền quản trị, tải Excel, cài đặt).
- **Tải lên Excel thông minh**: Tự động nhận diện Chữ Hán, Pinyin, Nghĩa; quét qua nhiều Sheet; bỏ qua dòng trống hoặc tiêu đề lớn; hỗ trợ Kéo & Thả và Dán nhanh 1-Click từ Clipboard.
- **Tự động chấm Pinyin thông minh**: Hỗ trợ nhận diện cả Pinyin có dấu (`lǎoshī`) lẫn kiểu gõ số thanh (`lao3shi1`).
- **Live Tone Converter**: Gõ số `1, 2, 3, 4` sau âm tiết sẽ tự động biến thành dấu thanh ngay trong ô gõ (`lao3` ➜ `lǎo`).
- **Phát âm chuẩn tiếng Trung Phổ thông (Mandarin)**: Nghe giọng đọc tự nhiên của hệ thống mà không cần tốn tiền mua API.
- **Thuật toán ôn tập Spaced Repetition**: Từ nào học sinh làm sai sẽ được đưa quay lại kiểm tra ngay trong phiên học và lưu vào danh sách "Từ cần ôn tập".
- **Không mất dữ liệu**: Tự động lưu mọi tiến độ, bộ từ và lịch sử làm bài vào máy tính.

---

## 2. CÁCH KHỞI ĐỘNG PHẦN MỀM (1 THAO TÁC)

Bạn không cần cài đặt môi trường phức tạp (không cần cài Python hay Node.js). Để mở phần mềm:

1. Mở thư mục `c:\phần mềm kiểm tra từ vựng`.
2. **Nhấp đúp chuột (Double click)** vào tệp:
   👉 **`KHOI_DONG.bat`**
3. Trình duyệt web (Google Chrome hoặc Microsoft Edge) sẽ tự động mở lên giao diện phần mềm.

*(Hoặc bạn có thể nhấp đúp chuột trực tiếp vào tệp `index.html` để mở ngay).*

---

## 3. HỆ THỐNG PHÂN QUYỀN 2 VAI TRÒ: ADMIN VS HỌC SINH ⭐

Phần mềm thiết kế màn hình Đăng nhập Phân quyền (Role Portal) rõ ràng thành 2 cổng:

### Cổng 1: 🎓 Dành cho Học sinh (Student)
- **Đăng nhập siêu đơn giản**: Học sinh chỉ cần chọn tên em trong danh sách lớp (hoặc nhập họ tên của mình nếu là học sinh mới), rồi bấm **"Vào học ngay"**.
- **Không yêu cầu mật khẩu** để các em nhỏ không bao giờ bị quên hoặc gặp rào cản khi vào học.
- **Giao diện học sinh được tối giản và tập trung 100%**:
  - **HOÀN TOÀN ẨN** nút "Quản lý Giáo viên", ẩn nút "Tạo bộ từ mới", ẩn "Cài đặt hệ thống".
  - Học sinh chỉ thấy: Luyện tập bài học cô giao, Flashcard, Kiểm tra Pinyin, Kiểm tra Chữ Hán, Kiểm tra Tổng hợp, Sổ tay từ cần ôn và Gửi kết quả cho Thầy/Cô.
  - Có nút **"Đổi tài khoản"** ở góc phải trên cùng để chuyển sang bạn khác.

### Cổng 2: 👨‍🏫 Dành cho Giáo viên & Admin (Teacher & Admin)
- Nhập **Mã PIN quản trị** (Mặc định: **`1234`**, Thầy/Cô có thể đổi mã PIN này bất cứ lúc nào trong Cài đặt).
- Bấm **"Đăng nhập Giáo viên"**.
- **Toàn quyền truy cập mọi tính năng**:
  - Quản lý bộ từ vựng (Tạo, Sửa tên, Xóa bộ từ, Chia sẻ bài học qua link & mã QR).
  - Tải lên file Excel (.xlsx), kéo thả file, dán nhanh từ Clipboard hoặc Google Sheets.
  - Quản lý học sinh: Theo dõi lịch sử làm bài, điểm số, thống kê từ nào học sinh hay sai nhất.
  - Cấu hình đề thi: Bật/tắt chấm nghiêm ngặt dấu thanh, thời gian làm bài, tỷ lệ câu hỏi.
  - **Nút "Xem thử Học sinh" (Preview Mode)**: Giáo viên có thể bấm nút này để trải nghiệm phần mềm như một học sinh bất kỳ lúc nào, và luôn có nút bấm quay lại quyền Admin ngay lập tức.

---

## 4. DÀNH CHO HỌC SINH: LUYỆN TẬP & KIỂM TRA

### Bước 1: Chọn tài khoản học sinh
- Ở góc trên bên phải màn hình, nhấp vào tên học sinh để chọn đúng tên mình (ví dụ: *Nguyễn Văn An*, *Trần Thị Mai*).
- Nếu là học sinh mới, bấm **"Thêm học sinh mới"** để tạo hồ sơ riêng lưu điểm số của mình.

### Bước 2: Chọn bộ từ vựng
- Trong khung màu xanh ở Trang chủ, chọn bài học bạn muốn luyện (ví dụ: *HSK 1 - Từ vựng Căn bản Sơ cấp (119 từ)*).

---

### Chế độ 1: Học Flashcard (Lật thẻ 3D)
- Màn hình hiển thị **Chữ Hán to rõ** ở chính giữa.
- Bấm nút **Loa** để nghe phát âm chuẩn Phổ thông (có thể bấm nút `0.75x` để nghe tốc độ chậm).
- Nhớ lại âm đọc Pinyin và nghĩa của từ, sau đó bấm nút **"Lật thẻ xem Pinyin & Nghĩa"** (hoặc bấm **phím Cách - Spacebar** trên bàn phím).
- Tự đánh giá mức độ ghi nhớ:
  - Bấm **"Chưa nhớ (Cần ôn)"**: Phần mềm sẽ đánh dấu từ này cần học lại.
  - Bấm **"Đã nhớ rất rõ"**: Phần mềm tăng cấp độ thành thạo cho từ.

---

### Chế độ 2: Kiểm tra Pinyin (Trọng tâm cốt lõi ⭐)
Đây là chế độ quan trọng nhất của phần mềm.
1. Phần mềm hiển thị **Nghĩa tiếng Việt** của từ (ví dụ: *Giáo viên*).
2. Học sinh phải nhớ từ tiếng Trung tương ứng và **tự gõ Pinyin vào ô nhập liệu**.
3. Bấm **Enter** hoặc nhấp nút **"Kiểm tra"**.
4. **Hệ thống tự động chấm điểm tức thì**:
   - **Nếu đúng 100%**: Phát âm thanh "Ting-Ting!" chúc mừng, hiển thị thông báo "Chính xác! Rất tốt! 🎉", phát âm từ vựng và hiện chữ Hán `老师` kèm Pinyin `lǎoshī`.
   - **Nếu sai**: Phát âm thanh nhắc nhở, hiển thị ngay đáp án chuẩn và phân tích cụ thể lỗi sai:
     - Sai dấu thanh điệu (ví dụ: gõ `lao2shi1` thay vì `lao3shi1`).
     - Thiếu dấu thanh (ví dụ: gõ `laoshi` khi đang ở chế độ nghiêm ngặt).
     - Sai chính tả âm đọc.
   - **Đặc biệt (Thuật toán ôn tập thông minh)**: Từ bạn vừa trả lời sai sẽ **tự động được xếp quay lại sau 2 - 3 câu tiếp theo** để bạn được kiểm tra lại ngay, giúp khắc sâu ghi nhớ!

---

### CÁCH GÕ PINYIN CÓ DẤU THANH ĐIỆU CỰC NHANH

Học sinh có thể chọn 1 trong 3 cách gõ cực kỳ thuận tiện sau:

#### Cách 1: Gõ số thanh điệu ngay sau âm tiết (Khuyên dùng - Rất nhanh!)
- Thanh 1 (ngang) = số **1**
- Thanh 2 (sắc) = số **2**
- Thanh 3 (hỏi) = số **3**
- Thanh 4 (huyền) = số **4**
- Thanh nhẹ (không dấu) = không gõ số hoặc gõ số **5**
- Âm `ü` = gõ chữ **`v`** hoặc **`u:`**

**Ví dụ:**
- Gõ `lao3shi1` ➜ Phần mềm hiểu là **lǎoshī** (Giáo viên)
- Gõ `xue2xi2` ➜ Phần mềm hiểu là **xuéxí** (Học tập)
- Gõ `xue2sheng` ➜ Phần mềm hiểu là **xuésheng** (Học sinh)
- Gõ `nv3'er2` hoặc `nu:3'er2` ➜ Phần mềm hiểu là **nǚ'ér** (Con gái)

#### Cách 2: Tính năng Live Tone Converter (Tự động đổi số thành dấu khi gõ)
Khi tính năng này được bật trong Cài đặt, ngay khi bạn vừa gõ `lao3`, chữ trên màn hình sẽ **tự động biến thành `lǎo` ngay lập tức!**

#### Cách 3: Bàn phím ảo Pinyin trực quan
Ngay dưới ô nhập liệu có sẵn hàng phím ký tự có dấu:  
`ā á ǎ à  ē é ě è  ī í ǐ ì  ō ó ǒ ò  ū ú ǔ ù  ǖ ǘ ǚ ǜ  ü`  
Học sinh chỉ cần nhấp chuột vào ký tự mong muốn để chèn ngay vào ô gõ.

---

### Chế độ 3: Kiểm tra Chữ Hán
- Phần mềm hiển thị nghĩa tiếng Việt.
- Học sinh gõ chữ Hán (汉字) tương ứng bằng bộ gõ tiếng Trung (Pinyin IME) trên máy tính (ví dụ: gõ `laoshi` chọn chữ `老师`).

### Chế độ 4: Kiểm tra Tổng hợp
- Tự động đan xen 4 dạng bài tập:
  1. Nghĩa tiếng Việt ➜ Nhập Pinyin
  2. Chữ Hán ➜ Nhập nghĩa tiếng Việt
  3. Nghĩa tiếng Việt ➜ Nhập Chữ Hán
  4. Chữ Hán ➜ Nhập Pinyin

---

### Chế độ 5: Luyện Nghe Chép & Luyện Nói (听写 & 跟读 ⭐ MỚI)
Chế độ rèn luyện kỹ năng nghe hiểu, chép chính tả và phát âm toàn diện từ vựng và câu văn tiếng Trung:
1. **Chọn bài nghe**: Lọc nhanh theo **Trình độ HSK (HSK 1 - 4)** và **Chủ đề** (Chào hỏi, Ẩm thực, Học tập, Du lịch, Gia đình, Công việc).
2. **Chọn chế độ luyện tập linh hoạt**:
   - **Chép Chữ Hán (汉字)**: Rèn luyện kỹ năng nhận diện âm thanh và gõ chữ Hán.
   - **Chép Pinyin (拼音)**: Rèn luyện kỹ năng bắt chuẩn thanh điệu và ngữ âm (có bàn phím ảo Pinyin hỗ trợ gõ nhanh).
   - **Luyện Nói Lại (跟读 - Shadowing)**: Đọc to câu được cho, hệ thống tự động nhận diện giọng nói và chấm điểm phát âm!
3. **Chức năng Luyện Nói Lại (Phát âm theo mẫu 🎙️)**:
   - Màn hình hiển thị câu mẫu chữ Hán to rõ kèm Pinyin có dấu và bản dịch nghĩa.
   - Nhấp vào **nút Micro màu đỏ** và đọc to câu tiếng Trung.
   - Hệ thống tự động thu âm và nhận diện giọng nói qua trí tuệ nhân tạo (Web Speech Recognition chuẩn `zh-CN`).
   - Tự động **chấm điểm phát âm từ 0% đến 100%**:
     - 🟩 **Từ màu xanh lá**: Bạn phát âm chuẩn xác.
     - 🟥 **Từ màu đỏ gạch ngang**: Bạn phát âm chưa rõ hoặc bị nhận diện nhầm.
   - **Tính năng đối chiếu giọng nói độc quyền**:
     - Bấm nút **"🎧 Nghe câu mẫu"**: Nghe lại giọng đọc của người bản xứ.
     - Bấm nút **"🎙️ Nghe lại giọng tôi"**: Nghe lại chính giọng mình vừa thu âm để so sánh đối chiếu ngữ điệu!
4. **Tùy chọn 4 tốc độ nghe linh hoạt**:
   - **`0.5x`**: Cực chậm, nghe tách bạch từng âm tiết.
   - **`0.75x`**: Chậm rãi, bắt chuẩn thanh điệu.
   - **`1.0x`**: Tốc độ người bản xứ tự nhiên.
   - **`1.25x`**: Tốc độ nhanh thử thách phản xạ.
5. **Phím tắt nhanh**:
   - Bấm **`Ctrl + Space`**: Phát lại âm thanh câu mẫu ngay lập tức.
   - Bấm **`Enter`**: Kiểm tra kết quả hoặc chuyển câu tiếp theo.
6. **Chấm điểm & Phân tích lỗi sai chi tiết (LCS Diff Highlighter)**:
   - Hệ thống tự động tính tỷ lệ chính xác (0 - 100%).
   - Bôi màu **Xanh lá**: Từ/ký tự bạn đã nghe/nói chuẩn xác.
   - Bôi màu **Đỏ gạch ngang**: Ký tự/từ bạn gõ/nói sai hoặc thừa.
   - Bôi màu **Tím gạch chân**: Ký tự/từ bị thiếu cần bổ sung.
   - Hiển thị Chữ Hán chuẩn, Pinyin có dấu và bản dịch nghĩa tiếng Việt kèm nút nghe lại.

---

### Xem kết quả và luyện lại từ sai
Sau khi hoàn thành bài kiểm tra, màn hình tổng kết hiển thị:
- Tỷ lệ chính xác (%).
- Số câu đúng / số câu sai.
- Thời gian làm bài.
- **Danh sách từ đã nhớ** (màu xanh lá) và **Danh sách từ chưa nhớ** (màu đỏ) kèm đối chiếu câu trả lời của học sinh vs đáp án chuẩn.
- Bấm nút: **"Luyện tập lại các câu sai ngay"** để chỉ làm lại những từ mình vừa làm sai!

### Sổ tay từ cần ôn tập (Spaced Repetition)
- Bấm vào tab **"Sổ tay từ cần ôn"** trên thanh điều hướng để xem các từ mình thường xuyên làm sai.
- Bấm nút **"Luyện tập ngay danh sách này"** để ôn tập tập trung các từ khó.

---

## 5. DÀNH CHO GIÁO VIÊN: QUẢN LÝ & TẢI LÊN TỪ VỰNG SIÊU TỐC

Sau khi đăng nhập Giáo viên (Mã PIN: **`1234`**), Thầy/Cô nhấp vào nút **"Quản lý Giáo viên"** trên thanh điều hướng để mở bảng điều khiển.

### Tạo và quản lý các bộ từ vựng
- **Tạo bộ mới**: Bấm nút "Tạo bộ mới", nhập tên bài học (ví dụ: *Bài 4: Mua sắm ở siêu thị*).
- **Thêm từng từ**: Bấm "Thêm từ đơn lẻ", nhập Chữ Hán, Pinyin (có thể gõ `lao3shi1`), Nghĩa và Câu ví dụ.
- **Chỉnh sửa / Xóa từ**: Nhấp nút icon cây bút hoặc thùng rác ở từng dòng từ vựng.
- **Xuất bộ từ ra file**: Bấm "Xuất ra Excel (.xlsx)" để tải về file Excel xịn chỉnh sửa tiếp.

---

### 4 CÁCH NẠP TỪ VỰNG MỚI CỰC NHANH CHO GIÁO VIÊN ⭐

Hệ thống cung cấp 4 phương thức nạp từ vựng cực kỳ linh hoạt, giải quyết triệt để mọi lỗi tải file trước đây:

#### ⚡ Cách 1 (Khuyên dùng - 1 giây): DÁN NHANH TỪ BỘ NHỚ TẠM (CLIPBOARD)
Khi Thầy/Cô đang mở sẵn Google Sheets hoặc Microsoft Excel:
1. Bôi đen các ô từ vựng trên Google Sheets hoặc Excel, bấm **`Ctrl + C`** (Sao chép).
2. Vào phần mềm, mở cửa sổ tải lên và bấm nút màu tím nổi bật:  
   👉 **`📋 Dán nhanh từ Clipboard (1-Click)`**
3. Toàn bộ từ vựng lập tức xuất hiện ngay trong bảng xem trước chỉ sau 0.1 giây! Không cần lưu file, không lo lỗi font, không lo lỗi mạng!

#### 📂 Cách 2: KÉO & THẢ TRỰC TIẾP FILE EXCEL VÀO TRÌNH DUYỆT (DRAG & DROP)
1. Bấm nút **"Tải file Excel / CSV"**.
2. Kéo file Excel (`.xlsx`, `.xls`) từ màn hình Desktop hoặc File Explorer và **thả thẳng vào khung màu xanh**.
3. Phần mềm tự động nạp và phân tích file ngay lập tức!

#### 📄 Cách 3: CHỌN FILE EXCEL TỪ MÁY TÍNH (.xlsx, .xls)
1. Bấm vào khung chọn file hoặc nút **"Chọn file từ máy tính"**.
2. Chọn file Excel của Thầy/Cô.
3. **Cơ chế nhận diện siêu thông minh**:
   - **Tự động quét nhiều Sheet**: Nếu file Excel có nhiều trang tính, phần mềm tự động tìm Sheet có nhiều chữ Hán nhất và cung cấp danh sách Sheet để Thầy/Cô chọn.
   - **Bỏ qua dòng trống và tiêu đề lớn**: Kể cả khi file Excel có dòng tiêu đề to ở hàng 1-2, hệ thống tự động tìm đúng hàng tiêu đề cột thực sự.
   - **Tự động nhận diện cột**: Khớp nối tự động Chữ Hán, Pinyin, Nghĩa tiếng Việt, Ví dụ minh họa.
   - **Tùy chỉnh cột bằng tay (Column Mapper)**: Bảng chọn cột luôn sẵn sàng để Thầy/Cô đổi cột nếu muốn.
   - **Tự động chuyển số thành dấu thanh**: Nhập `lao3shi1` trong Excel tự động biến thành `lǎoshī`.
   - **Tùy chọn nơi lưu**: Thầy/Cô có thể chọn *Thêm vào bộ hiện tại* hoặc *Tạo thành bộ từ vựng mới* ngay khi tải file lên!

#### 🌐 Cách 4: TẢI TRỰC TIẾP TỪ GOOGLE DRIVE / GOOGLE SHEETS
1. Mở file Google Sheets, bấm nút **"Chia sẻ" (Share)** ➜ Chọn **"Bất kỳ ai có đường liên kết"** có quyền **"Người xem"** ➜ Sao chép link.
2. Trong phần mềm, chọn tab **"Từ Google Drive / Sheets"**, dán link vào và bấm **"Tải dữ liệu"**.
3. *(Lưu ý: Nếu Thầy/Cô mở phần mềm dạng file máy tính `file:///`, trình duyệt sẽ chặn kết nối tự động đến Google, Thầy/Cô chỉ cần dùng Cách 1 - Dán từ Clipboard là nhanh nhất).*

---

### Tải file Excel mẫu chuẩn (.xlsx)
- Bấm nút **"Tải file mẫu Excel (.xlsx)"** để tải về file `mau_tu_vung_tieng_trung.xlsx` chuẩn đẹp.
- Cấu trúc các cột chuẩn:
  | Chữ Hán | Pinyin | Nghĩa tiếng Việt | Ví dụ minh họa |
  | :--- | :--- | :--- | :--- |
  | 学习 | xuéxí | Học tập | 我喜欢学习汉语。(Tôi thích học tiếng Trung.) |
  | 老师 | lǎoshī | Giáo viên | 李老师很热心。(Thầy Lý rất nhiệt tình.) |

---

### Cài đặt cấu hình bài kiểm tra
Chuyển sang tab **"Cài đặt Bài kiểm tra"** để thiết lập:
- **Số lượng từ**: Chọn 5, 10, 15, 20 câu hoặc kiểm tra toàn bộ từ.
- **Chấm nghiêm ngặt dấu thanh Pinyin**: Bật/tắt yêu cầu bắt buộc chuẩn dấu thanh.
- **Tự động chuyển số thành dấu thanh khi gõ**: Bật/tắt tính năng tiện ích cho học sinh.
- **Tự động phát âm**: Bật/tắt phát âm giọng chuẩn khi lật thẻ và khi trả lời.
- **Trộn ngẫu nhiên câu hỏi**: Xáo trộn thứ tự từ vựng mỗi lần kiểm tra.
- **Số lần được thử lại nếu sai**: Cho phép học sinh gõ lại 1 hoặc 2 lần trước khi chuyển câu.

---

### Quản lý Mật khẩu & Bảo mật Quản trị viên (Admin Security)
Tại phần **Mật khẩu & Quyền Quản trị viên** trong Cài đặt:
- **Đổi mật khẩu Admin**:
  - Nhấp nút **"Đổi mật khẩu Admin"** (hoặc nút **"Đổi mã PIN"** ngay trên thanh Menu Header).
  - Nhập **Mật khẩu hiện tại** (mặc định ban đầu: `1234`).
  - Nhập **Mật khẩu mới** (tối thiểu 4 ký tự, có thanh đánh giá độ mạnh từ Yếu đến Rất mạnh).
  - Nhập **Xác nhận mật khẩu mới** (hệ thống kiểm tra trùng khớp theo thời gian thực).
  - Có nút mắt **Ẩn / Hiện** mật khẩu để tránh gõ nhầm.
- **Khôi phục về mặc định**:
  - Nếu muốn trả về mã gốc ban đầu, bấm nút **"Đặt lại 1234"**.
  - Nếu quên mật khẩu ở màn hình đăng nhập mở đầu, bấm nút **"Quên mã PIN?"** để khôi phục về `1234` một chạm an toàn.
- **Khóa phiên quản trị**: Bật tùy chọn *"Khóa phiên quản trị khi học sinh sử dụng máy"* để luôn yêu cầu nhập lại mật khẩu khi chuyển từ giao diện Học sinh sang Giáo viên.

---

### Quản lý học sinh và xem báo cáo từ yếu
Chuyển sang tab **"Học sinh & Báo cáo"**:
- Xem danh sách toàn bộ học sinh trong lớp.
- Thêm học sinh mới hoặc xóa tài khoản.
- Nhấp vào từng em để xem:
  - Lịch sử tất cả các bài kiểm tra em đó đã làm (ngày giờ, điểm số, thời gian).
  - **Danh sách những từ vựng học sinh này hay làm sai nhất** để giáo viên nắm bắt và phụ đạo thêm!

---

### Sao lưu và Khôi phục dữ liệu
Chuyển sang tab **"Sao lưu & Phục hồi"**:
- **Sao lưu toàn bộ dữ liệu**: Bấm "Tải file sao lưu ngay" để tải file `.json` về máy tính. Giúp bảo toàn 100% dữ liệu bộ từ và điểm số của học sinh.
- **Khôi phục**: Khi chuyển sang máy tính khác, chỉ cần bấm "Chọn file để khôi phục" và chọn file `.json` đã lưu.
- **Khôi phục mặc định**: Bấm "Khôi phục mặc định" nếu muốn đưa bộ từ vựng về lại hơn 320+ từ vựng chuẩn HSK 1 - HSK 3 mẫu ban đầu.

---

## 5. KIỂM THỬ TỰ ĐỘNG

Phần mềm đã được tích hợp sẵn bộ kiểm thử tự động đạt chuẩn 100%:
- Để chạy kiểm thử, nhấp đúp vào tệp:
  👉 **`CHAY_KIEM_THU.bat`** (hoặc mở `test_suite.html`).
- Hệ thống sẽ tự động chạy 18 kịch bản kiểm thử:
  1. Kiểm tra Pinyin chuẩn có dấu.
  2. Kiểm tra Pinyin bằng số thanh.
  3. Kiểm tra khoảng trắng thừa.
  4. Kiểm tra phát hiện sai dấu thanh.
  5. Kiểm tra phát hiện thiếu dấu thanh.
  6. Kiểm tra phát hiện sai âm tiết / chính tả.
  7. Kiểm tra từ có thanh nhẹ (`xuésheng`).
  8. Kiểm tra từ có âm `ü / v` (`nǚ`, `lǚyóu`).
  9. Kiểm tra chuyển đổi số thanh sang dấu thanh.
  10. Kiểm tra thuật toán Spaced Repetition (tăng cấp độ khi đúng).
  11. Kiểm tra giảm cấp độ khi sai và đưa vào danh sách cần ôn tập.
  12. Kiểm tra thuật toán Re-queue từ sai vào bài kiểm tra tiếp theo.
  13. Kiểm tra nạp bộ từ mẫu (hơn 320+ từ vựng chuẩn HSK 1 - HSK 3 chuẩn HSK 1 - HSK 2).
  14. Kiểm tra 3 trường bắt buộc của mỗi từ.
  15. Kiểm tra phân tích file CSV / Excel.
  16. Kiểm tra thêm, sửa, xóa học sinh.
  17. Kiểm tra lưu trữ LocalStorage bền vững.

---

## 6. BẢNG QUY TẮC GÕ PINYIN BẰNG SỐ THANH

| Thanh điệu | Tên gọi | Ký hiệu dấu | Cách gõ số | Ví dụ Pinyin chuẩn |
| :---: | :--- | :---: | :---: | :--- |
| **Thanh 1** | Thanh ngang (Cao phẳng) | `ā, ō, ē, ī, ū, ǖ` | Thêm số **1** | `shi1` ➜ **shī**, `ma1` ➜ **mā** |
| **Thanh 2** | Thanh sắc (Lên giọng) | `á, ó, é, í, ú, ǘ` | Thêm số **2** | `xue2` ➜ **xué**, `nan2` ➜ **nán** |
| **Thanh 3** | Thanh hỏi (Xuống rồi lên) | `ǎ, ǒ, ě, ǐ, ǔ, ǚ` | Thêm số **3** | `lao3` ➜ **lǎo**, `ni3` ➜ **nǐ** |
| **Thanh 4** | Thanh huyền (Dứt khoát) | `à, ò, è, ì, ù, ǜ` | Thêm số **4** | `xie4` ➜ **xiè**, `jian4` ➜ **jiàn** |
| **Thanh nhẹ**| Không dấu (Ngắn, nhẹ) | `a, o, e, i, u, ü` | Không gõ số (hoặc số **5**) | `xuésheng` (xue2sheng) |

---
*Chúc thầy cô và các em học sinh có những giờ học tiếng Trung thật hứng khởi và đạt kết quả cao nhất!*
