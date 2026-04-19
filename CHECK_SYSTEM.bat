@echo off
chcp 65001 >nul
echo ╔════════════════════════════════════════════════════════════╗
echo ║          LCC System Check - පද්ධතිය පරීක්ෂා කරන්න         ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

echo 1️⃣  Node.js Version පරීක්ෂා කරනවා...
node --version
if %errorlevel% neq 0 (
    echo ❌ Node.js install කරලා නැහැ!
    echo    Download: https://nodejs.org/
    goto :end
) else (
    echo ✅ Node.js installed
)
echo.

echo 2️⃣  NPM Version පරීක්ෂා කරනවා...
npm --version
if %errorlevel% neq 0 (
    echo ❌ NPM install කරලා නැහැ!
    goto :end
) else (
    echo ✅ NPM installed
)
echo.

echo 3️⃣  Backend Dependencies පරීක්ෂා කරනවා...
if exist "backend\node_modules" (
    echo ✅ Backend dependencies installed
) else (
    echo ⚠️  Backend dependencies install කරලා නැහැ
    echo    Run: cd backend ^&^& npm install
)
echo.

echo 4️⃣  MongoDB Connection පරීක්ෂා කරනවා...
echo    Local MongoDB service check කරනවා...
sc query MongoDB >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ MongoDB service installed
    sc query MongoDB | find "RUNNING" >nul
    if %errorlevel% equ 0 (
        echo ✅ MongoDB service running
    ) else (
        echo ⚠️  MongoDB service stopped
        echo    Start: net start MongoDB
    )
) else (
    echo ℹ️  Local MongoDB service හමු වුණේ නැහැ
    echo    MongoDB Atlas භාවිතා කරනවා නම් OK
)
echo.

echo 5️⃣  Port 5000 Availability පරීක්ෂා කරනවා...
netstat -ano | findstr :5000 >nul
if %errorlevel% equ 0 (
    echo ⚠️  Port 5000 already in use
    echo    Port 5000 භාවිතා කරන process:
    netstat -ano | findstr :5000
    echo    Kill කරන්න: taskkill /PID [PID] /F
) else (
    echo ✅ Port 5000 available
)
echo.

echo 6️⃣  Environment File පරීක්ෂා කරනවා...
if exist "backend\.env" (
    echo ✅ .env file exists
    echo    Current MongoDB URI:
    findstr "MONGODB_URI" backend\.env | findstr /v "^#"
) else (
    echo ❌ .env file නැහැ!
    echo    Copy කරන්න: copy backend\.env.example backend\.env
)
echo.

echo 7️⃣  Required Files පරීක්ෂා කරනවා...
if exist "backend\server.js" (echo ✅ server.js) else (echo ❌ server.js missing)
if exist "backend\package.json" (echo ✅ package.json) else (echo ❌ package.json missing)
if exist "home-page.html" (echo ✅ home-page.html) else (echo ❌ home-page.html missing)
if exist "admin\login.html" (echo ✅ admin/login.html) else (echo ❌ admin/login.html missing)
echo.

echo ╔════════════════════════════════════════════════════════════╗
echo ║                    System Check Complete                   ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 📋 Next Steps:
echo    1. MongoDB setup කරන්න (Atlas හෝ Local)
echo    2. backend/.env file එක configure කරන්න
echo    3. Run: QUICK_START_SINHALA.bat
echo.

:end
pause
