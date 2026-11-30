# Deploying the migration environment

The two Dockerfiles are intended for migration testing. Build each with its own directory as the Docker build context. Put both containers on the same network, set PITCHMATE_BACKEND for the nginx container when the backend service has a different name, and publish the nginx listener. nginx forwards /api/, /robots.txt and /sitemap.xml to Express. The front end uses a same-origin browser API URL.

Set APP_URL on Express to the public origin, including the real HTTPS scheme when TLS terminates at a proxy. Supply the backend runtime settings from backend/.env.example using the deployment environment. Generate an independent AUTH_SECRET, keep provider secrets on the backend, and use disposable databases and provider fixtures for migration testing.

The existing root Docker Compose file can provide local PostgreSQL. Use the backend Prisma 7.10.1 CLI to check migration history. Read DATABASE_VERIFICATION.md before pointing the migration at another database. Use the readiness endpoint for traffic admission. Configure private media and email file paths with writable volumes when testing local delivery in containers.

The Docker builds still need verification on a host with Docker access. Production cutover still needs full UI and integration parity, server-rendered SEO verification, scheduler rehearsal, and rollback verification.
