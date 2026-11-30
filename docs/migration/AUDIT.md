# Source audit

The supplied Next application contains 58 page patterns, 144 HTTP route files, and 28 domain folders. ROUTE_MAPPING.md, API_MAPPING.md and FEATURE_INVENTORY.md enumerate the source. The original application uses React server components for page composition and database access, and client components for forms, dashboards, maps, and checkout. NextAuth uses password or Google sign-in, an eight-hour JWT session and a database session version checked against active, verified users.

The workspace has no Git metadata. The original application lives in .legacy-next with its dependencies, settings and workflows. The root has no package manifest. There was a hosted database URL, no separate test database URL, and no access to the Docker socket. A temporary embedded PostgreSQL server on loopback supplied both baseline and test databases.
