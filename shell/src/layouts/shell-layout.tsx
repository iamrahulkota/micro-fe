import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  AppLayout,
  AppSidebar,
  AppHeader,
} from "@micro-fe/shared-ui";
import type { SidebarNavGroup } from "@micro-fe/shared-ui";
import { remotes } from "@/remotes/registry";

/** Loads each remote's nav config; a remote that is offline just gets an empty group. */
function useSidebarGroups(): SidebarNavGroup[] {
  const { pathname } = useLocation();
  const [groups, setGroups] = useState<Record<string, SidebarNavGroup>>({});

  useEffect(() => {
    remotes.forEach((remote) => {
      remote
        .loadNav()
        .then(({ navItems }) =>
          setGroups((prev) => ({
            ...prev,
            [remote.id]: {
              label: remote.label,
              items: navItems.map((item) => ({
                title: item.title,
                icon: item.icon,
                href: `/${remote.id}${item.path ? `/${item.path}` : ""}`,
              })),
            },
          }))
        )
        .catch((err) => {
          console.error(`[shell] Could not load nav for ${remote.id}`, err);
          setGroups((prev) => ({
            ...prev,
            [remote.id]: { label: `${remote.label} (offline)`, items: [] },
          }));
        });
    });
  }, []);

  return remotes
    .map((r) => groups[r.id])
    .filter(Boolean)
    .map((group) => ({
      ...group,
      items: group.items.map((item) => ({
        ...item,
        isActive: pathname === item.href || pathname === `${item.href}/`,
      })),
    }));
}

export function ShellLayout() {
  const navigate = useNavigate();
  const groups = useSidebarGroups();

  return (
    <AppLayout
      sidebar={
        <AppSidebar
          groups={groups}
          onNavigate={(href) => navigate(href)}
          header={
            <span className="text-lg font-bold tracking-tight">Micro-FE</span>
          }
        />
      }
      header={<AppHeader title="Micro-FE Shell" />}
    >
      <Outlet />
    </AppLayout>
  );
}
