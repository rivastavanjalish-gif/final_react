# Architecture

The Vite app composes React Router routes in frontend/src/app. Feature modules own pages and route loaders. Shared UI primitives, typography, and the credentialed HTTP client live under frontend/src/shared. API resources are represented by browser-side DTOs.

The Express app mounts feature routers from backend/src/modules. The same module owns HTTP handling, validation, and domain service code when those responsibilities apply. The Express adapter converts the original Node HTTP request to a Web Request, carrying the body stream for signature verification. It propagates response status, individual Set-Cookie headers, and correlation IDs. Prisma and deployment infrastructure live under backend/src/shared.

Both applications maintain their own manifests, dependency trees, Bun lockfiles and TypeScript settings. Use an HTTP reverse proxy to serve the production app under a single origin. The original Next application is archived in .legacy-next for parity verification and rollback.
