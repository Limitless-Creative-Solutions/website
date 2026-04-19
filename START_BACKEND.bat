@echo off
REM LCC Website Backend Startup Script
REM This script starts the Node.js backend server on port 5000

echo.
echo ========================================
echo   LCC Website - Backend Server
echo ========================================
echo.

cd /d "%~dp0backend"

echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found: 
node --version

echo.
echo Starting backend server on port 5000...
echo.

npm start

pause
