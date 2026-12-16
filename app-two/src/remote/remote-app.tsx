import { Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnalyticsPage } from "@/features/analytics/analytics-page";
import { UsersPage } from "@/features/users/users-page";
import { ShowcasePage } from "@/features/showcase/showcase-page";
import { NotFoundPage } from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60 * 1000, retry: 1 } },
});

/**
 * Entry exposed to the shell. Renders only the pages (no layout/sidebar) and
 * relies on the shell's Router and ThemeProvider. Mount it at `/app-two/*`.
 */
export default function RemoteApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <div data-app="app-two" className="contents">
        <Routes>
          <Route index element={<AnalyticsPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="showcase" element={<ShowcasePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </QueryClientProvider>
  );
}
