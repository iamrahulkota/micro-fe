# Contributing to the Shared Design System

## Development Setup

```bash
git clone <repository-url>
cd shared-design-system
npm install
npm run dev  # starts build in watch mode
```

## Adding a New Component

1. Create the component file in the appropriate directory:
   - `src/components/ui/` — shadcn/ui primitives
   - `src/components/common/` — higher-level reusable components
   - `src/components/layout/` — layout components

2. Follow the existing component patterns:
   - Use `cn()` for class merging
   - Add `data-slot` attributes for styling hooks
   - Accept `className` and spread remaining props
   - Use `React.ComponentProps<>` for prop types

3. Export from `src/index.ts`

4. Document usage in `docs/COMPONENTS.md`

## Component Guidelines

- All components must be fully typed with TypeScript
- Use CVA (Class Variance Authority) for variant-based styling
- Components must support light and dark themes
- Follow accessibility standards (ARIA attributes, keyboard navigation)
- Use Radix UI primitives where applicable
- Do not add application-specific logic

## Code Style

- Use function declarations (not arrow functions) for components
- Props interfaces use `React.ComponentProps<>` pattern
- Use `data-slot` attributes on root elements
- Tailwind classes only — no inline styles

## Build and Test

```bash
npm run build       # Build package
npm run typecheck   # Type checking
npm run lint        # Lint
```

## Publishing a New Version

1. Update the version in `package.json` following semver
2. Build the package: `npm run build`
3. Verify the dist output
4. Publish: `npm publish` (or use your package registry)

## File Naming

- Component files: `kebab-case.tsx`
- Utility files: `kebab-case.ts`
- Type files: `kebab-case.ts`
