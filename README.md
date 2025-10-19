# Grab Lite MVP

A clean, modern React application built with Vite, TypeScript, and Tailwind CSS.

## Features

- 🚀 **Modern Stack**: React 18, TypeScript, Vite
- 🎨 **Styling**: Tailwind CSS with custom design system
- 🔐 **Authentication**: Zustand-based auth store with persistence
- 📱 **Responsive**: Mobile-first design with bottom navigation
- 🧩 **Components**: Reusable UI components with variants
- 📝 **Forms**: React Hook Form with Zod validation
- 🔄 **State Management**: Zustand for global state
- 🌐 **Routing**: React Router v6 with protected routes

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Lucide React icons
- **State**: Zustand, React Query
- **Forms**: React Hook Form, Zod
- **Routing**: React Router v6
- **Build**: Vite, PostCSS, Autoprefixer

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

### Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Biome
- `pnpm type-check` - Run TypeScript type checking

## Project Structure

```
apps/
  web/                    # Main web application
    src/
      components/         # Reusable UI components
      pages/             # Page components
      stores/            # Zustand stores
      styles.css         # Global styles
    package.json         # Web app dependencies
    vite.config.ts       # Vite configuration
    tsconfig.json        # TypeScript config

package.json             # Root package.json
tailwind.config.ts       # Tailwind configuration
postcss.config.js        # PostCSS configuration
tsconfig.base.json       # Base TypeScript config
```

## Features Overview

### Authentication

- Login/logout functionality
- Protected routes
- Persistent auth state
- Form validation with Zod

### UI Components

- Button with variants (primary, secondary, outline, destructive)
- Input with label, error, and helper text
- Responsive design
- Loading states

### Pages

- **Login**: Authentication form
- **Home**: Dashboard with quick actions
- **Booking**: Ride booking interface
- **Profile**: User profile and settings

### Navigation

- Bottom navigation bar
- Active state indicators
- Responsive design

## Development

The project uses a monorepo structure with pnpm workspaces. The main application is in `apps/web/`.

### Adding New Components

1. Create component in `apps/web/src/components/`
2. Export from component file
3. Import and use in pages

### Adding New Pages

1. Create page in `apps/web/src/pages/`
2. Add route in `main.tsx`
3. Add navigation item in `Layout.tsx`

### Styling

- Use Tailwind CSS classes
- Follow mobile-first approach
- Use design tokens from Tailwind config
- Keep components responsive

## Build & Deploy

```bash
# Build for production
pnpm build

# The built files will be in apps/web/dist/
```

## License

MIT
