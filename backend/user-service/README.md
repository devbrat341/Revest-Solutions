# User Service

A NestJS microservice for managing users with JWT authentication and REST API.

## Features

- User registration and authentication
- JWT token-based authentication
- Access tokens (1 day expiration)
- Refresh tokens (30 day expiration)
- Password hashing with bcrypt
- TypeORM with PostgreSQL database
- Input validation with class-validator
- Swagger API documentation
- Pagination support
- Email uniqueness validation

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

The service will run on `http://localhost:3002`

**Note:** All client requests should go through the API Gateway at `http://localhost:3001`

## API Documentation

Swagger documentation is available at: `http://localhost:3002/api`

## API Endpoints

### Authentication

- `POST /auth/login` - User login (returns access & refresh tokens)
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user

### Users

- `POST /users` - Create a new user
- `GET /users` - Get all users with pagination
- `GET /users/:id` - Get a user by ID
- `PATCH /users/:id` - Update a user
- `DELETE /users/:id` - Delete a user

### Example Request

**Create User (Signup):**

```bash
curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john.doe@example.com",
    "password": "password123",
    "gender": "MALE"
  }'
```

**Login:**

```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "password123"
  }'
```

**Get Paginated Users:**

```bash
curl "http://localhost:3001/users?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Database Schema

**User Table:**
- `id` (PK, auto-increment)
- `fullName` (varchar)
- `email` (varchar, unique, indexed)
- `password` (varchar, hashed with bcrypt)
- `gender` (enum: MALE, FEMALE, OTHER)
- `refreshToken` (text, nullable)
- `createdAt` (timestamp)
- `updatedAt` (timestamp)

## Security Features

- Password hashing with bcrypt (10 rounds)
- Password excluded from response by default
- JWT token authentication
- Access token expiration: 1 day
- Refresh token expiration: 30 days
- Email uniqueness constraint
- Secure refresh token storage

## Environment Variables

- `PORT` - Server port (default: 3002)
- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 5432)
- `DB_USERNAME` - Database username (default: postgres)
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name (default: ecom)
- `JWT_SECRET` - Secret key for access tokens
- `JWT_REFRESH_SECRET` - Secret key for refresh tokens

## Migration Commands

```bash
# Generate migration from entity changes
npm run migration:generate src/migrations/MigrationName

# Create empty migration
npm run migration:create src/migrations/MigrationName

# Run migrations
npm run migration:run

# Revert last migration
npm run migration:revert
```

## Tech Stack

- NestJS 10
- TypeORM
- PostgreSQL
- Passport JWT
- Bcrypt for password hashing
- Class Validator
- Swagger/OpenAPI

## Authentication Flow

1. User registers with fullName, email, password, gender
2. User logs in with email and password
3. Server returns access token (1d) and refresh token (30d)
4. Client stores tokens in localStorage
5. Client includes access token in Authorization header
6. When access token expires, use refresh token to get new access token
7. Logout invalidates the refresh token
