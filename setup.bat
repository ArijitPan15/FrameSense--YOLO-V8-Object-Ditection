@echo off
echo ================================================
echo   FrameSense - Setup Script
echo ================================================
echo.
echo This script will:
echo 1. Create a virtual environment
echo 2. Install all required packages
echo 3. Download YOLOv8 model
echo.
pause

echo.
echo [Step 1/3] Creating virtual environment...
python -m venv venv

if errorlevel 1 (
    echo Error: Failed to create virtual environment
    echo Make sure Python is installed and in PATH
    pause
    exit /b 1
)

echo.
echo [Step 2/3] Activating virtual environment...
call venv\Scripts\activate.bat

echo.
echo [Step 3/3] Installing dependencies...
echo This may take a few minutes...
echo.
pip install -r requirements.txt

if errorlevel 1 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ================================================
echo   Setup Complete! 
echo ================================================
echo.
echo Next steps:
echo 1. Run 'start_backend.bat' to start the backend
echo 2. Run 'start_frontend.bat' to start the frontend
echo 3. Open http://localhost:3000 in your browser
echo.
echo See QUICKSTART.txt for detailed instructions.
echo.
pause
