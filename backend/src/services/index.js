/**
 * Service layer for backend business logic.
 *
 * Each service will encapsulate one domain responsibility (scan collection,
 * purge deletion, selection handling) independent of HTTP concerns. No services
 * are implemented yet; this barrel is a placeholder that future controllers
 * import from.
 *
 * Interaction: consumed by `../controllers`, which delegate work here. Services
 * own the domain logic and return plain data or domain results to controllers.
 */

/** Placeholder service registry; concrete services are added per domain. */
const services = {};

export default services;
