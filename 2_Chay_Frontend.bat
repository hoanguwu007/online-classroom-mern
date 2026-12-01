@echo off
title Frontend Client - Online Classroom
color 0A
echo ========================================================
echo   HE THONG LOP HOC TRUC TUYEN (ONLINE CLASSROOM)
echo   KHOI CHAY GIAO DIEN NGUOI DUNG (REACT + VITE)
echo   Nhom thuc hien: Vu Hoang Anh (1822040470) - Pham La Chi Bao (1822040364)
echo ========================================================
echo.
cd /d "%~dp0client"
if not exist node_modules (
    echo [THONG BAO] Dang cai dat thu vien Frontend, vui long doi...
    call npm install
)
echo [THONG BAO] Dang khoi dong Frontend tai http://localhost:3000 ...
call npm run dev
pause
