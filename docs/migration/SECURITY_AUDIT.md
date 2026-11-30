# Security verification status

Express preserves correlation and response status in ported API endpoints. The request adapter forwards the original body to application handlers and returns each Auth.js cookie header separately. Tests verified the existing same-origin account mutation protection, cookies, role gating, and a customer receiving HTTP 403 from an admin account API. Session reads verify active status, email verification and matching session version. Local mail delivery used the isolated fixture. Backend environment secrets are excluded from the Vite configuration.

The migration still needs a full security audit, including authentication redirect edge cases, live Google state and PKCE verification in a sandbox, webhook verification over HTTP, activity and rate-limit behavior behind the intended proxy, and enforcement of deployment-specific CSP and indexing headers.
