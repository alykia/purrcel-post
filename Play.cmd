@echo off
rem Double-click to play the Purrcel Post cat puzzle prototype (port 5175).
rem Uses npm.cmd, so it works even when PowerShell blocks npm.ps1 ("running scripts is disabled").
cd /d "%~dp0"
title Purrcel Post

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

echo.
echo Starting the game. Your browser will open automatically (usually http://localhost:5175).
echo Keep this window open while playing. Close it (or press Ctrl+C) to stop.
echo.
call npm.cmd run dev -- --open
if errorlevel 1 pause
