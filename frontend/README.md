# PitchMate frontend

From this folder, run `bun install --frozen-lockfile` and `bun run dev`. The Vite dev server proxies /api to the backend at 127.0.0.1:3001. Set the backend APP_URL to the browser origin. Leave VITE_API_BASE_URL empty when serving through the same origin.

`bun run build` produces dist/. `bun run test` builds and starts a preview server and compares account pages to the original Playwright screenshots. Install Chromium with `bunx playwright install chromium` if necessary.

This application is under migration. The route inventory in docs/migration at the repository root lists mounted and pending pages.

Fixture-driven checks run with PITCHMATE_VISUAL_FIXTURE=1, PITCHMATE_BASELINE_PASSWORD set to the disposable demo password, and the original demo records on the database used by Express. Set PITCHMATE_BOOKING_FIXTURE=1 and TEST_DATABASE_URL for the isolated booking scenario. Run `bun .legacy-next/tests/support/razorpay-mock.js` from the repository root to start the original local Razorpay mock on port 3112 and configure Express to use that mock. See docs/migration/TEST_REPORT.md for coverage.
