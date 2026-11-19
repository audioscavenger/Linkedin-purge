/**
 * Express server entry point for the backend API.
 *
 * Creates the Express application, wires the middleware stack and the API
 * routes, then starts listening. The API contract itself is scaffolded only;
 * full endpoint implementation arrives with the backend tickets that follow.
 */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiRouter from "./routes/index.js";

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = 3333;

// Middleware
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", apiRouter);

// Basic health check endpoint
app.get("/health", (req: express.Request, res: express.Response) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    port: PORT,
  });
});

// Error handling middleware
app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error(`Error: ${err.message}`);
    res.status(500).json({
      error: "Internal Server Error",
      message: err.message,
    });
  }
);

/**
 * Starts the Express server on port 3333.
 *
 * @returns The started HTTP server instance.
 */
const startServer = (): ReturnType<typeof app.listen> => {
  return app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log("Environment:", process.env.NODE_ENV || "development");
  });
};

const server = startServer();

export default server;
