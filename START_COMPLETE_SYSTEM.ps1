# LCC Website - Complete System Startup (PowerShell)
# This script starts both backend and web server

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                                                                ║" -ForegroundColor Cyan
Write-Host "║         LCC Website - Complete System Startup                 ║" -ForegroundColor Cyan
Write-Host "║                                                                ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Check if Python is installed
Write-Host "Checking Python installation..." -ForegroundColor Yellow
$pythonVersion = python --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Python is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Python from https://www.python.org/" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✅ Python found: $pythonVersion" -ForegroundColor Green

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green

Write-Host ""
Write-Host "Starting LCC Website System..." -ForegroundColor Cyan
Write-Host ""

# Start backend
Write-Host "Starting Backend Server on port 5000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; npm start"

# Wait for backend to start
Start-Sleep -Seconds 3

# Start web server
Write-Host "Starting Web Server on port 8000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; python -m http.server 8000"

# Wait for web server to start
Start-Sleep -Seconds 2

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║                                                                ║" -ForegroundColor Green
Write-Host "║              ✅ SYSTEM STARTED SUCCESSFULLY ✅                ║" -ForegroundColor Green
Write-Host "║                                                                ║" -ForegroundColor Green
Write-Host "║  Backend:    http://localhost:5000/api                        ║" -ForegroundColor Green
Write-Host "║  Web Server: http://localhost:8000                            ║" -ForegroundColor Green
Write-Host "║  Admin:      http://localhost:8000/admin/login.html           ║" -ForegroundColor Green
Write-Host "║  Frontend:   http://localhost:8000/home-page.html             ║" -ForegroundColor Green
Write-Host "║                                                                ║" -ForegroundColor Green
Write-Host "║  Admin Credentials:                                           ║" -ForegroundColor Green
Write-Host "║  Email:    admin@lcc.lk                                       ║" -ForegroundColor Green
Write-Host "║  Password: Admin@123                                          ║" -ForegroundColor Green
Write-Host "║                                                                ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""

# Open browser
Start-Sleep -Seconds 2
Start-Process "http://localhost:8000/admin/login.html"

Write-Host "System is running. Press Ctrl+C to stop." -ForegroundColor Yellow
Read-Host "Press Enter to exit this window"
