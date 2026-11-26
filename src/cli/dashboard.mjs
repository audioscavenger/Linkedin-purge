/**
 * CLI command: dashboard (deprecated in favor of `npm run dashboard`).
 *
 * The live dashboard now runs via the Express backend + Vite frontend.
 * Use `npm run dashboard` to start both servers.
 */
export async function runDashboard() {
  console.log("Dashboard moved to frontend/backend. Run: npm run dashboard");

  return { server: null, port: 0, url: "http://localhost:5173" };
}
