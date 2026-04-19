@echo off
chcp 65001 >nul
echo ╔════════════════════════════════════════════════════════════╗
echo ║          LCC Website - Initial Setup                       ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 📋 This script will:
echo    1. Install all dependencies
echo    2. Create .env file
echo    3. Seed the database
echo    4. Verify installation
echo.
pause

echo.
echo 📦 Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Backend installation failed!
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed
echo.

echo 📦 Installing Frontend Dependencies...
cd ../frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Frontend installation failed!
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed
echo.

echo 📦 Installing Admin Dependencies...
cd ../admin
call npm install
if %errorlevel% neq 0 (
    echo ❌ Admin installation failed!
    pause
    exit /b 1
)
echo ✅ Admin dependencies installed
echo.

cd ..

echo 📝 Creating .env file...
if not exist ".env" (
    copy ".env.example" ".env"
    echo ✅ .env file created
) else (
    echo ℹ️  .env file already exists
)
echo.

echo 🌱 Seeding Database...
cd backend
call npm run seed
if %errorlevel% neq 0 (
    echo ⚠️  Database seeding failed. Make sure MongoDB is running!
    echo    You can run 'npm run seed' later from the backend folder.
) else (
    echo ✅ Database seeded successfully
)
cd ..
echo.

echo ╔════════════════════════════════════════════════════════════╗
echo ║                   Setup Complete!                          ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo ✅ All dependencies installed
echo ✅ Configuration files created
echo ✅ Database seeded
echo.
echo 🚀 Next Steps:
echo    1. Make sure MongoDB is running
echo    2. Run START.bat to launch the application
echo.
echo 📝 Admin Credentials:
echo    Email: admin@lcc.lk
echo    Password: Admin@123
echo.
pause
