# Order Service

A NestJS microservice for managing orders with inter-service communication to Product Service.

## Features

- Full CRUD operations for orders
- REST communication with Product Service
- TypeORM with PostgreSQL database
- Input validation with class-validator
- Swagger API documentation
- Pagination support
- Automatic product details fetching
- Order status management (PENDING, PROCESSING, COMPLETED, CANCELLED)

## Installation

```bash
npm install
```

## Running the Service

**Important:** Make sure Product Service is running first on port 3003.

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The service will run on `http://localhost:3004`

**Note:** All client requests should go through the API Gateway at `http://localhost:3001`

## API Documentation

Swagger documentation is available at: `http://localhost:3004/api`

## API Endpoints

### Orders

- `POST /orders` - Create a new order (fetches product details from Product Service)
- `GET /orders` - Get all orders with product information
- `GET /orders/:id` - Get an order by ID with product details
- `PATCH /orders/:id` - Update order status
- `DELETE /orders/:id` - Delete an order

### Example Request

**Create Order:**

```bash
curl -X POST http://localhost:3001/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "productId": 1,
    "quantity": 2
  }'
```

**Update Order Status:**

```bash
curl -X PATCH http://localhost:3001/orders/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "status": "COMPLETED"
  }'
```

**Get Paginated Orders:**

```bash
curl "http://localhost:3001/orders?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response includes product details:**
```json
{
  "id": 1,
  "productId": 1,
  "quantity": 2,
  "totalPrice": 1999.98,
  "status": "PENDING",
  "createdAt": "2025-11-13T...",
  "product": {
    "id": 1,
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "stock": 48
  }
}
```

## Database Schema

**Order Table:**
- `id` (PK, auto-increment)
- `productId` (foreign reference to Product Service)
- `quantity` (integer)
- `totalPrice` (decimal)
- `status` (enum: PENDING, PROCESSING, COMPLETED, CANCELLED)
- `createdAt` (timestamp)

## Inter-Service Communication

Order Service communicates with Product Service via REST HTTP calls:
- Fetches product details when creating orders
- Validates product availability
- Enriches order responses with product information

## Environment Variables

- `PORT` - Server port (default: 3004)
- `PRODUCT_SERVICE_URL` - Product Service URL (default: http://localhost:3003)
- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 5432)
- `DB_USERNAME` - Database username (default: postgres)
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name (default: ecom)

## Tech Stack

- NestJS 10
- TypeORM
- PostgreSQL
- Axios (for HTTP calls)
- Class Validator
- Swagger/OpenAPI
