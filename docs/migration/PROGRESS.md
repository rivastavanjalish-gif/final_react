# Migration checkpoint

The root contains the independent apps, documentation, and database Compose file. The original Next application, its environment files and its workflows are archived in .legacy-next for parity and rollback. The React and Express applications each have their own package, Bun lockfile, dependencies and TypeScript configuration.

| Area | Implementation and verification |
|---|---|
| Inventory and baseline | 58 page patterns and 144 API files inventoried. Captured 171 page screenshots and three interaction states. See UI_PARITY_REPORT.md for coverage limits. |
| Database | Prisma 7.10.1 CLI, PostgreSQL adapter and client pinned. Original schema and migration history verified identical. Local migrations and demo seed verified. |
| Express and domains | Original HTTP paths mounted through feature routers. The request adapter passes the original body stream to handlers and preserves individual cookies. Ported domain services, transactions, health probes, metrics and job commands. Endpoint-by-endpoint equivalence, raw webhook verification over HTTP and OTLP export remain to be checked. |
| Authentication | Auth.js Core mounted on Express, preserving credential verification, account linking rules, rate limits, eight-hour sessions and session-version checks. Customer, owner and admin cookies verified via HTTP. Owner and customer denied admin settings. Live Google redirect flow pending sandbox verification. Existing NextAuth sessions require one-time sign-in. |
| React | All 58 original page patterns are mounted. The last slice includes owner and admin operations pages, the venue wizard and pitch editor, venue preview, publication review, and owner dashboards. See ROUTE_MAPPING.md. |
| Verification | Both independent production builds succeeded. 62 backend tests passed with the isolated database, including Supertest transport tests. 63 Playwright checks passed, including four axe checks. 51 exact comparisons passed for account lifecycle, home, discovery, venue detail, reviews, staff invitation, sign-in and policies. An admin smoke test covered seven admin pages and confirmed a customer received HTTP 403 from an admin API. Browser registration completed through Express with local mail delivery. Playwright completed player booking, mocked Razorpay capture, confirmation, receipt, calendar download, upcoming/past history and notifications. |

The signed-in route suite opened all 26 newly migrated pages. The owner walk-in and attendance flow, staff invitation and venue scoping, and customer cancellation and admin CSV export also passed. The migrated marketplace flow created and configured a venue, uploaded its image, saved a pitch schedule, approved and published the venue, and checked discovery and player favorites. Test fixtures ran on isolated PostgreSQL. The original schema and migration history still match the backend.

Complete the remaining authenticated interaction-state comparisons, provider workflows, crawler and social-preview rendering, container verification, and rollback rehearsal before retiring .legacy-next. The archived GitHub workflows are no longer active at the root.

The repository has not been committed, pushed or deployed.
