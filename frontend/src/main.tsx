import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./index.css";

/**
 * Frontend entry point.
 *
 * Mounts the React application into #root. The App component owns all layout and
 * routing; this file only wires the DOM root. Depends on App (src/App.tsx) and the
 * Tailwind/shadcn stylesheet (src/index.css); the Express backend on :3333 is reached
 * through the Vite /api proxy, never directly.
 */
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
