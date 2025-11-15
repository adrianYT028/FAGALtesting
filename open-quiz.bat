@echo off
echo ===============================================
echo Opening Quiz Application in Browser
echo ===============================================
echo.

set "file=%~dp0index.html"

echo Opening: %file%
start "" "%file%"

echo.
echo Quiz application opened in your default browser!
echo You can manually test all features.
echo.
pause
