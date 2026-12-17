@echo off
chcp 65001 >nul
title Training Management System - Tan-Tan
color 0A

echo ========================================
echo   TRAINING MANAGEMENT SYSTEM
echo   Direction Provinciale de l'Éducation
echo   Tan-Tan
echo ========================================
echo.

:: Configuration
set "PROJECT_DIR=C:\Users\hp\Desktop\GESTION DE FORMATION"
set "MAVEN_HOME=C:\Users\hp\Desktop\maven\apache-maven-3.9.16"
set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot"
set "MONGODB_DATA=C:\data\db"
set "MONGODB_PATH=C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"

echo [1/4] Starting MongoDB...
if not exist "%MONGODB_DATA%" mkdir "%MONGODB_DATA%"
start "MongoDB" /MIN "%MONGODB_PATH%" --dbpath "%MONGODB_DATA%"
timeout /t 5 /nobreak >nul
echo [OK] MongoDB started on port 27017
echo.

echo [2/4] Starting Backend (Spring Boot)...
start "Backend" /MIN cmd /k "title Backend :8080 && set JAVA_HOME=%JAVA_HOME% && cd /d "%PROJECT_DIR%\backend" && "%MAVEN_HOME%\bin\mvn" spring-boot:run"
timeout /t 15 /nobreak >nul
echo [OK] Backend starting on http://localhost:8080
echo.

echo [3/4] Starting Frontend (React)...
start "Frontend" /MIN cmd /k "cd /d "%PROJECT_DIR%\frontend" && title Frontend :3000 && npm start"
timeout /t 8 /nobreak >nul
echo [OK] Frontend starting on http://localhost:3000
echo.

echo [4/4] Opening browser...
start http://localhost:3000
echo.

echo ========================================
echo   All services are running!
echo   Backend:  http://localhost:8080
echo   Frontend: http://localhost:3000
echo   MongoDB:  localhost:27017
echo ========================================
echo.
echo  Press any key to stop all services...
pause >nul

:: Cleanup on exit
echo.
echo Stopping services...
taskkill /f /fi "WINDOWTITLE eq Backend :8080" >nul 2>&1
taskkill /f /fi "WINDOWTITLE eq Frontend :3000" >nul 2>&1
taskkill /f /im mongod.exe >nul 2>&1
echo All services stopped.
timeout /t 2 /nobreak >nul
