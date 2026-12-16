import { lazy } from "react";
import type { ComponentType, ReactNode } from "react";

export interface RemoteNav {
  navItems: { title: string; path: string; icon?: ReactNode }[];
  appMeta: { id: string; label: string };
}

export interface RemoteDefinition {
  /** URL prefix in the shell, e.g. "app-one" → /app-one/* */
  id: string;
  label: string;
  Component: React.LazyExoticComponent<ComponentType>;
  loadNav: () => Promise<RemoteNav>;
}

/**
 * Add a new micro-frontend here (and in vite.config.ts `remotes`)
 * and it shows up in the sidebar + router automatically.
 */
export const remotes: RemoteDefinition[] = [
  {
    id: "app-one",
    label: "App One",
    Component: lazy(() => import("app_one/RemoteApp")),
    loadNav: () => import("app_one/nav"),
  },
  {
    id: "app-two",
    label: "App Two",
    Component: lazy(() => import("app_two/RemoteApp")),
    loadNav: () => import("app_two/nav"),
  },
];
