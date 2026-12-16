import type { ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BarChart3Icon, UsersIcon, ComponentIcon } from "lucide-react";
import {
  AppLayout,
  AppSidebar,
  AppHeader,
} from "@micro-fe/shared-ui";
import type { SidebarNavGroup } from "@micro-fe/shared-ui";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarGroups: SidebarNavGroup[] = [
    {
      label: "Navigation",
      items: [
        {
          title: "Analytics",
          href: "/",
          icon: <BarChart3Icon />,
          isActive: location.pathname === "/",
        },
        {
          title: "Users",
          href: "/users",
          icon: <UsersIcon />,
          isActive: location.pathname === "/users",
        },
        {
          title: "Showcase",
          href: "/showcase",
          icon: <ComponentIcon />,
          isActive: location.pathname === "/showcase",
        },
      ],
    },
  ];

  return (
    <AppLayout
      sidebar={
        <AppSidebar
          groups={sidebarGroups}
          onNavigate={(href) => navigate(href)}
          header={
            <span className="text-sm font-semibold tracking-tight">
              App Two
            </span>
          }
        />
      }
      header={<AppHeader title="App Two" />}
    >
      {children}
    </AppLayout>
  );
}
