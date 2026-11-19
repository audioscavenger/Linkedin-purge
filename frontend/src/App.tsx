import { Dashboard } from "@/pages/Dashboard";

/**
 * App root component.
 *
 * Owns top-level layout; currently renders the Dashboard placeholder page. Routing and
 * navigation are added once ticket 36+ wire /api endpoints. No hardcoded URLs; all
 * remote calls go through lib/api.ts -> Vite /api proxy to Express :3333.
 */
export function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Dashboard />
    </div>
  );
}
