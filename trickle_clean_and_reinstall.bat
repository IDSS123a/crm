@echo off
SETLOCAL

echo =======================================
echo TRICKLE CLEAN & REINSTALL SCRIPT
echo =======================================

REM -------------------------
REM TEMPORARY PATH FIX (for CMD)
REM -------------------------
SET PATH=C:\Windows\System32;C:\Windows;%PATH%
echo PATH set to: %PATH%

REM -------------------------
REM LOG FILES
REM -------------------------
SET LOG_DIR=.
SET LOG_RUNNING=%LOG_DIR%\TRICKLE_NPM_INSTALL_RUNNING.txt
SET LOG_SUCCESS=%LOG_DIR%\TRICKLE_NPM_INSTALL_SUCCESS.txt
SET LOG_FAILED=%LOG_DIR%\TRICKLE_NPM_INSTALL_FAILED.txt

REM -------------------------
REM MARK START
REM -------------------------
echo NPM INSTALL STARTED > %LOG_RUNNING%

REM -------------------------
REM DELETE LEGACY FILES (non-active dirs)
REM -------------------------
echo Cleaning legacy files...
for %%f in (*.backup *.log *_FIX* *_REPORT* *_DEBUG* *_CHECKLIST* FINAL-FIX-REPORT.md MASTER-DEPLOYMENT-GUIDE.md MASTER-DEVELOPER-REPORT.md SENIOR-DEVELOPER-FINAL-ISSUES-REPORT.md SENIOR-DEVELOPER-TECHNICAL-REPORT-FINAL.md TECHNICAL-REPORT-FOR-SENIOR-DEVELOPER.md VALIDATION-LOG.md) do (
    if exist "%%f" (
        echo Deleting %%f
        del /F /Q "%%f"
    )
)

REM -------------------------
REM CLEAN NODE_MODULES AND LOCK FILE
REM -------------------------
echo Cleaning node_modules and package-lock.json...
if exist node_modules (
    rmdir /S /Q node_modules
)
if exist package-lock.json (
    del /F /Q package-lock.json
)

REM -------------------------
REM NPM INSTALL
REM -------------------------
echo Installing NPM dependencies...
npm install
IF %ERRORLEVEL% EQU 0 (
    echo NPM INSTALL SUCCESS > %LOG_SUCCESS%
    echo NPM installation completed successfully.
) ELSE (
    echo NPM INSTALL FAILED > %LOG_FAILED%
    echo NPM installation failed. Check console for errors.
)

REM -------------------------
REM FINISH
REM -------------------------
echo =======================================
echo TRICKLE CLEAN & REINSTALL FINISHED
echo =======================================
pause
ENDLOCAL
