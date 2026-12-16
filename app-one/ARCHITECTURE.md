# Architecture — App One

## Overview

App One is an independent microfrontend application that consumes shared UI components from the `@micro-fe/shared-ui` design system package. It runs as a standalone React SPA with its own routing, state management, and build pipeline.

## Technology Stack

| Layer | Technology |
|-------|-----------|
| UI Framework | React 19 |
| Build Tool | Vite 6 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Routing | React Router DOM |
| State Management | Zustand |
| Server State | TanStack Query |
| Forms | React Hook Form + Zod |
| UI Components | @micro-fe/shared-ui |

## Architectural Decisions

### Shared Package Consumption
All reusable UI components, layout structures, theme management, and design tokens come from `@micro-fe/shared-ui`. This application does NOT define its own UI primitives.

### Feature-Based Organization
Code is organized by feature domain (`features/dashboard`, `features/settings`), not by technical layer. Each feature folder contains its own pages, components, and logic.

### Providers Architecture
Application-wide providers are composed in `app/providers/app-providers.tsx`:
- `ThemeProvider` — from shared-ui, manages light/dark/system theme
- `QueryClientProvider` — TanStack Query for async state
- `BrowserRouter` — React Router DOM for client-side routing

### State Management
- **UI state** — Zustand stores (`store/`)
- **Server state** — TanStack Query (`services/`)
- **Theme state** — ThemeProvider from shared-ui

### Styling Strategy
- Application imports `@micro-fe/shared-ui/styles` which provides all Tailwind CSS design tokens
- No token duplication — all design tokens are centralized in the shared package
- App-specific styling uses Tailwind utility classes

## Deployment

This application builds to static assets (`dist/`) and can be deployed independently to any static hosting platform.

```bash
npm run build    # Outputs to dist/
```
