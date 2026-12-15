@echo off
setlocal
title OpenTakeoff - Tieng Viet
cd /d "%~dp0"
set PYTHONUTF8=1
set PYTHONNOUSERSITE=1
set PYTHONPATH=
set PYTHONHOME=
if not exist ".runtime\python\python.exe" (
  echo Thieu thu muc .runtime. Hay tai lai bo cai.
  pause
  exit /b 1
)
if not exist ".runtime\da_tao_bieu_tuong" (
  powershell -NoProfile -Command "$w=New-Object -ComObject WScript.Shell; $s=$w.CreateShortcut([Environment]::GetFolderPath('Desktop')+'\OpenTakeoff.lnk'); $s.TargetPath='%~f0'; $s.WorkingDirectory='%~dp0.'; $s.IconLocation='%~dp0desktop\src-tauri\icons\icon.ico'; $s.Save()" && echo ok> ".runtime\da_tao_bieu_tuong"
)
echo Dang khoi dong OpenTakeoff, lan dau co the mat 1-2 phut...
".runtime\python\python.exe" ".runtime\mo_app.py"
if errorlevel 1 pause
