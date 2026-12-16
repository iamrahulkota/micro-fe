import type { ReactNode } from "react";

export interface RemoteNavItem {
  title: string;
  /** Path relative to the app's mount point in the shell ("" = index route). */
  path: string;
  icon?: ReactNode;
}
