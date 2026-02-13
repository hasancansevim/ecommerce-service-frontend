# 🛍️ E-Commerce Frontend

A modern, professional e-commerce frontend built with Angular 20, featuring a clean architecture, beautiful UI/UX, and fake data services for development.

## 🏗️ Architecture

This project follows **Feature-Based Architecture** with clear separation of concerns:

```
src/
├── app/
│   ├── core/                    # Core services, models, and utilities
│   │   ├── models/              # TypeScript interfaces/models
│   │   └── services/            # Business logic services (fake data)
│   ├── shared/                   # Shared components and layouts
│   │   ├── components/          # Reusable UI components
│   │   └── layouts/             # Layout components
│   └── features/                 # Feature modules
│       ├── home/                 # Home page
│       ├── products/             # Product listing & search
│       ├── product-detail/        # Product detail page
│       ├── cart/                  # Shopping cart
│       ├── checkout/              # Checkout process
│       └── auth/                  # Authentication (login/register)
```

## ✨ Features

- 🎨 **Modern UI/UX** - Professional, responsive design
- 🏗️ **Clean Architecture** - Feature-based structure
- 🛒 **Shopping Cart** - Add, update, remove items
- 🔍 **Product Search** - Search and filter products
- 👤 **User Authentication** - Login and registration (fake)
- 📱 **Responsive Design** - Mobile-first approach
- ⚡ **Performance** - Optimized with lazy loading
- 🎯 **Type Safety** - Full TypeScript support

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Angular CLI 20+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The application will be available at `http://localhost:4200`

## 📦 Fake Data Services

All services use fake data for development:

- **ProductService** - Product listing, search, categories
- **CartService** - Shopping cart operations
- **AuthService** - User authentication (accepts any credentials)
- **OrderService** - Order creation and management

## 🎨 Design System

### Colors
- Primary: `#6366f1` (Indigo)
- Accent: `#ef4444` (Red)
- Text Primary: `#1f2937` (Gray-800)
- Text Secondary: `#6b7280` (Gray-500)

### Components
- Header with search, navigation, cart, and user menu
- Footer with links and social media
- Product cards with discount badges
- Loading states
- Empty states
- Form inputs with validation

## 📱 Pages

- **Home** (`/`) - Hero section, categories, featured products
- **Products** (`/products`) - Product listing with filters
- **Product Detail** (`/products/:id`) - Product details and add to cart
- **Cart** (`/cart`) - Shopping cart management
- **Checkout** (`/checkout`) - Order placement form
- **Login** (`/auth/login`) - User login
- **Register** (`/auth/register`) - User registration

## 🔧 Development

### Adding New Features

1. Create feature folder in `src/app/features/`
2. Create components with standalone architecture
3. Add routes in `src/app/app.routes.ts`
4. Use shared components from `src/app/shared/`

### Styling

- Global styles: `src/styles.scss`
- Component styles: Component-specific `.scss` files
- CSS Variables: Defined in `:root` in `styles.scss`

## 🎯 Next Steps

To connect to your Go backend:

1. Replace fake services in `src/app/core/services/` with HTTP calls
2. Update models to match backend API responses
3. Add HTTP interceptors for authentication
4. Configure API base URL in environment files

## 📄 License

MIT License

---

Built with ❤️ using Angular 20
