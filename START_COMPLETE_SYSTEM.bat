@echo off
REM LCC Website - Complete System Startup
REM This script starts both backend and web server

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                                                                ║
echo ║         LCC Website - Complete System Startup                 ║
echo ║                                                                ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)

echo ✅ Python found
python --version

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found
node --version

echo.
echo Starting LCC Website System...
echo.

REM Start backend in new window
echo Starting Backend Server on port 5000...
start "LCC Backend" cmd /k "cd backend && npm start"

REM Wait for backend to start
timeout /t 3 /nobreak

REM Start web server in new window
echo Starting Web Server on port 8000...
start "LCC Web Server" cmd /k "python -m http.server 8000"

REM Wait for web server to start
timeout /t 2 /nobreak

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                                                                ║
echo ║              ✅ SYSTEM STARTED SUCCESSFULLY ✅                ║
echo ║                                                                ║
echo ║  Backend:    http://localhost:5000/api                        ║
echo ║  Web Server: http://localhost:8000                            ║
echo ║  Admin:      http://localhost:8000/admin/login.html           ║
echo ║  Frontend:   http://localhost:8000/home-page.html             ║
echo ║                                                                ║
echo ║  Admin Credentials:                                           ║
echo ║  Email:    admin@lcc.lk                                       ║
echo ║  Password: Admin@123                                          ║
echo ║                                                                ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

REM Open browser
timeout /t 2 /nobreak
start http://localhost:8000/admin/login.html

pause
