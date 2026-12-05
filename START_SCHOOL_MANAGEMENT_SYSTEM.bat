@echo off
setlocal
title School Management System
cd /d "%~dp0"

echo ============================================
echo  School Management System
echo ============================================
echo.

where python >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Python was not found on this computer.
    echo Please install Python 3.10 or newer from https://www.python.org/downloads/
    echo During installation, tick "Add python.exe to PATH", then run this file again.
    pause
    exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js was not found on this computer.
    echo Please install Node.js 18 or newer from https://nodejs.org/
    echo Then run this file again.
    pause
    exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
    echo [ERROR] npm was not found. Please reinstall Node.js from https://nodejs.org/
    pause
    exit /b 1
)

if not exist "backend\.venv\Scripts\python.exe" (
    echo Creating Python virtual environment...
    python -m venv backend\.venv
    if errorlevel 1 (
        echo [ERROR] Could not create the Python virtual environment.
        pause
        exit /b 1
    )
)

echo Installing backend libraries (FastAPI, Uvicorn, PyJWT)...
call backend\.venv\Scripts\python.exe -m pip install --upgrade pip
call backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
if errorlevel 1 (
    echo [ERROR] Backend library installation failed. Check your internet connection.
    pause
    exit /b 1
)

if not exist "frontend\node_modules" (
    echo Installing frontend libraries ^(first run only, this can take a minute^)...
    pushd frontend
    call npm install
    if errorlevel 1 (
        echo [ERROR] Frontend library installation failed. Check your internet connection.
        popd
        pause
        exit /b 1
    )
    popd
)

echo Starting backend API on http://127.0.0.1:8000 ...
start "School Management System - Backend" cmd /k "cd /d %~dp0backend && .venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000"

echo Starting frontend on http://127.0.0.1:5173 ...
start "School Management System - Frontend" cmd /k "cd /d %~dp0frontend && npm run dev -- --host 127.0.0.1 --port 5173"

echo Waiting for the servers to start...
timeout /t 6 /nobreak >nul
start "" http://127.0.0.1:5173

echo.
echo School Management System is running:
echo   App:  http://127.0.0.1:5173
echo   API:  http://127.0.0.1:8000/api/health
echo   Login: admin / admin123
echo.
echo Keep the two server windows open while using the app.
echo Close those windows to stop the servers.
pause
endlocal
