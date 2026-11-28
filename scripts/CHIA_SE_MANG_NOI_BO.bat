@echo off
chcp 65001 > nul
title CHIA SE BAI HOC TRONG MANG WI-FI NOI BO LOP HOC
color 0E

cd /d "%~dp0.."
python -m backend.server
pause
