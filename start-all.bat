@echo off
echo Starting all microservices...

REM Start API Gateway
echo Starting API Gateway on port 3001...
start "API Gateway" cmd /k "cd backend\api-gateway && npm run start:dev"

REM Wait a bit
timeout /t 2 /nobreak >nul

REM Start User Service
echo Starting User Service on port 3002...
start "User Service" cmd /k "cd backend\user-service && npm run start:dev"

REM Start Product Service
echo Starting Product Service on port 3003...
start "Product Service" cmd /k "cd backend\product-service && npm run start:dev"

REM Start Order Service
echo Starting Order Service on port 3004...
start "Order Service" cmd /k "cd backend\order-service && npm run start:dev"

REM Wait a bit for backend services
timeout /t 3 /nobreak >nul

REM Start Frontend
echo Starting Frontend on port 3000...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo All services are starting...
echo API Gateway: http://localhost:3001
echo User Service: http://localhost:3002
echo Product Service: http://localhost:3003
echo Order Service: http://localhost:3004
echo Frontend: http://localhost:3000
echo.
echo Close all terminal windows to stop the services
pause
