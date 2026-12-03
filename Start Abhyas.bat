@echo off
title Abhyas
cd /d "%~dp0"
echo.
echo  Starting Abhyas...  (keep this window open while using the app)
echo.

rem If Abhyas is already running, just open it.
powershell -NoProfile -Command "try { Invoke-WebRequest http://localhost:4173 -UseBasicParsing -TimeoutSec 2 | Out-Null; exit 0 } catch { exit 1 }"
if not errorlevel 1 (
  start "" http://localhost:4173
  exit /b 0
)

if not exist node_modules (
  echo  First run: installing, please wait...
  call npm install
)
call npm run build
if errorlevel 1 (
  echo.
  echo  Something went wrong while building. Please ask Claude for help.
  pause
  exit /b 1
)

rem Open the browser only once the app is ready.
start "" /min powershell -NoProfile -WindowStyle Hidden -Command "for ($i = 0; $i -lt 120; $i++) { try { Invoke-WebRequest http://localhost:4173 -UseBasicParsing -TimeoutSec 1 | Out-Null; Start-Process 'http://localhost:4173'; break } catch { Start-Sleep -Milliseconds 500 } }"

echo.
echo  Abhyas is running at:  http://localhost:4173
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "(Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias 'Wi-Fi' -ErrorAction SilentlyContinue).IPAddress"`) do set LANIP=%%i
if defined LANIP echo  On the tablet (same Wi-Fi):  http://%LANIP%:4173
echo  (Close this window to stop it.)
echo.
call npx vite preview --port 4173 --strictPort --host
