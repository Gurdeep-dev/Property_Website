@echo off
REM Verification Script for Mobile & Authentication Setup (Windows)

echo.
echo 🔍 Verifying Land Sale Website Setup...
echo.

REM Check if Node.js is installed
node -v >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed
    exit /b 1
)
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✅ Node.js: %NODE_VERSION%

REM Check if npm is installed
npm -v >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed
    exit /b 1
)
for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo ✅ npm: %NPM_VERSION%

echo.
echo 📦 Checking dependencies...

REM Check if package.json exists
if not exist "package.json" (
    echo ❌ package.json not found
    exit /b 1
)
echo ✅ package.json found

REM Check if .env exists
if not exist ".env" (
    echo ⚠️  .env file not found (create one with default values)
) else (
    echo ✅ .env file found
)

echo.
echo 📂 Checking file structure...

REM Check required files
setlocal enabledelayedexpansion
set "files=server.js middleware\auth.js routes\auth.js views\admin-login.html public\js\admin.js public\css\style.css"

for %%F in (%files%) do (
    if exist "%%F" (
        echo ✅ %%F
    ) else (
        echo ❌ %%F - MISSING!
    )
)

echo.
echo 📚 Checking documentation...

setlocal enabledelayedexpansion
set "docs=QUICK_START.md MOBILE_AND_AUTH_GUIDE.md IMPLEMENTATION_SUMMARY.md"

for %%D in (%docs%) do (
    if exist "%%D" (
        echo ✅ %%D
    ) else (
        echo ⚠️  %%D - MISSING (documentation)
    )
)

echo.
echo 🚀 Quick Start:
echo    1. npm install
echo    2. npm start
echo    3. Visit http://localhost:3000
echo    4. Access admin at http://localhost:3000/admin-login
echo.
echo 🔑 Default Credentials:
echo    PIN: 123456
echo    Password: admin@2026
echo.
echo 📱 Mobile Testing:
echo    Press F12 in browser to open DevTools
echo    Click responsive device icon (Ctrl+Shift+M)
echo.
echo ✨ Verification complete!
echo.
pause
