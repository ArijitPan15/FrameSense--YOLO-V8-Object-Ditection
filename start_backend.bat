@echo off
echo ================================================
echo   FrameSense - Starting Backend Server
echo ================================================
echo.

cd backend

if exist ..\venv\Scripts\activate.bat (
    echo Activating virtual environment...
    call ..\venv\Scripts\activate.bat
) else (
    echo Warning: Virtual environment not found!
    echo Please run setup first.
    pause
    exit
)

echo Starting FastAPI server...
echo.
python main.py

pause
