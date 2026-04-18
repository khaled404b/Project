@echo off
REM Initialize Git Repository for Frame Engineering Website

echo Initializing Git repository...
cd /d C:\Users\hp\Documents\Project\Frame

git init
if errorlevel 1 goto giterror

git config user.name "Frame Developer"
git config user.email "dev@frameengineering.com"

git add .

git commit -m "Initial commit: Frame Engineering Consultant Website - Fully Animated React Application"

echo.
echo ===================================
echo Git repository initialized!
echo ===================================
echo.
echo Next steps:
echo 1. Create a repository on GitHub at: https://github.com/khaled404b/Frame
echo 2. Run the following command to add remote:
echo    git remote add origin https://github.com/khaled404b/Frame.git
echo 3. Push to GitHub:
echo    git branch -M main
echo    git push -u origin main
echo.
goto end

:giterror
echo.
echo ERROR: Git not found or not in PATH
echo Please install Git from: https://git-scm.com/download/win
echo.

:end
pause
