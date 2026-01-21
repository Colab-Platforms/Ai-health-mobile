@echo off
echo ========================================
echo AI Health App - Blank Screen Fix
echo ========================================
echo.

echo Step 1: Finding your computer's IP address...
echo.
ipconfig | findstr /i "IPv4"
echo.
echo Copy the IPv4 Address above (e.g., 192.168.1.100)
echo.

echo Step 2: Update API URL
echo.
echo Open: mobile\src\services\api.js
echo.
echo Change line 6 from:
echo   baseURL: 'http://localhost:5000/api',
echo.
echo To (use YOUR IP from above):
echo   baseURL: 'http://YOUR_IP_HERE:5000/api',
echo.
echo Example:
echo   baseURL: 'http://192.168.1.100:5000/api',
echo.

pause
echo.
echo Step 3: Restarting mobile app with cache cleared...
echo.
cd mobile
call npm start -- --clear
