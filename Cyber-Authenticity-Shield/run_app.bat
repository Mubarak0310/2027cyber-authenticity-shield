@echo off
setlocal enabledelayedexpansion

:: Get the directory where the batch file is located
set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

echo ==========================================
echo    🛡️ CyberShield - Application Bootloader
echo ==========================================
echo.

:: 1. Check if we're in the right place
set "TARGET_FOLDER=Cyber-Authenticity-Shield"
if exist "%TARGET_FOLDER%\package.json" (
    cd /d "%TARGET_FOLDER%"
) else if not exist "package.json" (
    echo [ERROR] Could not find the project files. 
    echo Extraction Check: Looking for "%TARGET_FOLDER%" folder...
    echo Current Directory: %cd%
    echo.
    echo Please make sure you haven't renamed the folders after copying.
    pause
    exit /b 1
)

:: 2. Check for Node.js
node -v >nul 2>nul
if %errorlevel% neq 0 (
    echo [CRITICAL ERROR] Node.js is not installed on this computer.
    echo CyberShield requires Node.js v18 or higher.
    echo.
    echo Please download and install it from: https://nodejs.org/
    echo Once installed, restart your computer and run this file again.
    start https://nodejs.org/
    pause
    exit /b 1
)

:: 3. Setup PNPM (using npx to avoid global installation issues)
echo [1/3] Preparing package manager...
:: We use npx to run pnpm directly without requiring a global install
:: This is the most portable way to ensure pnpm works on any machine
where pnpm >nul 2>nul
if %errorlevel% == 0 (
    set "PM=pnpm"
) else (
    echo [INFO] pnpm not found in PATH, using npx to bridge...
    set "PM=npx pnpm"
)

:: 4. Install Dependencies
echo [2/3] Checking dependencies... (this may take a moment on new machines)
call %PM% install
if %errorlevel% neq 0 (
    echo [WARNING] Dependency installation failed or was interrupted.
    echo Attempting to proceed anyway, but if it fails, please check your internet connection.
)

:: 5. Set Environment Variables & Start
echo [3/3] Launching CyberShield Core...
echo Access the dashboard at: http://localhost:5000
echo.

:: Setting standard environment variables for cross-platform compatibility
set "PORT=5000"
set "BASE_PATH=/"
set "NODE_ENV=development"

:: Use call to ensure control returns to this script if pnpm is a batch file
call %PM% --filter @workspace/fake-product-detector dev

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] The application process stopped unexpectedly.
    echo If this is a new laptop, ensure you have an active internet connection for the first run.
    pause
)

endlocal
