/**
 * API route aggregator.
 *
 * Mounts the concrete route modules onto a single Express router that the
 * server wires at `/api`. Only the empty router lives here for now; each
 * feature route is added by its own backend ticket.
 *
 * Interaction: imported by `server.ts`, which mounts this router. Route modules
 * will delegate request handling to modules in `../controllers`.
 */

import { Router } from "express";

const router = Router();

export default router;
