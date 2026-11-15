@echo off
title Backend Server - Online Classroom
color 0B
echo ========================================================
echo   HE THONG LOP HOC TRUC TUYEN (ONLINE CLASSROOM)
echo   KHOI CHAY MAY CHU BACKEND (EXPRESS + MONGODB)
echo   Sinh vien: Vu Hoang Anh - MSSV: 1822040470
echo ========================================================
echo.
cd /d "%~dp0server"
if not exist node_modules (
    echo [THONG BAO] Dang cai dat thu vien Backend, vui long doi...
    call npm install
)
echo [THONG BAO] Dang khoi dong Backend tai http://localhost:5000 ...
call npm run dev
pause
