@echo off
chcp 65001 > nul
title CHIA SẺ BÀI HỌC TRONG MẠNG WI-FI NỘI BỘ LỚP HỌC
color 0E

echo ======================================================================
echo    CHIA SẺ BÀI HỌC TIẾNG TRUNG CHO HỌC SINH TRONG MẠNG WI-FI LỚP HỌC
echo ======================================================================
echo.
echo Đang tìm địa chỉ IP và bật máy chủ nội bộ...
echo.

powershell -ExecutionPolicy Bypass -File "%~dp0server.ps1"

pause
