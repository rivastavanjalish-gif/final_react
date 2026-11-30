# Rollback

Keep the original application and its runtime configuration deployable until parity is verified. Both versions share the current schema and migration history. Application rollback consists of routing the original host back to the previous application, coordinating scheduler ownership, and checking the original readiness probe and payment webhooks. Keep the provider secrets and webhook verification configuration that correspond to the restored application.

Auth.js and NextAuth sessions use different cookies. Expect sign-in to be required after switching versions or hosts. Rehearse against an isolated copy of the database, confirm payment and booking state, and preserve any production records written since the previous release. No database rollback was exercised in this environment.
