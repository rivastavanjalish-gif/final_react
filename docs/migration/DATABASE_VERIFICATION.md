# Database verification

The backend pins the Prisma CLI, client and PostgreSQL driver adapter to **7.10.1**. The original and backend schema files compared byte-for-byte equal, and a recursive comparison found identical migration directories.

An isolated PostgreSQL 18 instance on loopback applied the original migration from empty. The backend CLI recognized that history as up to date. The original and backend demo seeds both completed. The Express readiness probe successfully queried JobLease. Integration tests ran in a second database on the same isolated instance.

The hosted database was outside these checks. Before cutover, compare migration status and schema constraints with a restored production backup. Keep that verification read-only.
