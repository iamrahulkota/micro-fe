# App Two

A React microfrontend application that consumes the `@micro-fe/shared-ui` shared design system.

## Tech Stack

- React 19
- Vite 6
- TypeScript (strict)
- Tailwind CSS v4
- React Router DOM
- Zustand (state management)
- TanStack Query (data fetching)
- React Hook Form + Zod (form handling and validation)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (port 5174)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint

# Type check
npm run typecheck
```

## Pages

- `/` - Analytics dashboard with stat cards and tabs
- `/users` - User management with table and add user dialog

## Shared Design System

All UI components are imported from `@micro-fe/shared-ui`, which is linked locally via `file:../shared-design-system`. Make sure the shared design system is built before running this app.
