# PitchMate

PitchMate is a cricket turf marketplace for players, facility owners, staff and administrators.

- [frontend](frontend/) contains the React and Vite application.
- [backend](backend/) contains the Express application and Prisma 7.10.1 PostgreSQL schema and migrations.
- [docs](docs/migration/PROGRESS.md) tracks migration and verification.
- [.legacy-next](.legacy-next/) holds the original application, build settings and workflows for parity and rollback. The original GitHub workflows are archived here.

The database Compose file uses variables in the backend environment. From the root, use `docker compose --env-file backend/.env up -d --wait` when running local PostgreSQL. See the application READMEs for separate install, build and test commands.
