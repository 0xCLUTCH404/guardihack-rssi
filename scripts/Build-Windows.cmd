@echo off
cd /d "%~dp0.."
py -3 -m pip install pywebview==6.2.1 pyinstaller==6.14.2 || exit /b 1
py -3 -m PyInstaller --clean --noconfirm --onefile --icon assets/clutch.ico --windowed --name "guardihack-rssi" --add-data "src/desktop.html;." --add-data "src/desktop-theme.css;." --add-data "src/app.js;." src/desktop.py || exit /b 1
pause
