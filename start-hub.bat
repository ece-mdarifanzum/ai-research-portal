@echo off
setlocal
cd /d "%~dp0"
set PORT=8765

echo ==================================================
echo   Research ^& Devil's Advocate AI Hub
echo ==================================================

netstat -ano | findstr /R /C:":%PORT% .*LISTENING" >nul 2>nul
if %errorlevel%==0 (
    echo Server is already running on http://localhost:%PORT%
    start "" "http://localhost:%PORT%"
    exit /b 0
)

where python >nul 2>nul
if %errorlevel%==0 (
    echo Starting local server on http://localhost:%PORT% ...
    echo Keep this window open while using the app. Press Ctrl+C to stop.
    start "" "http://localhost:%PORT%"
    python -m http.server %PORT%
    exit /b %errorlevel%
)

where py >nul 2>nul
if %errorlevel%==0 (
    echo Starting local server on http://localhost:%PORT% ...
    echo Keep this window open while using the app. Press Ctrl+C to stop.
    start "" "http://localhost:%PORT%"
    py -m http.server %PORT%
    exit /b %errorlevel%
)

echo Python not found. Opening index.html directly in your browser...
start "" "%~dp0index.html"
