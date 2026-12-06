@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ===== Build aplikasi Principia Physica =====

REM --- cari Python (PySide6 paling aman di 3.12 / 3.13) ---
set PY=
py -3.12 --version >nul 2>nul && set PY=py -3.12
if "%PY%"=="" (py -3.13 --version >nul 2>nul && set PY=py -3.13)
if "%PY%"=="" (where py >nul 2>nul && set PY=py)
if "%PY%"=="" (where python >nul 2>nul && set PY=python)
if "%PY%"=="" (
    echo Python belum terpasang. Install Python 3.12 dari https://www.python.org/downloads/
    echo Centang "Add python.exe to PATH" saat instalasi, lalu jalankan lagi.
    pause & exit /b 1
)
echo Memakai: %PY%

echo [1/4] Memasang PySide6 dan PyInstaller (hanya perlu di komputer ini, unduhan besar)...
set TRY=0
:pasang
set /a TRY+=1
%PY% -m pip install --upgrade --no-cache-dir -r requirements-desktop.txt && goto sudah
if %TRY% GEQ 4 (
    echo.
    echo Pemasangan gagal 4 kali. Biasanya antivirus mengunci file unduhan.
    echo Matikan antivirus sementara atau kecualikan folder %TEMP%, lalu jalankan build.bat lagi.
    pause & exit /b 1
)
echo Gagal, mencoba lagi dalam 10 detik ^(percobaan %TRY% dari 4^)...
timeout /t 10 /nobreak >nul
goto pasang
:sudah

echo [2/4] Membersihkan hasil build lama...
if exist dist rmdir /s /q dist
if exist build rmdir /s /q build

set EXTRA=
if exist ikon.ico set EXTRA=--icon ikon.ico --add-data "ikon.ico;."

echo [3/4] Membungkus aplikasi (bisa beberapa menit)...
%PY% -m PyInstaller --noconfirm --clean --windowed ^
  --name PrincipiaPhysica ^
  --add-data "static;static" ^
  --add-data "fisika;fisika" ^
  --hidden-import server ^
  %EXTRA% ^
  launcher.py || (pause & exit /b 1)

echo [4/4] Membuat file zip untuk dikirim...
powershell -NoProfile -Command "Compress-Archive -Path 'dist\PrincipiaPhysica' -DestinationPath 'dist\PrincipiaPhysica.zip' -Force"

echo.
echo ===== SELESAI =====
echo Jalankan di komputer ini : dist\PrincipiaPhysica\PrincipiaPhysica.exe
echo Kirim ke orang lain      : dist\PrincipiaPhysica.zip
echo Penerima cukup ekstrak zip, lalu klik dua kali PrincipiaPhysica.exe. Tanpa instalasi apa pun.
pause
