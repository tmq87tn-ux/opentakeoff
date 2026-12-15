@echo off
setlocal
title Cap nhat giao dien OpenTakeoff
cd /d "%~dp0frontend"
echo Dang dung lai giao dien tu ma nguon...
"..\.runtime\node\node.exe" node_modules\vite\bin\vite.js build
if errorlevel 1 (
  echo LOI: chua cap nhat duoc. Xem thong bao o tren.
) else (
  echo XONG. Trong trinh duyet, bam Ctrl+F5 de thay giao dien moi.
)
pause
