# Grab Lite MVP - Micro Frontend Architecture

A modern micro frontend application built with **NX Monorepo** and **Module Federation** for scalable ride-hailing services.

## 🏗️ Architecture Overview

This project implements a **micro frontend architecture** using:

- **NX Monorepo** for project management
- **Module Federation** for runtime code sharing
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for fast development and building

### 📱 Applications

| App         | Port | Description             | Role                                   |
| ----------- | ---- | ----------------------- | -------------------------------------- |
| **Shell**   | 4200 | Main host application   | Navigation, routing, shared components |
| **Booking** | 4201 | Ride booking service    | Vehicle selection, fare calculation    |
| **Profile** | 4202 | User profile management | User info, trip history, settings      |

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+
- **pnpm** 8+ (recommended package manager)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd fe-boilerplate-react-nx

# Install dependencies
pnpm install

# Start all applications
pnpm dev:all
```

### Development URLs

- **Shell App**: http://localhost:4200
- **Booking App**: http://localhost:4201
- **Profile App**: http://localhost:4202

## 📁 Project Structure

```
fe-boilerplate-react-nx/
├── shell/                    # Host application (Shell)
│   ├── src/
│   │   ├── components/       # Shared UI components
│   │   ├── pages/           # Core pages (Home, Login)
│   │   ├── hooks/           # Custom hooks
│   │   ├── stores/          # Zustand stores
│   │   └── main.tsx        # App entry point
│   └── vite.config.ts      # Module Federation host config
├── booking/                 # Remote application (Booking)
│   ├── src/
│   │   ├── components/      # Booking-specific components
│   │   ├── pages/          # BookingPage
│   │   └── app/            # Module Federation entry
│   └── vite.config.ts      # Module Federation remote config
├── profile/                 # Remote application (Profile)
│   ├── src/
│   │   ├── components/      # Profile-specific components
│   │   ├── pages/          # ProfilePage
│   │   └── app/            # Module Federation entry
│   └── vite.config.ts      # Module Federation remote config
├── types/                   # Global TypeScript declarations
├── tailwind.config.ts      # Global Tailwind configuration
└── package.json            # Root dependencies and scripts
```

## 🛠️ Available Scripts

### Development

```bash
# Start all applications
pnpm dev:all

# Start individual applications
pnpm dev:shell      # Shell app only
pnpm dev:booking    # Booking app only
pnpm dev:profile    # Profile app only
```

### Building

```bash
# Build all applications
pnpm build

# Build individual applications
pnpm build:shell    # Build shell app
pnpm build:booking  # Build booking app
pnpm build:profile  # Build profile app
```

### Code Quality

```bash
# Lint all applications
pnpm lint

# Type checking
pnpm type-check

# Format code
pnpm format
```

### NX Commands

```bash
# View project graph
pnpm graph

# Run affected commands
pnpm affected:build
pnpm affected:lint

# Reset NX cache
pnpm clean
```

## 🎯 Module Federation

### How It Works

1. **Shell App** (Host) loads remote applications at runtime
2. **Booking/Profile Apps** (Remotes) expose components via Module Federation
3. **Shared Dependencies** (React, React Router) are loaded as singletons
4. **Navigation** happens through the shell app's routing system

### Configuration

**Shell App (Host)**:

```typescript
federation({
  name: 'shell',
  remotes: {
    booking: 'http://localhost:4201/',
    profile: 'http://localhost:4202/',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
    'react-router-dom': { singleton: true },
  },
});
```

**Remote Apps**:

```typescript
federation({
  name: 'booking', // or 'profile'
  exposes: {
    './BookingApp': './booking/src/app/app.tsx',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
    'react-router-dom': { singleton: true },
  },
});
```

## 🎨 UI Components

### Shared Components (Shell App)

- **Button**: Reusable button component with variants
- **Input**: Form input component with validation
- **Layout**: Main layout with navigation
- **ProtectedRoute**: Authentication guard
- **QueryProvider**: React Query setup

### App-Specific Components

**Booking App**:

- **BookingCard**: Ride option display
- **BookingForm**: Ride booking form
- **DriverCard**: Driver information

**Profile App**:

- **ProfileCard**: User profile display
- **UserInfoCard**: User information
- **StatsCard**: User statistics
- **PaymentMethodCard**: Payment methods

## 🔧 Technology Stack

### Core Technologies

- **React 18.3.1** - UI library
- **TypeScript 5.5.4** - Type safety
- **Vite 7.0.0** - Build tool and dev server
- **NX 21.6.5** - Monorepo management

### Styling & UI

- **Tailwind CSS 3.4.13** - Utility-first CSS
- **Lucide React** - Icon library
- **React Hot Toast** - Notifications

### State Management & Data

- **Zustand 4.5.2** - State management
- **React Query 5.59.0** - Server state management
- **React Hook Form 7.53.0** - Form handling
- **Zod 3.23.8** - Schema validation

### Routing & Navigation

- **React Router DOM 6.29.0** - Client-side routing
- **Module Federation** - Micro frontend integration

## 🚦 Development Workflow

### Adding New Features

1. **Identify Target App**: Determine which micro frontend needs the feature
2. **Create Components**: Add components to the appropriate app
3. **Update Navigation**: Modify shell app routing if needed
4. **Test Integration**: Ensure Module Federation works correctly

### Code Organization

- **Shell App**: Core functionality, shared components, navigation
- **Remote Apps**: Feature-specific components and pages
- **Shared Types**: Global TypeScript declarations
- **Global Config**: Tailwind, ESLint, TypeScript configurations

## 🔍 Troubleshooting

### Common Issues

**Module Federation Errors**:

- Ensure all apps are running on correct ports
- Check `vite.config.ts` federation configuration
- Verify shared dependencies are properly configured

**TypeScript Errors**:

- Run `pnpm type-check` to identify issues
- Check `tsconfig.app.json` includes for each app
- Verify global type declarations in `types/` folder

**Styling Issues**:

- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.ts` content paths
- Verify CSS imports in each app

### Debug Commands

```bash
# Check running processes
lsof -i :4200,4201,4202

# View NX project graph
pnpm graph

# Check TypeScript compilation
pnpm type-check

# Reset everything
pnpm clean && pnpm install
```

## 📚 Learning Resources

- [NX Documentation](https://nx.dev/)
- [Module Federation Guide](https://module-federation.github.io/)
- [React 18 Features](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite Documentation](https://vitejs.dev/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly across all apps
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ using NX Monorepo and Module Federation**
