j@echo off
title Sentiment Analyzer - Frontend + Backend Launcher

echo ===============================
echo   Starting Sentiment Analyzer...
echo ===============================

:: Start FastAPI backend
echo Starting backend...
cd /d D:\project\backend
start cmd /k "python -m uvicorn main:app --reload"


:: Start React frontend
echo Starting frontend...
cd /d D:\project\frontend

start cmd /k "npm start"

echo Both backend and frontend are launching...
pause
