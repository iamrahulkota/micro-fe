import { BarChart3Icon, UsersIcon, ComponentIcon } from "lucide-react";
import type { RemoteNavItem } from "@/remote/types";

/** Nav items exposed to the shell. `path` is relative to the app's mount point. */
export const navItems: RemoteNavItem[] = [
  { title: "Analytics", path: "", icon: <BarChart3Icon /> },
  { title: "Users", path: "users", icon: <UsersIcon /> },
  { title: "Showcase", path: "showcase", icon: <ComponentIcon /> },
];

export const appMeta = { id: "app-two", label: "App Two" };
