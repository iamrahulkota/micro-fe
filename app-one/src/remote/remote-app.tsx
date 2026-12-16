import { Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DashboardPage } from "@/features/dashboard/dashboard-page";
import { SettingsPage } from "@/features/settings/settings-page";
import { ShowcasePage } from "@/features/showcase/showcase-page";
import { NotFoundPage } from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60 * 1000, retry: 1 } },
});

/**
 * Entry exposed to the shell. Renders only the pages (no layout/sidebar) and
 * relies on the shell's Router and ThemeProvider. Mount it at `/app-one/*`.
 */
export default function RemoteApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <div data-app="app-one" className="contents">
        <Routes>
          <Route index element={<DashboardPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="showcase" element={<ShowcasePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </QueryClientProvider>
  );
}
