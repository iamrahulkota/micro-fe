import { useNavigate } from "react-router-dom";
import { Button } from "@micro-fe/shared-ui";

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground text-lg">Page not found</p>
      <Button onClick={() => navigate("/")} variant="outline">
        Go Home
      </Button>
    </div>
  );
}
