import type { ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, Settings, Component } from "lucide-react";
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
      label: "Menu",
      items: [
        {
          title: "Dashboard",
          href: "/",
          icon: <LayoutDashboard />,
          isActive: location.pathname === "/",
        },
        {
          title: "Settings",
          href: "/settings",
          icon: <Settings />,
          isActive: location.pathname === "/settings",
        },
        {
          title: "Showcase",
          href: "/showcase",
          icon: <Component />,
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
          header={
            <span className="text-lg font-bold tracking-tight">App One</span>
          }
          onNavigate={(href) => navigate(href)}
        />
      }
      header={<AppHeader title="App One" />}
    >
      {children}
    </AppLayout>
  );
}
