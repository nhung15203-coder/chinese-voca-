@echo off
chcp 65001 > nul
title CHINESE VOCABULARY MASTER - KHOI DONG SERVER
color 0B

cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel% equ 0 goto :RUN_PYTHON

echo [!] Khong tim thay Python. Dang dung may chu du phong PowerShell...
powershell -ExecutionPolicy Bypass -File "%~dp0scripts\server.ps1"
goto :END

:RUN_PYTHON
python -m backend.server

:END
pause
