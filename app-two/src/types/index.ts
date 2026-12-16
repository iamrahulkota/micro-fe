export type { SidebarNavGroup, SidebarNavItem } from "@micro-fe/shared-ui";

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive";
}
