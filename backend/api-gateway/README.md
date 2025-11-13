# API Gateway

API Gateway for microservices architecture. Routes requests to the appropriate microservice.

## Port Configuration

- **API Gateway**: Port 3001
- **User Service**: Port 3002
- **Product Service**: Port 3003
- **Order Service**: Port 3004
- **Frontend**: Port 3000

## Installation

```bash
npm install
```

## Running the Gateway

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3001
USER_SERVICE_URL=http://localhost:3002
PRODUCT_SERVICE_URL=http://localhost:3003
ORDER_SERVICE_URL=http://localhost:3004
```

## Routes

The API Gateway forwards requests to the following services:

### User Service (port 3002)
- `GET /users` - List users
- `POST /users` - Create user
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Auth Service (port 3002)
- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh token
- `POST /auth/logout` - User logout

### Product Service (port 3003)
- `GET /products` - List products
- `POST /products` - Create product
- `GET /products/:id` - Get product by ID
- `PATCH /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### Order Service (port 3004)
- `GET /orders` - List orders
- `POST /orders` - Create order
- `GET /orders/:id` - Get order by ID
- `PATCH /orders/:id` - Update order
- `DELETE /orders/:id` - Delete order

## Architecture

The API Gateway uses a simple proxy pattern to forward requests to the appropriate microservice based on the request path.

All requests from the frontend should go through the API Gateway at `http://localhost:3001`.
