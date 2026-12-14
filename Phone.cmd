@echo off
rem Double-click to play the Purrcel Post cat puzzle on your PHONE (port 5175).
rem Starts the game server on your local network: open the address it shows on your phone
rem (the phone must be on the same network / Wi-Fi as this PC).
cd /d "%~dp0"
title Purrcel Post - phone

where npm.cmd >nul 2>nul
if errorlevel 1 (
    echo Node.js was not found. Install Node.js LTS from https://nodejs.org and try again.
    pause
    exit /b 1
)

if not exist node_modules\vite (
    echo Installing dependencies, first run only...
    call npm.cmd install
    if errorlevel 1 (
        echo.
        echo npm install failed. See the messages above.
        pause
        exit /b 1
    )
)

rem This PC's address on the local network.
set "IP="
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | Sort-Object InterfaceMetric | Select-Object -First 1).IPAddress"`) do set "IP=%%i"

echo.
echo ================================================================
echo   On your phone (same Wi-Fi / network as this PC), open:
echo.
if defined IP (
echo       http://%IP%:5175
) else (
echo       the "Network:" address printed below
)
echo.
echo   Tip: use "Add to Home Screen" in the phone browser's menu to
echo   play full screen in portrait.
echo   Keep this window open while playing. Close it to stop.
echo ================================================================
echo.
call npm.cmd run dev -- --host --port 5175
if errorlevel 1 pause
