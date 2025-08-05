@echo off
title JobBuddy Setup Script

echo.
echo 🚀 JobBuddy Setup Script
echo =========================
echo.

REM Check if we're in the right directory
if not exist "index.html" (
    echo ❌ Error: Please run this script from the JobBuddy project directory
    pause
    exit /b 1
)

echo ✅ Found JobBuddy project files
echo.

REM Check for Node.js (optional)
node --version >nul 2>&1
if %errorlevel% == 0 (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo ✅ Node.js is installed: %NODE_VERSION%
    
    REM Check for npm
    npm --version >nul 2>&1
    if %errorlevel% == 0 (
        for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
        echo ✅ npm is installed: %NPM_VERSION%
        
        echo.
        set /p install_deps="🤔 Do you want to install development dependencies? (y/n): "
        if /i "%install_deps%"=="y" (
            echo 📦 Installing development dependencies...
            npm install
            echo ✅ Dependencies installed successfully!
        )
    ) else (
        echo ⚠️  npm not found. You can still use JobBuddy without it.
    )
) else (
    echo ⚠️  Node.js not found. JobBuddy will work without it, but you'll miss development features.
)

echo.
echo 🌐 How to run JobBuddy:
echo =======================
echo.

REM Check for Python
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Option 1 ^(Python^):
    echo   python -m http.server 8080
    echo   Then visit: http://localhost:8080
    echo.
)

REM Check for Python 3
python3 --version >nul 2>&1
if %errorlevel% == 0 (
    echo Option 2 ^(Python 3^):
    echo   python3 -m http.server 8080
    echo   Then visit: http://localhost:8080
    echo.
)

REM Check for PHP
php --version >nul 2>&1
if %errorlevel% == 0 (
    echo Option 3 ^(PHP^):
    echo   php -S localhost:8080
    echo   Then visit: http://localhost:8080
    echo.
)

REM Check for npm start
if exist "package.json" (
    npm --version >nul 2>&1
    if %errorlevel% == 0 (
        echo Option 4 ^(npm^):
        echo   npm start
        echo   ^(Automatically opens in browser^)
        echo.
    )
)

echo Option 5 ^(Direct^):
echo   Double-click index.html to open in your default browser
echo.

echo 🎯 Quick Start:
echo ===============
echo 1. Open the application in your browser
echo 2. Click the robot icon to start the AI career assistant
echo 3. Explore different career categories
echo 4. Use the resources section for practical tools
echo.

echo 📚 Features to try:
echo ===================
echo • Ask the AI: 'What jobs can I get with a BSc in CSE?'
echo • Explore the career roadmap section
echo • Check out job platforms for remote work
echo • Browse resume and interview resources
echo.

echo 🔧 Development:
echo ===============
if exist "package.json" (
    echo • npm run dev    - Start development server
    echo • npm run build  - Build for production
    echo • npm run lint   - Check code quality
)
echo • Edit files in css\ and js\ directories
echo • Customize CONFIG object in js\config.js
echo.

echo 📖 Documentation:
echo ==================
echo • Check README.md for detailed information
echo • Visit each section to understand the features
echo • Customize the AI responses in js\script.js
echo.

echo ✨ That's it! JobBuddy is ready to help with career guidance.
echo    Happy job hunting! 🎉
echo.

REM Try to automatically open the application
set /p open_browser="🚀 Open JobBuddy in your default browser now? (y/n): "
if /i "%open_browser%"=="y" (
    echo 🌐 Opening JobBuddy in your default browser...
    start index.html
)

echo.
echo Press any key to exit...
pause >nul
