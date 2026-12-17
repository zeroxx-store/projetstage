@echo off
set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot"
set "PATH=%JAVA_HOME%\bin;%PATH%"
cd /d C:\Users\hp\Desktop\GESTION DE FORMATION\backend
echo JAVA_HOME=%JAVA_HOME%
echo Starting backend on http://localhost:8080...
C:\Users\hp\Desktop\maven\apache-maven-3.9.16\bin\mvn.cmd spring-boot:run
pause
