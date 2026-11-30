# Test report

Both applications built independently and passed ESLint. The build generated Prisma Client 7.10.1. The backend schema and migration directory matched the originals.

Backend Vitest passed 62 tests across 10 files against isolated PostgreSQL. This included the ported unit and integration suites and the Express transport checks.

Frontend Playwright passed 57 tests in Chromium. The suite contains 51 exact screenshots, four automated WCAG A and AA checks, the simulated booking/payment/history/notifications scenario and the admin route and customer-denial scenario. The public visual fixtures came from the original application at the same browser sizes. The Razorpay mock and disposable PostgreSQL were used for payment and booking tests.

The current build reports a large main browser bundle. The pg dependency emits a deprecation warning during integration tests. Remaining checks include Docker builds, responsive authenticated screenshots, full owner and admin workflows, vendor sandbox calls, SSR/SEO, and external tile behavior.

## Final route migration

Both independent builds and ESLint passed after the remaining routes moved to React Router. The backend suite passed 62 tests. The complete frontend suite passed 63 tests on Chromium, including the 51 existing reference screenshots, four automated accessibility checks, all 26 newly migrated routes, venue onboarding and approval, the staff invitation and permission flow, owner attendance, and customer cancellation and CSV export. The archived Next application started from .legacy-next and served its health and login routes against the local fixture database.

The test run used isolated PostgreSQL and simulated Razorpay. Prisma 7.10.1 generated the client. Schema and migration directories matched the archived originals.

The CSV scenario was rerun after switching the report export to a native browser download. It verified the downloaded filename and the cancelled booking reference in the CSV.
