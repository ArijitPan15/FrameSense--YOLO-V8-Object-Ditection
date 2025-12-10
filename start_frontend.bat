@echo off
echo ================================================
echo   FrameSense - Starting Frontend Server
echo ================================================
echo.

cd frontend

echo Starting HTTP server on port 3000...
echo Open your browser and go to: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

python -m http.server 3000

pause
