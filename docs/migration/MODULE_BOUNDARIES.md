# Module boundaries

Frontend app composition may import feature screens and loaders. Features may import shared UI and the HTTP client. Shared code has no dependency on features or the router composition. Browser DTOs live in the frontend. They do not import server types or Prisma.

Express routers adapt HTTP to domain entry points. Bookings owns booking state transitions and hands off pricing and inventory to the existing pricing and inventory services. Payments owns provider verification, payment state, and webhook handling. Refund and cancellation transitions retain the original transactions. Roles and staff permission rules are enforced by the server. Persisted data uses the database module and Prisma 7.10.1.

The migration currently retains some direct dependencies on domain service and repository files from the original app. Public domain interfaces and dependency cycle checks remain acceptance work. ESLint blocks imports across application roots and from Next runtime modules and blocks shared-to-feature dependencies in the frontend.
