# Original API routes and Express mappings

| Original URL | Methods | Express registration |
|---|---|---|
| `/api/admin/coupons/[id]` | DELETE, PATCH | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/coupons` | GET, POST | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/owners/[id]` | PATCH | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/refunds/[id]/retry` | POST | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/refunds/[id]` | GET | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/refunds` | GET | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/reports/export` | GET | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/reports` | GET | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/reviews/[id]/moderate` | POST | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/reviews` | GET | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/settings` | GET, PATCH | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/system/integrity` | GET | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/system/recover` | POST | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/system` | GET | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/users/[id]` | PATCH | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/venues/[id]/approve` | POST | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/venues/[id]/reject` | POST | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/venues/[id]/restore` | POST | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/venues/[id]` | GET | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/venues/[id]/suspend` | POST | `backend/src/modules/admin/admin.api.ts` |
| `/api/admin/venues` | GET | `backend/src/modules/admin/admin.api.ts` |
| `/api/amenities` | GET | `backend/src/modules/amenities/amenities.api.ts` |
| `/api/auth/[...nextauth]` | GET, POST | `backend/src/modules/auth/auth.routes.ts` |
| `/api/auth/forgot-password` | POST | `backend/src/modules/auth/auth.routes.ts` |
| `/api/auth/register` | POST | `backend/src/modules/auth/auth.routes.ts` |
| `/api/auth/register-owner` | POST | `backend/src/modules/auth/auth.routes.ts` |
| `/api/auth/resend-verification` | POST | `backend/src/modules/auth/auth.routes.ts` |
| `/api/auth/reset-password` | POST | `backend/src/modules/auth/auth.routes.ts` |
| `/api/auth/verify-email` | POST | `backend/src/modules/auth/auth.routes.ts` |
| `/api/bookings/[id]/calendar` | GET | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]/cancel` | POST | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]/cancellation-quote` | POST | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]/check-in-token` | GET | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]/receipt` | GET | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]/refunds` | GET | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]/release` | POST | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]/reschedule` | POST | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]/reschedule-quote` | POST | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]/review` | POST | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]` | GET, PATCH | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/[id]/status` | GET | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings/quote` | POST | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/bookings` | GET, POST | `backend/src/modules/bookings/bookings.api.ts` |
| `/api/coupons/validate` | POST | `backend/src/modules/coupons/coupons.api.ts` |
| `/api/favorites/[venueId]` | DELETE | `backend/src/modules/favorites/favorites.api.ts` |
| `/api/favorites` | GET, POST | `backend/src/modules/favorites/favorites.api.ts` |
| `/api/health/live` | GET | `backend/src/modules/system/system.routes.ts` |
| `/api/health/ready` | GET | `backend/src/modules/system/system.routes.ts` |
| `/api/health` | GET | `backend/src/modules/system/system.api.ts` |
| `/api/internal/cron/[job]` | GET | `backend/src/modules/jobs/jobs.api.ts` |
| `/api/internal/jobs/expire-bookings` | POST | `backend/src/modules/jobs/jobs.api.ts` |
| `/api/internal/jobs/process-outbox` | POST | `backend/src/modules/jobs/jobs.api.ts` |
| `/api/internal/jobs/reconcile-payments` | POST | `backend/src/modules/jobs/jobs.api.ts` |
| `/api/internal/jobs/remind-bookings` | POST | `backend/src/modules/jobs/jobs.api.ts` |
| `/api/internal/metrics` | GET | `backend/src/modules/jobs/jobs.api.ts` |
| `/api/jobs/availability` | POST | `backend/src/modules/jobs/jobs.api.ts` |
| `/api/locations/cities` | GET | `backend/src/modules/venues/venues.api.ts` |
| `/api/notifications/[id]/read` | PATCH | `backend/src/modules/notifications/notifications.api.ts` |
| `/api/notifications/read-all` | PATCH | `backend/src/modules/notifications/notifications.api.ts` |
| `/api/notifications` | GET | `backend/src/modules/notifications/notifications.api.ts` |
| `/api/notifications/unread-count` | GET | `backend/src/modules/notifications/notifications.api.ts` |
| `/api/owner/addons/[id]` | DELETE, PATCH | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/analytics/bookings` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/analytics/occupancy` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/analytics/revenue` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/analytics` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/cancel` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/cancellation-quote` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/check-in` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/complete` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/no-show` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/receipt` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/record-payment` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/refund` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/reschedule` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/reschedule-quote` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]/resend` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/[id]` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/manual` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings/quote` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/bookings` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/calendar` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/calendar/slots/[id]` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/calendar/venues` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/cancellation-policies/[id]/activate` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/cancellation-policies/[id]` | PATCH | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/check-in` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/coupons/[id]` | DELETE, PATCH | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/coupons` | GET, POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/customers/[id]/bookings` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/customers/[id]` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/customers` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/dashboard` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/pitches/[id]/exceptions/[exceptionId]` | DELETE | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/pitches/[id]/exceptions` | GET, POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/pitches/[id]/pricing` | GET, POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/pitches/[id]` | DELETE, PATCH | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/pitches/[id]/schedule` | GET, PUT | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/pitches/[id]/slots/block` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/pitches/[id]/slots/generate` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/pitches/[id]/slots` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/pitches/[id]/slots/unblock` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/pricing/[id]` | DELETE, PATCH | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/refunds/[id]/approve` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/refunds/[id]` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/refunds` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/reports/bookings` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/reports/export` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/reports/occupancy` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/reports/revenue` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/reports` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/reviews/[id]/respond` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/reviews` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/staff/[id]` | DELETE, PATCH | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/staff/[id]/venues` | PUT | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/staff/invite` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/staff` | GET | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/venues/[id]/addons` | GET, POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/venues/[id]/cancellation-policies` | GET, POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/venues/[id]/images/[imageId]` | DELETE, PATCH | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/venues/[id]/images/reorder` | PATCH | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/venues/[id]/images` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/venues/[id]/pitches` | GET, POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/venues/[id]/publish` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/venues/[id]` | DELETE, GET, PATCH | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/venues/[id]/submit` | POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/owner/venues` | GET, POST | `backend/src/modules/owners/owners.api.ts` |
| `/api/payments/[id]/status` | GET | `backend/src/modules/payments/payments.api.ts` |
| `/api/payments/create-order` | POST | `backend/src/modules/payments/payments.api.ts` |
| `/api/payments/verify` | POST | `backend/src/modules/payments/payments.api.ts` |
| `/api/pitches/[pitchId]/availability` | GET | `backend/src/modules/pitches/pitches.api.ts` |
| `/api/reviews/[id]/report` | POST | `backend/src/modules/reviews/reviews.api.ts` |
| `/api/reviews/[id]` | PATCH | `backend/src/modules/reviews/reviews.api.ts` |
| `/api/staff/invitations/accept` | POST | `backend/src/modules/staff/staff.api.ts` |
| `/api/telemetry` | POST | `backend/src/modules/system/system.api.ts` |
| `/api/users/me/password` | PATCH | `backend/src/modules/users/users.api.ts` |
| `/api/users/me` | GET, PATCH | `backend/src/modules/users/users.api.ts` |
| `/api/venue-media/[id]` | GET | `backend/src/modules/media/media.api.ts` |
| `/api/venues/[slug]/addons` | GET | `backend/src/modules/venues/venues.api.ts` |
| `/api/venues/[slug]/pitches` | GET | `backend/src/modules/venues/venues.api.ts` |
| `/api/venues/[slug]/reviews` | GET | `backend/src/modules/venues/venues.api.ts` |
| `/api/venues/[slug]` | GET | `backend/src/modules/venues/venues.api.ts` |
| `/api/venues` | GET | `backend/src/modules/venues/venues.api.ts` |
| `/api/webhooks/razorpay` | POST | `backend/src/modules/webhooks/webhooks.api.ts` |
