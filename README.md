# E-Commerce Microservices Platform - Project Overview

## 📋 Table of Contents
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Services Overview](#services-overview)
- [Database Schema](#database-schema)
- [Authentication Flow](#authentication-flow)
- [API Endpoints](#api-endpoints)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)

## 🏗️ Architecture

This is a full-stack microservices application following a modern architecture pattern with:

```
┌─────────────┐
│   Frontend  │ (Next.js - Port 3000)
│             │
└──────┬──────┘
       │
       │ HTTP Requests
       │
┌──────▼──────────┐
│  API Gateway    │ (NestJS - Port 3001)
│                 │
└────┬─────┬──────┘
     │     │
     │     └──────────────┐
     │                    │
┌────▼─────┐  ┌──────────▼──┐  ┌─────────────┐
│  User    │  │  Product    │  │   Order     │
│ Service  │  │  Service    │  │  Service    │
│ (3002)   │  │  (3003)     │  │  (3004)     │
└────┬─────┘  └──────┬──────┘  └──────┬──────┘
     │               │                 │
     │               │                 │
     └───────────────┴─────────────────┘
                     │
            ┌────────▼────────┐
            │   PostgreSQL    │
            │   Database      │
            │   (Port 5432)   │
            └─────────────────┘
```

### Architecture Principles
- **API Gateway Pattern**: Single entry point for all client requests
- **Microservices**: Independent, loosely-coupled services
- **Inter-Service Communication**: REST APIs for service-to-service calls
- **Shared Database**: PostgreSQL database with separate schemas
- **Stateless Authentication**: JWT tokens with refresh mechanism

## 🛠️ Technology Stack

### Backend
| Service | Framework | Database | Port |
|---------|-----------|----------|------|
| API Gateway | NestJS 10 | - | 3001 |
| User Service | NestJS 10 | PostgreSQL 15 | 3002 |
| Product Service | NestJS 10 | PostgreSQL 15 | 3003 |
| Order Service | NestJS 10 | PostgreSQL 15 | 3004 |

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form
- **HTTP Client**: Axios
- **Port**: 3000

### Database
- **RDBMS**: PostgreSQL 15
- **ORM**: TypeORM
- **Migrations**: Automated migration system
- **Container**: Docker (postgres-ecom)

### Security & Authentication
- **JWT**: Access tokens (1 day) & Refresh tokens (30 days)
- **Password Hashing**: bcrypt (10 rounds)
- **Token Storage**: LocalStorage (frontend), Database (refresh tokens)

## 🔧 Services Overview

### 1. API Gateway (Port 3001)
**Purpose**: Central routing and request forwarding

**Responsibilities**:
- Route requests to appropriate microservices
- Query parameter type conversion
- Request/response proxying
- Single entry point for frontend

**Key Files**:
- `src/proxy.controller.ts` - Route definitions
- `src/proxy.service.ts` - Request forwarding logic

### 2. User Service (Port 3002)
**Purpose**: User management and authentication

**Responsibilities**:
- User registration (signup)
- JWT authentication (login)
- Token refresh mechanism
- User CRUD operations
- Password hashing and validation

**Key Features**:
- Access token: 1 day expiration
- Refresh token: 30 day expiration
- Secure password storage
- Email uniqueness validation

**Key Files**:
- `src/entities/user.entity.ts` - User data model
- `src/auth/auth.service.ts` - Authentication logic
- `src/users/users.service.ts` - User management

### 3. Product Service (Port 3003)
**Purpose**: Product catalog management

**Responsibilities**:
- Product CRUD operations
- Inventory tracking
- Price management
- Product search and pagination

**Key Features**:
- Stock level tracking
- Price validation
- Pagination support
- Product search

**Key Files**:
- `src/entities/product.entity.ts` - Product data model
- `src/products/products.service.ts` - Business logic

### 4. Order Service (Port 3004)
**Purpose**: Order processing and management

**Responsibilities**:
- Order creation
- Order status management
- Product integration
- Order history tracking

**Key Features**:
- Inter-service communication with Product Service
- Status workflow (PENDING → PROCESSING → COMPLETED/CANCELLED)
- Automatic total price calculation
- Order pagination

**Key Files**:
- `src/entities/order.entity.ts` - Order data model
- `src/orders/orders.service.ts` - Business logic
- `src/services/product-client.service.ts` - Product Service client

### 5. Frontend (Port 3000)
**Purpose**: User interface and client application

**Responsibilities**:
- User authentication UI
- Product management interface
- Order management interface
- API Gateway communication

**Key Features**:
- Dynamic form generation
- JWT token management
- Automatic token refresh
- Responsive design
- Real-time validation

**Key Pages**:
- `/login` - User authentication
- `/signup` - User registration
- `/products` - Product catalog
- `/orders` - Order management

## 💾 Database Schema

### User Table
```sql
CREATE TABLE user (
    id SERIAL PRIMARY KEY,
    fullName VARCHAR NOT NULL,
    email VARCHAR UNIQUE NOT NULL,
    password VARCHAR NOT NULL,
    gender ENUM('MALE', 'FEMALE', 'OTHER') NOT NULL,
    refreshToken TEXT,
    createdAt TIMESTAMP DEFAULT NOW(),
    updatedAt TIMESTAMP DEFAULT NOW()
);
```

### Product Table
```sql
CREATE TABLE product (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    createdAt TIMESTAMP DEFAULT NOW(),
    updatedAt TIMESTAMP DEFAULT NOW()
);
```

### Order Table
```sql
CREATE TABLE order (
    id SERIAL PRIMARY KEY,
    productId INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    totalPrice DECIMAL(10,2) NOT NULL,
    status ENUM('PENDING', 'PROCESSING', 'COMPLETED', 'CANCELLED') DEFAULT 'PENDING',
    createdAt TIMESTAMP DEFAULT NOW()
);
```

## 🔐 Authentication Flow

### Registration (Signup)
1. User submits: `fullName`, `email`, `password`, `gender`
2. Backend validates input
3. Password is hashed with bcrypt
4. User record created in database
5. Success response returned

### Login
1. User submits: `email`, `password`
2. Backend validates credentials
3. Password verified using bcrypt
4. Generate access token (1 day expiration)
5. Generate refresh token (30 day expiration)
6. Store refresh token in database
7. Return both tokens to client
8. Client stores tokens in localStorage

### Token Refresh
1. Access token expires
2. Client sends refresh token to `/auth/refresh`
3. Backend validates refresh token
4. Generate new access token
5. Return new access token
6. Client updates token in localStorage

### Protected Routes
1. Client includes access token in Authorization header
2. Backend validates token using JWT strategy
3. Extract user info from token payload
4. Allow/deny request based on validation

## 🌐 API Endpoints

### Authentication
```
POST   /auth/login      - User login
POST   /auth/refresh    - Refresh access token
POST   /auth/logout     - User logout
```

### Users
```
POST   /users           - Create user (signup)
GET    /users           - List users (paginated)
GET    /users/:id       - Get user by ID
PATCH  /users/:id       - Update user
DELETE /users/:id       - Delete user
```

### Products
```
POST   /products        - Create product
GET    /products        - List products (paginated)
GET    /products/:id    - Get product by ID
PATCH  /products/:id    - Update product
DELETE /products/:id    - Delete product
```

### Orders
```
POST   /orders          - Create order
GET    /orders          - List orders (paginated)
GET    /orders/:id      - Get order by ID
PATCH  /orders/:id      - Update order status
DELETE /orders/:id      - Delete order
```

**Note**: All endpoints are accessed through API Gateway at `http://localhost:3001`

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- PostgreSQL 15 (Docker recommended)
- npm or yarn

### Quick Start

1. **Clone the repository**
```bash
cd c:\Users\Dev\Desktop\Revest-Solutions
```

2. **Setup PostgreSQL Database**
```bash
docker run --name postgres-ecom \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=ecom \
  -p 5432:5432 -d postgres:15
```

3. **Install all dependencies**
```bash
npm run install:all
```

4. **Start all services**
```bash
./start-all.bat
```

5. **Access the application**
- Frontend: http://localhost:3000
- API Gateway: http://localhost:3001
- Swagger Docs: http://localhost:300X/api (for each service)

## 📝 Development Workflow

### Starting Services

**Option 1: All at once**
```bash
./start-all.bat
```

**Option 2: Individual services**
```bash
# API Gateway
cd backend/api-gateway && npm run start:dev

# User Service
cd backend/user-service && npm run start:dev

# Product Service
cd backend/product-service && npm run start:dev

# Order Service
cd backend/order-service && npm run start:dev

# Frontend
cd frontend && npm run dev
```

### Creating Migrations

```bash
# Navigate to service directory
cd backend/user-service

# Generate migration from entity changes
npm run migration:generate src/migrations/MigrationName

# Run migrations
npm run migration:run
```

### Testing Endpoints

Use the Swagger UI available at each service:
- User Service: http://localhost:3002/api
- Product Service: http://localhost:3003/api
- Order Service: http://localhost:3004/api

Or use the frontend interface at http://localhost:3000

### Making Changes

1. **Backend Changes**:
   - Modify entity in `src/entities/`
   - Update DTOs in `src/dto/`
   - Update service logic in `src/*/service.ts`
   - Update controllers in `src/*/controller.ts`
   - Generate and run migrations if needed

2. **Frontend Changes**:
   - Components in `src/components/`
   - Pages in `src/app/`
   - API calls in page components
   - Styles with Tailwind CSS classes

3. **API Gateway Changes**:
   - Add/modify routes in `src/proxy.controller.ts`
   - Update forwarding logic in `src/proxy.service.ts`

## 📊 Project Statistics

- **Total Services**: 5 (1 Gateway + 3 Microservices + 1 Frontend)
- **Total Endpoints**: 18+ REST endpoints
- **Database Tables**: 3 (Users, Products, Orders)
- **Lines of Code**: ~5000+ (estimated)
- **Languages**: TypeScript (100%)

## 🔄 Data Flow Example

### Creating an Order

1. User clicks "Create Order" on frontend
2. Frontend sends POST to `http://localhost:3001/orders`
3. API Gateway routes to Order Service (port 3004)
4. Order Service validates request
5. Order Service calls Product Service to get product details
6. Order Service calculates total price
7. Order Service saves order to database
8. Response flows back: Order Service → API Gateway → Frontend
9. Frontend updates UI with new order

## 🎯 Key Features

✅ Microservices architecture with API Gateway
✅ JWT authentication with refresh tokens
✅ Password hashing and security
✅ Database migrations
✅ Pagination support
✅ Input validation
✅ Swagger API documentation
✅ Inter-service communication
✅ Responsive UI design
✅ Dynamic form generation
✅ Real-time validation
✅ Token refresh interceptor
✅ Protected routes
✅ CRUD operations for all entities

## 📚 Additional Documentation

- [Main README](./README.md) - Setup and quick start guide
- [API Gateway README](./backend/api-gateway/README.md)
- [User Service README](./backend/user-service/README.md)
- [Product Service README](./backend/product-service/README.md)
- [Order Service README](./backend/order-service/README.md)
- [Frontend README](./frontend/README.md)

## 🤝 Contributing

When adding new features:
1. Create feature branch
2. Implement changes in appropriate service
3. Update DTOs and validation
4. Update API Gateway routes if needed
5. Update frontend components
6. Test all affected endpoints
7. Update relevant README files
8. Create pull request

## 📄 License

MIT License - See individual service READMEs for details
