@echo off
title Khoi Tao Du Lieu Mau (Seed Data)
color 0E
echo ========================================================
echo   HE THONG LOP HOC TRUC TUYEN (ONLINE CLASSROOM)
echo   KHOI TAO DU LIEU MAU VAO MONGODB
echo   Sinh vien: Vu Hoang Anh - MSSV: 1822040470
echo ========================================================
echo.
cd /d "%~dp0server"
call npm run seed
echo.
echo Hoan tat khoi tao du lieu mau!
pause
