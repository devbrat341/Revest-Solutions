# E-Commerce Frontend

A Next.js 14 application with user authentication, product management, and order processing. Built with TypeScript, Tailwind CSS, and React Hook Form.

## Features

- 🔐 User authentication with JWT tokens
- 🎨 Dynamic form generation from JSON configuration
- ✅ Real-time validation with React Hook Form
- 🛍️ Product catalog with CRUD operations
- 📦 Order management with status tracking
- 💾 Token-based authentication persistence
- 📱 Fully responsive design with Tailwind CSS
- 🚀 Built with Next.js 14 App Router
- 🎯 API Gateway integration

## Installation

```bash
npm install
```

## Running the Application

**Important:** Make sure all backend services are running first.

```bash
# Development mode
npm run dev

# Production build
npm run build
npm run start
```

The application will be available at `http://localhost:3000`

## API Integration

The frontend communicates with the backend through the API Gateway at `http://localhost:3001`

### Required Services
- API Gateway (Port 3001)
- User Service (Port 3002)
- Product Service (Port 3003)
- Order Service (Port 3004)

## How It Works

### Dynamic Field Configuration

The form is generated from a JSON configuration in `src/utils/jsonData.ts`:

```typescript
{
  "data": [
    {
      "id": 1,
      "name": "Full Name",
      "fieldType": "TEXT",
      "minLength": 1,
      "maxLength": 100,
      "defaultValue": "John Doe",
      "required": true
    },
    {
      "id": 6,
      "name": "Gender",
      "fieldType": "LIST",
      "defaultValue": "1",
      "required": true,
      "listOfValues1": ["Male", "Female", "Others"]
    }
  ]
}
```

### Supported Field Types

1. **TEXT** - Standard text input
   - Supports `minLength` and `maxLength` validation
   - Required field validation

2. **LIST** - Dropdown select
   - Options from `listOfValues1` array
   - Required field validation

3. **RADIO** - Radio button group
   - Options from `listOfValues1` array
   - Horizontal layout

### Updating Form Fields

To modify the form, edit `src/utils/jsonData.ts`:

1. Add/remove fields in the `data` array
2. Change `fieldType` to switch between input types
3. Update validation rules (`minLength`, `maxLength`, `required`)
4. Modify `listOfValues1` for dropdown/radio options

The UI will automatically update when the configuration changes!

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles with Tailwind
│   │   ├── login/
│   │   │   └── page.tsx        # Login page
│   │   ├── signup/
│   │   │   └── page.tsx        # Signup page
│   │   ├── products/
│   │   │   └── page.tsx        # Products management
│   │   └── orders/
│   │       └── page.tsx        # Orders management
│   ├── components/
│   │   ├── DynamicForm.tsx     # Main form component
│   │   ├── FieldRenderer.tsx   # Individual field renderer
│   │   ├── FormField.tsx       # Form field wrapper
│   │   └── ThemeRegistry.tsx   # Theme provider
│   ├── hooks/
│   │   └── useDynamicForm.ts   # Form logic hook
│   ├── lib/
│   │   └── axios.ts            # Axios instance with interceptors
│   ├── types/
│   │   └── form.types.ts       # TypeScript interfaces
│   └── utils/
│       ├── jsonData.ts         # Form configuration JSON
│       └── signupFormData.ts   # Signup form configuration
├── tailwind.config.ts          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── package.json
```

## Features in Detail

### Authentication
- User signup with dynamic form
- JWT-based login
- Automatic token refresh
- Protected routes
- Logout functionality

### Product Management
- View products with pagination
- Create, update, delete products
- Product cards with enhanced UI
- Stock status indicators
- Real-time price formatting

### Order Management
- Create orders from products
- View orders with product details
- Update order status (PENDING, PROCESSING, COMPLETED, CANCELLED)
- Pagination support
- Order history tracking

### Form Validation
- Required field validation
- Min/max length validation for text inputs
- Real-time error messages
- Form state management with React Hook Form

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Clean, modern UI with gradient background
- Accessible form elements
- Smooth transitions and hover effects

## Customization

### Styling
Modify Tailwind configuration in `tailwind.config.ts` to change colors, spacing, etc.

### Form Layout
Edit `src/components/DynamicForm.tsx` to change the overall form structure.

### Field Rendering
Customize individual field appearance in `src/components/FieldRenderer.tsx`.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form state management
- **Axios** - HTTP client with interceptors
- **JWT** - Token-based authentication
- **LocalStorage API** - Token persistence

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers
