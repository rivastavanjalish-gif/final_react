# Environment migration

Use backend/.env.example for database URLs, AUTH_SECRET, APP_URL, Google OAuth, SMTP, media, Razorpay, jobs, and telemetry. Express accepts PORT and defaults to 3001. APP_URL is the browser origin without a trailing slash. Use a separate test database before enabling integration or browser tests.

Use frontend/.env.example for public browser settings. Leave VITE_API_BASE_URL empty with the same-origin proxy. Keep database URLs, private keys and provider credentials in the backend environment. The Vite development and preview servers proxy same-origin API requests to Express at 127.0.0.1:3001.

New cookies are issued by Auth.js Core. Keep the existing Google callback path /api/auth/callback/google and verify it with the sandbox configuration before cutover.
