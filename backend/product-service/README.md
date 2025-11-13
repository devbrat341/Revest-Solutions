# Product Service

A NestJS microservice for managing products with REST API.

## Features

- Full CRUD operations for products
- TypeORM with PostgreSQL database
- Input validation with class-validator
- Swagger API documentation
- Pagination support
- CORS enabled for cross-origin requests

## Installation

```bash
npm install
```

## Running the Service

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The service will run on `http://localhost:3003`

**Note:** All client requests should go through the API Gateway at `http://localhost:3001`

## API Documentation

Swagger documentation is available at: `http://localhost:3003/api`

## API Endpoints

### Products

- `POST /products` - Create a new product
- `GET /products` - Get all products
- `GET /products/:id` - Get a product by ID
- `PATCH /products/:id` - Update a product
- `DELETE /products/:id` - Delete a product

### Example Request

**Create Product:**

```bash
curl -X POST http://localhost:3001/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "stock": 50
  }'
```

**Get Paginated Products:**

```bash
curl "http://localhost:3001/products?page=1&limit=10"
```

## Database Schema

**Product Table:**
- `id` (PK, auto-increment)
- `name` (varchar, max 100)
- `description` (text)
- `price` (decimal)
- `stock` (integer)
- `createdAt` (timestamp)
- `updatedAt` (timestamp)

## Environment Variables

- `PORT` - Server port (default: 3003)
- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 5432)
- `DB_USERNAME` - Database username (default: postgres)
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name (default: ecom)

## Tech Stack

- NestJS 10
- TypeORM
- PostgreSQL
- Class Validator
- Swagger/OpenAPI
