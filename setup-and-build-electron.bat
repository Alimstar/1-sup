
@echo off
echo Running update-package-scripts.js to add Electron scripts...
node update-package-scripts.js

if %ERRORLEVEL% NEQ 0 (
  echo Failed to update package.json scripts
  exit /b 1
)

echo Installing dependencies...
npm install

if %ERRORLEVEL% NEQ 0 (
  echo Failed to install dependencies
  exit /b 1
)

echo Running electron:package command...
npm run electron:package

if %ERRORLEVEL% NEQ 0 (
  echo Failed to package Electron application
  exit /b 1
)

echo Done!
exit /b 0
