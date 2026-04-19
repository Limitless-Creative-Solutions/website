@echo off
chcp 65001 >nul
echo ╔════════════════════════════════════════════════════════════╗
echo ║          LCC Website - Complete System Startup            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 🚀 Starting LCC Full Stack Application...
echo.

cd backend
echo 📦 Installing backend dependencies...
call npm install
echo.

echo 🌱 Seeding database with initial data...
call npm run seed
echo.

echo 🔥 Starting backend server...
start cmd /k "npm start"
timeout /t 3 >nul

cd ../frontend
echo 📦 Installing frontend dependencies...
call npm install
echo.

echo 🎨 Starting frontend...
start cmd /k "npm run dev"
timeout /t 2 >nul

cd ../admin
echo 📦 Installing admin dependencies...
call npm install
echo.

echo 👤 Starting admin panel...
start cmd /k "npm run dev"

cd ..
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                   System Started!                          ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 🌐 Frontend:      http://localhost:5173
echo 👤 Admin Panel:   http://localhost:5174
echo 🔧 Backend API:   http://localhost:5000
echo.
echo 📝 Admin Login:
echo    Email: admin@lcc.lk
echo    Password: Admin@123
echo.
echo Press any key to exit...
pause >nul
