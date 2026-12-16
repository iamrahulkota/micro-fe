# @micro-fe/shared-ui — Shared Design System

Centralized, independently maintained design system providing reusable UI components, styling foundations, layouts, utilities, and common frontend functionality for the microfrontend architecture.

## Tech Stack

- **React 19** — UI library
- **TypeScript** — Strict mode
- **Tailwind CSS v4** — CSS-first utility framework
- **shadcn/ui** — Component library foundation
- **Radix UI** — Accessible component primitives
- **Lucide React** — Icon library
- **CVA** — Class Variance Authority for component variants

## Getting Started

```bash
npm install
npm run build
```

## Scripts

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `npm run build`  | Build the package for distribution |
| `npm run dev`    | Build in watch mode                |
| `npm run lint`   | Run ESLint                         |
| `npm run typecheck` | Run TypeScript type checking    |
| `npm run clean`  | Remove dist directory              |

## Package Exports

```ts
// Main entry — all components, hooks, utilities
import { Button, Card, ThemeProvider } from "@micro-fe/shared-ui";

// Styles — must be imported in consuming app's CSS
// @import "@micro-fe/shared-ui/styles";
```

## Consuming This Package

### Installation (local development)

```bash
npm install @micro-fe/shared-ui@file:../shared-design-system
```

### CSS Setup

In your application's `index.css`:

```css
@import "tailwindcss";
@import "@micro-fe/shared-ui/styles";

@custom-variant dark (&:is(.dark *));
```

### Provider Setup

Wrap your app with `ThemeProvider`:

```tsx
import { ThemeProvider } from "@micro-fe/shared-ui";

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="my-app-theme">
      {/* your app */}
    </ThemeProvider>
  );
}
```

## Component Categories

### UI Components (shadcn/ui)
Button, Input, Textarea, Label, Card, Badge, Dialog, Select, Tabs, Tooltip, Checkbox, Switch, RadioGroup, Slider, Progress, Skeleton, Avatar, ScrollArea, Accordion, Alert, AlertDialog, Sheet, Table, Popover, Breadcrumb, Toggle, ToggleGroup, Separator, Collapsible, DropdownMenu, Toaster (Sonner)

### Layout Components
AppLayout, AppHeader, AppSidebar, PageContainer

### Common Components
PageLoader, EmptyState, ErrorState, ConfirmationDialog

### Providers
ThemeProvider (light/dark/system)

### Hooks
useTheme

### Utilities
cn() — Tailwind class merging

## Architecture

This package is built using Vite library mode and outputs:
- `dist/index.js` — ESM bundle with all components
- `dist/index.d.ts` — Rolled-up TypeScript declarations
- `dist/styles/globals.css` — Complete CSS (Tailwind + design tokens)

React and ReactDOM are peer dependencies to avoid duplication in consuming applications.

## Versioning

This package follows [Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking API changes
- **MINOR**: New components or features (backward compatible)
- **PATCH**: Bug fixes
