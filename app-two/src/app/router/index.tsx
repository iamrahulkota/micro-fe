import { Routes, Route } from "react-router-dom";
import { MainLayout } from "@/layouts/main-layout";
import { AnalyticsPage } from "@/features/analytics/analytics-page";
import { UsersPage } from "@/features/users/users-page";
import { ShowcasePage } from "@/features/showcase/showcase-page";
import { NotFoundPage } from "@/pages/not-found";

export function AppRouter() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <MainLayout>
            <AnalyticsPage />
          </MainLayout>
        }
      />
      <Route
        path="/users"
        element={
          <MainLayout>
            <UsersPage />
          </MainLayout>
        }
      />
      <Route
        path="/showcase"
        element={
          <MainLayout>
            <ShowcasePage />
          </MainLayout>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
