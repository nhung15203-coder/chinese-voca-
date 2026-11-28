@echo off
chcp 65001 > nul
title BO KIEM THU TU DONG - CHINESE VOCABULARY MASTER
color 0A

cd /d "%~dp0.."
python "%~dp0..\develop\run_all_tests.py"
pause
