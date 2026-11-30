# PitchMate backend

From this folder, run `bun install --frozen-lockfile` and copy .env.example to .env. Set DATABASE_URL to your existing migrated PostgreSQL database, AUTH_SECRET to a private secret, and APP_URL to the browser origin. Use PORT to change the default listener on 3001. Verify migration history using `bunx prisma migrate status`.

Run `bun run build` to generate the Prisma 7.10.1 client, type-check, and build the Node entry point. Start it with `bun run start`. The readiness probe is /api/health/ready. The deployment is under migration.

Run `bun run test` with TEST_DATABASE_URL pointing to a separate, migrated test database to exercise the integration suites. Use local file delivery for test mail and sandbox payment fixtures. New sessions use Auth.js cookies. Existing accounts retain their IDs, email associations and password hashes. Users must sign in again at cutover.
