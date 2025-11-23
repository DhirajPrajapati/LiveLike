# LiveLike - Product Browsing Platform

A customer-facing product browsing and filtering platform built with React, Redux Toolkit, and Material-UI.

## 🚀 Features

- **Category & Product Exploration**: Browse products by categories with a clean, intuitive UI
- **Product Listing**: View products with essential details (name, category, price, image)
- **Price Range Filtering**: Filter products using an interactive slider component
- **Responsive Design**: Mobile-first approach with MUI breakpoints
- **State Management**: Redux Toolkit with Redux Persist for data persistence
- **Modern Architecture**: Clean separation of concerns (Pages → Containers → Components)

## 🛠️ Tech Stack

- **Frontend**: React 19.2.0 with Vite 7.2.4
- **Navigation**: React Router DOM v6.30.1
- **State Management**: Redux Toolkit 2.8.2 + Redux Persist 6.0.0
- **API Integration**: RTK Query (part of Redux Toolkit)
- **UI Library**: MUI (Material-UI) with SX-based styling
- **Forms**: React Hook Form 7.51.0 + Yup 1.3.3
- **Type Checking**: PropTypes (NO TypeScript)

## 📁 Project Structure

```
src/
├── assets/           # Static assets (images, icons)
├── components/       # Reusable UI components (props-based only)
│   ├── common/       # Shared components
│   ├── mui/          # MUI wrapper components
│   ├── layouts/      # Layout components
│   └── product/      # Product-specific components
├── containers/       # Container components (business logic, API, Redux)
├── hooks/            # Custom React hooks
├── pages/            # Page components (minimal, delegate to containers)
├── router/           # Routing configuration
├── store/            # Redux store configuration
│   ├── api/          # RTK Query API definitions
│   ├── parsers/      # API response parsers
│   └── slices/       # Redux slices
├── theme/            # Theme configuration and styling constants
├── utils/            # Utility functions
└── schemas/          # Validation schemas

```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd LiveLike
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api
   VITE_ENCRYPTION_KEY=your-secret-encryption-key
   VITE_APP_NAME=LiveLike
   VITE_APP_VERSION=1.0.0
   VITE_ENV=development
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📚 Architecture Patterns

### Component Hierarchy

```
Page → Container → Components → UI
```

- **Pages**: Route-level components, minimal logic
- **Containers**: Business logic, state management, API calls
- **Components**: Pure UI components, props-based only

### File Naming Conventions

- **JSX Files**: `PascalCase` (e.g., `ProductCardComponent.jsx`)
- **Utility Files**: `kebab-case` with suffixes (e.g., `currency.utils.js`)
- **Redux Files**: `kebab-case` with suffixes (e.g., `product.slice.js`)

### Import Pattern

All imports use absolute paths with `src/` as baseUrl:

```javascript
// ✅ Correct
import { formatCurrency } from 'utils/currency.utils'
import ProductCard from 'components/product/ProductCardComponent'

// ❌ Avoid
import { formatCurrency } from '../../../utils/currency.utils'
```

## 🎨 Styling

- **MUI SX Prop**: All custom styling uses MUI's SX prop
- **Theme**: Centralized theme configuration in `src/theme/`
- **Responsive**: Mobile-first approach with MUI breakpoints

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage

## 📖 Documentation

Detailed documentation is available in the `.cursor/rules/` directory:

- `00-project-overview.mdc` - Project overview and tech stack
- `01-architecture.mdc` - Architecture and project structure
- `02-code-standards.mdc` - Code standards and component development
- `03-state-api.mdc` - State management and API integration
- `04-ui-styling.mdc` - UI styling and design system
- `05-forms-validation.mdc` - Forms and validation
- `06-auth-security.mdc` - Authentication and security
- `07-performance.mdc` - Performance optimization
- `08-testing-quality.mdc` - Testing and quality assurance
- `09-capacitor-mobile.mdc` - Mobile development with Capacitor

## 🔐 Security

- Environment variables for sensitive data
- Input validation and sanitization
- XSS protection
- Secure storage utilities

## 🤝 Contributing

1. Follow the code standards in `.cursor/rules/`
2. Use the workflows in `.cursor/workflows/` for creating new components
3. Write tests for new features
4. Ensure all linter checks pass

## 📝 License

This project is private and confidential.

## 👥 Team

Developed with ❤️ by the LiveLike team

---

For more information, refer to the comprehensive rules and workflows in the `.cursor/` directory.
