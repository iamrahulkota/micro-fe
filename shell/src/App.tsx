import { Suspense, Component } from "react";
import type { ReactNode } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@micro-fe/shared-ui";
import { ShellLayout } from "@/layouts/shell-layout";
import { remotes } from "@/remotes/registry";

class RemoteErrorBoundary extends Component<
  { name: string; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="p-8">
          <h2 className="text-lg font-semibold">{this.props.name} is unavailable</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Could not load this micro-frontend. Make sure it is running and
            reachable, then refresh.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="shell-theme">
      <BrowserRouter>
        <Routes>
          <Route element={<ShellLayout />}>
            <Route index element={<Navigate to={`/${remotes[0].id}`} replace />} />
            {remotes.map(({ id, label, Component: Remote }) => (
              <Route
                key={id}
                path={`${id}/*`}
                element={
                  <RemoteErrorBoundary name={label}>
                    <Suspense
                      fallback={<div className="text-muted-foreground p-8 text-sm">Loading {label}…</div>}
                    >
                      <Remote />
                    </Suspense>
                  </RemoteErrorBoundary>
                }
              />
            ))}
            <Route path="*" element={<div className="p-8">Page not found</div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
