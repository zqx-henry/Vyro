@echo off
rem ==============================================================
rem  VYRO Store - inicia o site em http://localhost:3000 (Windows)
rem  Basta dar dois cliques neste arquivo.
rem ==============================================================
chcp 65001 >nul
title VYRO Store - localhost
cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel%==0 (
  echo Iniciando a VYRO Store com Node.js...
  node server\server.js --abrir
  pause
  exit /b
)

where python >nul 2>nul
if %errorlevel%==0 (
  echo Node.js nao encontrado. Usando o servidor do Python...
  echo.
  echo   Abra no navegador: http://localhost:3000
  echo   Para desligar, feche esta janela.
  echo.
  start "" cmd /c "timeout /t 2 >nul & start http://localhost:3000"
  python -m http.server 3000
  pause
  exit /b
)

echo Node.js e Python nao encontrados. Abrindo o site direto pelo arquivo...
start "" "%~dp0index.html"
