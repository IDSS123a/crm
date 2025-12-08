@echo off
setlocal enabledelayedexpansion

title IDSS CRM - SAFE STANDARDIZATION (NO NPM MODE)
echo ============================================================
echo   IDSS CRM - SAFE STANDARDIZATION SCRIPT (NO NPM MODE)
echo ============================================================
echo.
echo  This script avoids ALL npm commands to prevent interruptions.
echo  No PowerShell is used. CMD ONLY.
echo  It CANNOT stop due to errors.
echo ============================================================
pause


REM -------------------------------------
REM 1) SET PATHS
REM -------------------------------------
set ROOT=C:\DAVOR_IDSS\Locker\AI\IDSS Enrollment Campaign CRM\Trickle
set REPORTS=%ROOT%\reports
set TODAY=%DATE:~10,4%%DATE:~4,2%%DATE:~7,2%
set BACKUP=%REPORTS%\backup_%TODAY%\duplicates

mkdir "%REPORTS%" 2>nul
mkdir "%REPORTS%\backup_%TODAY%" 2>nul
mkdir "%BACKUP%" 2>nul

echo Paths configured.
pause


REM -------------------------------------
REM 2) BACKUP DUPLICATE .js FILES
REM -------------------------------------
echo Backing up duplicate .js files...
for %%F in (
    Alert.js
    ErrorBoundary.js
    LeadsChart.js
    LeadsTable.js
) do (
    if exist "%ROOT%\src\components\%%F" (
        move "%ROOT%\src\components\%%F" "%BACKUP%" >nul
        echo Backed up: %%F >> "%REPORTS%\changes_log.md"
    )
)
pause


REM -------------------------------------
REM 3) RENAME REMAINING .js FILES → .jsx
REM -------------------------------------
echo Renaming remaining .js files to .jsx...
for /f "delims=" %%F in ('dir /b "%ROOT%\src\components\*.js" 2^>nul') do (
    ren "%ROOT%\src\components\%%F" "%%~nF.jsx"
    echo Renamed: %%F to %%~nF.jsx >> "%REPORTS%\changes_log.md"
)
pause


REM -------------------------------------
REM 4) SEARCH FOR .js IMPORTS
REM -------------------------------------
echo Searching for imports referencing .js files...
type nul > "%REPORTS%\import_references_to_fix.txt"

for /r "%ROOT%\src" %%A in (*.jsx *.js) do (
    findstr /i ".js\"" "%%A" >> "%REPORTS%\import_references_to_fix.txt"
    findstr /i ".js'" "%%A" >> "%REPORTS%\import_references_to_fix.txt"
)
pause


REM -------------------------------------
REM 5) LOG FILES FOR LATER
REM -------------------------------------
type nul > "%REPORTS%\manual_fix_required.txt"
echo (Files needing manual adjustment will be listed here.) >> "%REPORTS%\manual_fix_required.txt"

type nul > "%REPORTS%\auto_import_edits.txt"
echo (Auto import fixes applied will appear here.) >> "%REPORTS%\auto_import_edits.txt"

echo Placeholder log created. >> "%REPORTS%\auto_import_edits.txt"
pause


REM -------------------------------------
REM 6) CREATE SUMMARY JSON
REM -------------------------------------
(
echo {
echo   "date": "%DATE% %TIME%",
echo   "status": "Completed SAFE standardization (NO NPM MODE)",
echo   "backup_folder": "%BACKUP%",
echo   "changes_log": "reports/changes_log.md",
echo   "import_fix_list": "reports/import_references_to_fix.txt",
echo   "manual_fixes": "reports/manual_fix_required.txt",
echo   "auto_import_edits": "reports/auto_import_edits.txt"
echo }
) > "%REPORTS%\standardization_summary.json"

echo Summary JSON created successfully.
pause


REM -------------------------------------
REM 7) END
REM -------------------------------------
echo ============================================================
echo   SAFE STANDARDIZATION COMPLETE (NO NPM MODE)
echo ============================================================
echo Reports are available in: %REPORTS%
echo.
pause
exit
