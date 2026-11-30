# Visual parity

Playwright captured the original Next production build in Chromium at 390 × 844, 768 × 900, and 1280 × 900, with the original fonts and a seeded local database. The 171 page screenshots cover 57 page patterns. The remaining route, /account, redirects. Three additional screenshots cover mobile navigation, dark mode and registration validation. Images are in frontend/tests/baseline, and baseline/results.json records the page captures. The build was already present in the supplied workspace. Its commit provenance could not be established.

The six registration, verification and password-recovery pages matched at all three viewport sizes in the Vite production build. Playwright used a zero pixel threshold and zero differing pixels. The desktop comparison initially exposed a hero image difference. Serving the original responsive WebP variants resolved it.

Outstanding work includes authenticated staff-specific states, successful payment and refund states, validation and permission edge cases, external tiles, and post-migration screenshot and accessibility comparisons for remaining routes. The baseline runner blocked external network requests.


The expanded run passed 51 zero-tolerance screenshot comparisons at the same three widths. It covers six account lifecycle pages, public home, turf discovery, venue detail, reviews, staff invitation as a visitor, sign-in, and five policy/contact pages. The original home and detail page captures included streaming skeletons at some widths. Additional settled screenshots were taken directly from the original running app under new filenames, with earlier screenshots retained. The responsive asset variants use the original optimizer output. The tests block external tiles, so remote tile parity remains open.

Booking and admin screens have workflow smoke coverage. Their full visual and interaction-state comparisons remain pending.

## Owner and admin routes

All 26 routes in the final slice were compared at mobile, tablet and desktop widths between the archived Next build and the Vite build using the same local database. Of the 78 pairs, 75 PNGs were byte identical. The three other pairs had matching dimensions with an ImageMagick absolute error ratio below 0.00000021. External resources were blocked. For payments and reports the comparison also blocked the archived app's speculative CSV export requests so the report screen could settle. The Vite app downloads CSV and PDF resources through browser links. Existing baseline files were preserved.
