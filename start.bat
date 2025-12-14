@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
cls
echo ========================================
echo   Starting JSON Server and Application
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing packages...
    call npm install
    if errorlevel 1 (
        echo Error: Failed to install packages
        pause
        exit /b 1
    )
    echo.
)

REM Check if db.json exists
if not exist "db.json" (
    echo Error: db.json file not found!
    pause
    exit /b 1
)

REM Kill any existing process on port 3000 (if json-server is running)
echo Checking port 3000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3000" ^| findstr "LISTENING"') do (
    echo Port 3000 is in use. Killing process...
    taskkill /F /PID %%a >nul 2>&1
    timeout /t 1 /nobreak >nul
)

REM Kill any existing process on port 5173 (if vite dev server is running)
echo Checking port 5173...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":5173" ^| findstr "LISTENING"') do (
    echo Port 5173 is in use. Killing process...
    taskkill /F /PID %%a >nul 2>&1
    timeout /t 1 /nobreak >nul
)

REM Start JSON Server in a new window
echo Starting JSON Server on port 3000...
cd /d "%~dp0"

REM Create a temporary batch file to run JSON Server
set "SCRIPT_DIR=%~dp0"
echo @echo off > temp-json-server.bat
echo cd /d "%SCRIPT_DIR%" >> temp-json-server.bat
echo title JSON Server - Port 3000 >> temp-json-server.bat
echo echo ======================================== >> temp-json-server.bat
echo echo   JSON Server - Port 3000 >> temp-json-server.bat
echo echo ======================================== >> temp-json-server.bat
echo echo. >> temp-json-server.bat
echo echo Starting JSON Server... >> temp-json-server.bat
echo echo. >> temp-json-server.bat
echo npm run api >> temp-json-server.bat
echo pause >> temp-json-server.bat

start "JSON Server - Port 3000" cmd /k temp-json-server.bat
timeout /t 1 /nobreak >nul
if errorlevel 1 (
    echo Error: Failed to start JSON Server
    del temp-json-server.bat >nul 2>&1
    pause
    exit /b 1
)

REM Wait for JSON Server to start
echo Waiting for JSON Server to start...
timeout /t 3 /nobreak >nul

REM Check JSON Server (quick check, don't wait too long)
netstat -aon | findstr ":3000" | findstr "LISTENING" >nul
if errorlevel 1 (
    echo JSON Server is starting... (check the JSON Server window)
) else (
    echo JSON Server is running on port 3000
)

echo.
echo Starting development server...
timeout /t 1 /nobreak >nul

REM Start the dev server
cd /d "%~dp0"
echo.
echo Starting Vite dev server...
echo.

REM Start dev server in a new window
set "SCRIPT_DIR=%~dp0"
echo @echo off > temp-dev-server.bat
echo cd /d "%SCRIPT_DIR%" >> temp-dev-server.bat
echo title Vite Dev Server - Port 5173 >> temp-dev-server.bat
echo echo ======================================== >> temp-dev-server.bat
echo echo   Vite Dev Server - Port 5173 >> temp-dev-server.bat
echo echo ======================================== >> temp-dev-server.bat
echo echo. >> temp-dev-server.bat
echo echo Starting Vite dev server... >> temp-dev-server.bat
echo echo. >> temp-dev-server.bat
echo npm run dev >> temp-dev-server.bat
echo pause >> temp-dev-server.bat

start "Vite Dev Server - Port 5173" cmd /k temp-dev-server.bat
timeout /t 2 /nobreak >nul

REM Wait for dev server to start
echo Waiting for dev server to start...
timeout /t 5 /nobreak >nul

REM Check Dev Server (quick check)
netstat -aon | findstr ":5173" | findstr "LISTENING" >nul
if errorlevel 1 (
    echo Dev Server is starting... (check the Vite Dev Server window)
) else (
    echo Dev Server is running on port 5173
)

cls
echo.
echo.
echo ========================================
echo ========================================
echo ========================================
echo.
echo        *** OPEN YOUR WEBSITE HERE ***
echo.
echo        http://localhost:5173
echo.
echo ========================================
echo ========================================
echo ========================================
echo.
echo.
echo IMPORTANT: Open this link in your browser:
echo.
echo    >>>   http://localhost:5173   <<<
echo.
echo.
echo Other servers:
echo - JSON Server (API): http://localhost:3000
echo.
echo Both servers are running in separate windows.
echo Close those windows to stop the servers.
echo.
pause



