# Design Tokens

The design system uses CSS custom properties (CSS variables) as design tokens, integrated with Tailwind CSS v4's theme system.

## Color System

All colors use the OKLCH color space for perceptual uniformity.

### Semantic Colors

| Token | Light Mode | Usage |
|-------|-----------|-------|
| `--background` | `oklch(1 0 0)` | Page background |
| `--foreground` | `oklch(0.145 0.014 285.82)` | Primary text |
| `--card` | `oklch(1 0 0)` | Card backgrounds |
| `--card-foreground` | `oklch(0.145 0.014 285.82)` | Card text |
| `--popover` | `oklch(1 0 0)` | Popover backgrounds |
| `--popover-foreground` | `oklch(0.145 0.014 285.82)` | Popover text |
| `--primary` | `oklch(0.205 0.013 285.82)` | Primary actions, links |
| `--primary-foreground` | `oklch(0.985 0 0)` | Text on primary |
| `--secondary` | `oklch(0.97 0.001 286.38)` | Secondary surfaces |
| `--secondary-foreground` | `oklch(0.205 0.013 285.82)` | Text on secondary |
| `--muted` | `oklch(0.97 0.001 286.38)` | Muted backgrounds |
| `--muted-foreground` | `oklch(0.556 0.014 285.82)` | Muted text |
| `--accent` | `oklch(0.97 0.001 286.38)` | Accent surfaces |
| `--accent-foreground` | `oklch(0.205 0.013 285.82)` | Text on accent |
| `--destructive` | `oklch(0.577 0.245 27.33)` | Destructive actions |
| `--border` | `oklch(0.922 0.004 286.32)` | Borders |
| `--input` | `oklch(0.922 0.004 286.32)` | Input borders |
| `--ring` | `oklch(0.708 0.028 285.82)` | Focus rings |

### Chart Colors

| Token | Usage |
|-------|-------|
| `--chart-1` through `--chart-5` | Data visualization |

### Sidebar Colors

| Token | Usage |
|-------|-------|
| `--sidebar-background` | Sidebar background |
| `--sidebar-foreground` | Sidebar text |
| `--sidebar-primary` | Sidebar primary accent |
| `--sidebar-accent` | Sidebar active item background |
| `--sidebar-border` | Sidebar borders |

## Radius

| Token | Value |
|-------|-------|
| `--radius` | `0.625rem` |
| `--radius-sm` | `calc(var(--radius) - 4px)` |
| `--radius-md` | `calc(var(--radius) - 2px)` |
| `--radius-lg` | `var(--radius)` |
| `--radius-xl` | `calc(var(--radius) + 4px)` |

## Tailwind CSS Integration

Tokens are bridged to Tailwind via `@theme inline` in the global CSS:

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  /* ... */
}
```

This allows using tokens directly in Tailwind classes:

```html
<div class="bg-background text-foreground border-border">
<button class="bg-primary text-primary-foreground">
```

## Theme Switching

Dark mode values are defined in the `.dark` CSS class. The `ThemeProvider` manages class application on the `<html>` element.

```css
:root {
  --background: oklch(1 0 0);        /* white */
}
.dark {
  --background: oklch(0.145 0.014 285.82); /* near-black */
}
```

## Customizing Tokens

To override tokens in a consuming application, add CSS after the shared import:

```css
@import "tailwindcss";
@import "@micro-fe/shared-ui/styles";

:root {
  --primary: oklch(0.6 0.25 260);  /* custom blue */
}
```
