# Development Guide — App One

## Prerequisites

- Node.js >= 20
- npm >= 10
- Shared design system built locally (`../shared-design-system`)

## Setup

```bash
# 1. Build the shared design system first
cd ../shared-design-system
npm install
npm run build

# 2. Install app dependencies
cd ../app-one
npm install
```

## Development

```bash
npm run dev       # Start dev server at http://localhost:5173
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Run ESLint
npm run typecheck # Run TypeScript type checking
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:3001` |
| `VITE_APP_TITLE` | Application title | `App One` |

## Shared Package Updates

When changes are made to the shared design system:

```bash
cd ../shared-design-system
npm run build

cd ../app-one
npm install   # re-links the updated package
```

## Project Structure

- `src/app/` — Application providers and router configuration
- `src/components/` — App-specific components
- `src/features/` — Feature modules (dashboard, settings)
- `src/layouts/` — Page layout components
- `src/pages/` — Standalone pages (404, etc.)
- `src/services/` — API client and service layer
- `src/hooks/` — Custom React hooks
- `src/store/` — Zustand state management
- `src/types/` — TypeScript type definitions
- `src/utils/` — Utility functions
