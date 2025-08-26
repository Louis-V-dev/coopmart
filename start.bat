@echo off
echo Starting Co.op Mart Landing Page Development Server...
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo ERROR: Dependencies not installed!
    echo Please run install.bat first.
    pause
    exit /b 1
)

echo Starting development server...
npm run dev

pause 