@echo off
echo =======================================
echo TRICKLE NPM INSTALL (BLOCKING)
echo =======================================
cd /d "C:\DAVOR_PRIVATE\Locker\PRIVATE\AI\IDSS Enrollment Campaign CRM\Trickle"

REM Clean old node_modules and lock files
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f package-lock.json

REM Run NPM install and wait for completion
echo NPM INSTALL STARTED
npm install

IF %ERRORLEVEL% EQU 0 (
    echo NPM INSTALL SUCCESS > TRICKLE_NPM_INSTALL_SUCCESS.txt
    echo NPM install completed successfully.
) ELSE (
    echo NPM INSTALL FAILED > TRICKLE_NPM_INSTALL_FAILED.txt
    echo NPM install failed. Check console output.
)

pause