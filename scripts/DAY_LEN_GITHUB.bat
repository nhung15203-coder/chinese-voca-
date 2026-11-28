@echo off
chcp 65001 >nul
title ĐẨY PHIÊN BẢN LÊN GITHUB - CHINESE VOCAB MASTER
color 0b

echo =====================================================================
echo    🇨🇳 CHINESE VOCABULARY MASTER - ĐỒNG BỘ MÃ NGUỒN LÊN GITHUB
echo =====================================================================
echo.

:: Thiết lập công cụ Git & GitHub CLI
set "GIT_EXE=%LOCALAPPDATA%\Programs\MinGit\cmd\git.exe"
if not exist "%GIT_EXE%" set "GIT_EXE=git"

set "GH_EXE=%LOCALAPPDATA%\Microsoft\WinGet\Packages\GitHub.cli_Microsoft.Winget.Source_8wekyb3d8bbwe\bin\gh.exe"
if not exist "%GH_EXE%" set "GH_EXE=gh"

cd /d "%~dp0.."

echo [1/3] Kiểm tra tài khoản GitHub...
"%GH_EXE%" auth status >nul 2>nul
if %errorlevel% neq 0 (
    echo.
    echo ---------------------------------------------------------------------
    echo  Ban chua dang nhap GitHub tren may tinh.
    echo  Chung toi se mo trinh duyet de ban xac thuc chi voi 1 cu click!
    echo ---------------------------------------------------------------------
    echo.
    echo -- Nhan phim bat ky de mo trinh duyet dang nhap GitHub...
    pause >nul
    "%GH_EXE%" auth login --web -h github.com -p https
    "%GH_EXE%" auth setup-git
) else (
    echo [+] Da dang nhap vao GitHub thanh cong!
    "%GH_EXE%" auth setup-git >nul 2>nul
)

echo.
echo [2/3] Luu tru phien ban moi nhat vao Git...
"%GIT_EXE%" add .
"%GIT_EXE%" commit -m "Cap nhat phien ban Chinese Vocab Master v3.0" >nul 2>nul
"%GIT_EXE%" branch -M main

set "REPO_URL=https://github.com/nhung15203-coder/chinese-voca-.git"
"%GIT_EXE%" remote remove origin >nul 2>nul
"%GIT_EXE%" remote add origin %REPO_URL%
echo [+] Lien ket voi Repository: %REPO_URL%

echo.
echo [3/3] Dang day toan bo du an len GitHub (git push -u origin main)...
echo.

"%GIT_EXE%" push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo [+] Dang dong bo giao dien moi nhat len duong link web (gh-pages)...
    for /f "delims=" %%i in ('"%GIT_EXE%" subtree split --prefix frontend main') do set "FRONTEND_COMMIT=%%i"
    if defined FRONTEND_COMMIT (
        "%GIT_EXE%" push origin %FRONTEND_COMMIT%:refs/heads/gh-pages --force
    )
    echo.
    echo =====================================================================
    echo   [XONG!] TOÀN BỘ PHẦN MỀM ĐÃ ĐƯỢC LƯU LÊN GITHUB THÀNH CÔNG!
    echo   Link kho: https://github.com/nhung15203-coder/chinese-voca-
    echo   Link hoc sinh: https://nhung15203-coder.github.io/chinese-voca-/
    echo =====================================================================
) else (
    echo.
    echo [!] Neu gap thong bao loi, hay chay lai file nay va dang nhap tren trinh duyet.
)

echo.
pause
