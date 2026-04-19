# LCC Website Backend Startup Script (PowerShell)
# This script starts the Node.js backend server on port 5000

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   LCC Website - Backend Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "Node.js found: $nodeVersion" -ForegroundColor Green

# Check if MongoDB is running
Write-Host ""
Write-Host "Checking MongoDB connection..." -ForegroundColor Yellow
$mongoTest = Invoke-WebRequest -Uri "http://localhost:27017" -ErrorAction SilentlyContinue
if ($LASTEXITCODE -eq 0) {
    Write-Host "MongoDB is running locally" -ForegroundColor Green
} else {
    Write-Host "WARNING: MongoDB may not be running locally" -ForegroundColor Yellow
    Write-Host "Make sure MongoDB is running or configured in .env" -ForegroundColor Yellow
}

# Navigate to backend directory
Write-Host ""
Write-Host "Starting backend server on port 5000..." -ForegroundColor Cyan
Write-Host ""

Set-Location -Path "$PSScriptRoot\backend"

# Start the server
npm start

Read-Host "Press Enter to exit"
