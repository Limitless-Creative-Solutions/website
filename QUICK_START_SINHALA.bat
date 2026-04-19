@echo off
chcp 65001 >nul
echo ╔════════════════════════════════════════════════════════════╗
echo ║     LCC Website - Quick Start (Sinhala Guide)              ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 🚀 Backend Server Start කරනවා...
echo.
echo ⚠️  වැදගත්: MongoDB setup කරලා තියෙනවද?
echo    - MongoDB Atlas: backend/.env file එකේ connection string එක update කරන්න
echo    - Local MongoDB: MongoDB service running ද බලන්න
echo.
pause
echo.
echo 📦 Dependencies install කරනවා...
cd backend
call npm install
echo.
echo 👤 Admin user create කරනවා...
call npm run create-admin
echo.
echo 🎯 Backend server start කරනවා...
echo    Backend URL: http://localhost:5000
echo    Health Check: http://localhost:5000/api/health
echo.
echo 📝 Admin Login Details:
echo    Email: admin@lcc.lk
echo    Password: Admin@123
echo.
echo 🌐 Frontend access කරන්න:
echo    1. home-page.html file එක browser එකේ open කරන්න
echo    2. Admin Panel: admin/login.html
echo.
call npm start
