@echo off
chcp 65001 >nul
title ĐẨY PHIÊN BẢN HIỆN TẠI LÊN GITHUB
color 0b

echo =====================================================================
echo    🇨🇳 CHINESE VOCABULARY MASTER - ĐẨY DỰ ÁN LÊN GITHUB
echo =====================================================================
echo.

:: Thiết lập đường dẫn Git
set "GIT_EXE=%LOCALAPPDATA%\Programs\MinGit\cmd\git.exe"
if not exist "%GIT_EXE%" (
    where git >nul 2>nul
    if %errorlevel% equ 0 (
        set "GIT_EXE=git"
    ) else (
        echo [!] Khong tim thay Git tren may tinh!
        pause
        exit /b 1
    )
)

cd /d "%~dp0"

echo [1/3] Kiem tra trang thai ma nguon hien tai...
"%GIT_EXE%" add .
"%GIT_EXE%" commit -m "Cap nhat phien ban Chinese Vocab Master v3.0" >nul 2>nul
"%GIT_EXE%" branch -M main

echo.
echo [2/3] Kiem tra lien ket kho luu tru GitHub (Remote)...

"%GIT_EXE%" remote get-url origin >nul 2>nul
if %errorlevel% neq 0 (
    echo.
    echo ---------------------------------------------------------------------
    echo  Chua co lien ket GitHub Repository!
    echo  Neu ban da tao mot Repository moi tren https://github.com/new:
    echo  Hay sao chep link Repository do (dang: https://github.com/ten-ban/ten-repo.git)
    echo ---------------------------------------------------------------------
    echo.
    set /p REPO_URL=">> Nhap hoac Dan (Paste) link GitHub cua ban vao day: "
    if "%REPO_URL%"=="" (
        echo [!] Ban chua nhap link GitHub. Qua trinh tam dung.
        pause
        exit /b 0
    )
    "%GIT_EXE%" remote add origin %REPO_URL%
    echo [+] Da them lien ket remote origin: %REPO_URL%
) else (
    for /f "delims=" %%i in ('"%GIT_EXE%" remote get-url origin') do set CURRENT_URL=%%i
    echo [+] Da ket noi voi repository: !CURRENT_URL!
    echo.
    echo [?] Ban co muon doi sang link GitHub khac khong? (Y: Co / Enter: Giu nguyen):
    set /p CHANGE_REMOTE="Lua chon: "
    if /i "%CHANGE_REMOTE%"=="Y" (
        set /p NEW_REPO_URL=">> Nhap link GitHub moi: "
        if not "%NEW_REPO_URL%"=="" (
            "%GIT_EXE%" remote set-url origin %NEW_REPO_URL%
            echo [+] Da cap nhat sang link: %NEW_REPO_URL%
        )
    )
)

echo.
echo [3/3] Dang day du lieu len GitHub (git push -u origin main)...
echo (Luu y: Neu trinh duyet bat len yeu cau Dang nhap GitHub, ban chi can nhan 'Sign in with your browser' hoac nhap Token)
echo.

"%GIT_EXE%" push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo =====================================================================
    echo   [THANH CONG] Toan bo du an da duoc luu tru an toan tren GitHub!
    echo =====================================================================
) else (
    echo.
    echo [!] Neu gap loi xac thuc hoac quyen truy cap, vui long kiem tra lai:
    echo   1. Link GitHub Repository da dung chua?
    echo   2. Ban da dang nhap dung tai khoan GitHub so huu repository do chua?
)

echo.
pause
