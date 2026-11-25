@echo off
chcp 65001 > nul
title CHINESE VOCABULARY MASTER - KHỞI ĐỘNG PHẦN MỀM
color 0B

echo ======================================================================
echo    CHINESE VOCABULARY MASTER - PHẦN MỀM HỌC & KIỂM TRA TỪ VỰNG TIẾNG TRUNG
echo    Phiên bản: 3.5 (Hỗ trợ Toàn diện Micro Ghi âm & Luyện Nói Localhost)
echo ======================================================================
echo.

cd /d "%~dp0"

echo [*] Đang khởi động máy chủ cục bộ an toàn để cấp quyền Micro 100%%...
echo.

:: Mở trình duyệt web tới http://localhost:8080
start "" "http://localhost:8080"

:: Khởi chạy máy chủ cục bộ bằng Python hoặc PowerShell
where python >nul 2>nul
if %errorlevel% equ 0 (
    echo [+] Đang phục vụ web qua Python (Cổng 8080)...
    echo [+] Địa chỉ truy cập: http://localhost:8080
    echo.
    echo ======================================================================
    echo  LƯU Ý ĐỂ SỬ DỤNG MICRO LUYỆN NÓI:
    echo  - Trình duyệt sẽ hỏi: "localhost:8080 muốn sử dụng micro của bạn"
    echo  - Bạn chỉ cần bấm: "Cho phép" (Allow) là Micro hoạt động ngay!
    echo ======================================================================
    echo.
    echo >> Bạn có thể thu nhỏ cửa sổ này trong khi học tập <<
    python -m http.server 8080
) else (
    echo [+] Đang phục vụ web qua PowerShell (Cổng 8080)...
    powershell -ExecutionPolicy Bypass -File "%~dp0server.ps1"
)

pause
