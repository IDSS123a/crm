@echo off
setlocal enabledelayedexpansion

title IDSS CRM - IMPORT CLEANUP (CMD ONLY)
echo ============================================================
echo      IDSS CRM - IMPORT CLEANUP SCRIPT (CMD ONLY)
echo ============================================================
echo.
echo  This script will:
echo  - Search the entire project for .js import references
echo  - Backup every file before editing
echo  - Safely remove .js extensions from import paths
echo  - Generate logs in /reports
echo ============================================================
pause


REM ---------------------------------------------
REM SET PATHS
REM ---------------------------------------------
set ROOT=C:\DAVOR_IDSS\Locker\AI\IDSS Enrollment Campaign CRM\Trickle
set REPORTS=%ROOT%\reports
set FIXLOG=%REPORTS%\import_fix_log.txt
set BACKUP=%REPORTS%\backup_imports

mkdir "%REPORTS%" 2>nul
mkdir "%BACKUP%" 2>nul

type nul > "%FIXLOG%"

echo Paths ready.
pause


REM ---------------------------------------------
REM SEARCH FOR FILES TO FIX
REM ---------------------------------------------
echo Searching for files containing '.js' import references...

type nul > "%REPORTS%\files_to_fix.txt"

for /r "%ROOT%\src" %%F in (*.jsx *.js) do (
    findstr /i ".js\"" "%%F" >nul && echo %%F>>"%REPORTS%\files_to_fix.txt"
    findstr /i ".js'" "%%F" >nul && echo %%F>>"%REPORTS%\files_to_fix.txt"
)

echo File scan complete.
pause


REM ---------------------------------------------
REM APPLY FIXES
REM ---------------------------------------------
echo Applying import path fixes...

for /f "delims=" %%A in (%REPORTS%\files_to_fix.txt) do (
    echo Backing up: %%A
    copy "%%A" "%BACKUP%\%%~nxA" >nul

    echo Fixing: %%A
    (
      for /f "usebackq delims=" %%L in ("%%A") do (
          set "line=%%L"
          set "line=!line:.js'= '!"
          set "line=!line:.js\"= \"!"
          echo !line!
      )
    ) > "%%A.tmp"

    move /Y "%%A.tmp" "%%A" >nul
    echo Fixed: %%A >> "%FIXLOG%"
)

echo Import fixes applied.
pause


REM ---------------------------------------------
REM CREATE SUMMARY
REM ---------------------------------------------
(
echo {
echo   "status": "Import cleanup completed",
echo   "files_scanned": "reports/files_to_fix.txt",
echo   "backup_folder": "reports/backup_imports",
echo   "fix_log": "reports/import_fix_log.txt"
echo }
) > "%REPORTS%\import_cleanup_summary.json"

echo Summary created.
pause

echo ============================================================
echo           IMPORT CLEANUP COMPLETED SUCCESSFULLY
echo ============================================================
pause
exit
