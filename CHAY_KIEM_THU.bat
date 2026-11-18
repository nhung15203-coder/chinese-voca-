@echo off
chcp 65001 > nul
title BỘ KIỂM THỬ TỰ ĐỘNG - CHINESE VOCABULARY MASTER
color 0A

echo ======================================================================
echo    BỘ KIỂM THỬ TỰ ĐỘNG - CHINESE VOCABULARY MASTER
echo ======================================================================
echo.
echo Đang mở trang kiểm thử tự động trên trình duyệt...
echo.

start "" "%~dp0test_suite.html"

echo [OK] Đã mở bộ kiểm thử thành công!
echo Bạn có thể xem kết quả kiểm tra từng trường hợp trên trình duyệt.
echo.
pause
