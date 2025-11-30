@echo off
echo =======================================
echo   TESTING NPM ACCESS IN CMD
echo =======================================

where npm
echo WHERE EXIT CODE: %ERRORLEVEL%

echo.
echo Trying: npm --version
npm --version
echo NPM EXIT CODE: %ERRORLEVEL%

echo.
echo Press ANY KEY to close...
pause > nul
