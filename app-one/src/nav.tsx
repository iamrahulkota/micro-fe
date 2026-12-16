import { LayoutDashboard, Settings, Component } from "lucide-react";
import type { RemoteNavItem } from "@/remote/types";

/** Nav items exposed to the shell. `path` is relative to the app's mount point. */
export const navItems: RemoteNavItem[] = [
  { title: "Dashboard", path: "", icon: <LayoutDashboard /> },
  { title: "Settings", path: "settings", icon: <Settings /> },
  { title: "Showcase", path: "showcase", icon: <Component /> },
];

export const appMeta = { id: "app-one", label: "App One" };
