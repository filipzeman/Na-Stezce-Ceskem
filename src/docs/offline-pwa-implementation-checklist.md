# Offline/PWA implementation checklist

This checklist is derived from the current-state audit in `offline-pwa-audit-and-redesign.md` and is intended as an implementation tracker for the real offline feature work.

## Branch verification

- The implementation now uses a build-versioned service worker, a shared offline entry page, and a versioned IndexedDB guide. The worker caches the entry page and its assets. It does not cache SSR itinerary or point-detail pages.
- The production build and strict TypeScript checks for the new guide modules pass. The live Supabase export returned 155 points and 121 resolvable routes with a stable version.
- Local Chrome and Edge smoke tests against the production build covered Chromium installability diagnostics, a fresh worker install and a legacy-worker upgrade, download, offline launch and filters, grouped and standalone details, fallbacks, cancellation, failed replacement, guide removal, and return to online SSR. These browser tests used fixture data.
- A separate Chrome test downloaded all 155 live Supabase points through the local production preview. After stopping that server, an itinerary filter and a direct point URL still loaded.
- To reproduce the live test, run `npm run build`, then `npm run preview`, and open the printed address (`http://127.0.0.1:4321` by default). If `localhost:4321` reaches the Astro dev server, its download button is intentionally disabled.
- Release gate remains open. Run the audit's manual checklist on the branch's HTTPS Vercel Preview in Chrome and Edge desktop, Chrome Android, and Safari iOS. Include an installed cold launch without network and an upgrade from a real existing installation.

## Phase 0 — Establish the safe baseline

- [x] Create a feature branch for offline work.
- [ ] Deploy the branch to an HTTPS Preview environment.
- The audit records the historical baseline. The replacement worker is now in the working tree. The real-device upgrade check is tracked in Phase 8.

Relevant files:

- `public/sw.js`
- `src/layouts/BaseLayout.astro`
- `public/manifest.webmanifest`

## Phase 1 — Fix the PWA foundation

- [x] Add valid 192x192 and 512x512 PNG icons at the paths already referenced by `public/manifest.webmanifest`.
- [ ] Validate the manifest in Chrome and Edge DevTools with no missing-icon or installability warnings.
- [x] Replace the hand-maintained route list in `public/sw.js` with a build-generated app-shell precache.
- [x] Cache only the app shell and static assets, not a manual list of HTML pages.
- [x] Version cache names by build or content version.
- [x] Remove obsolete worker caches on activation.
- [x] Exercise replacement of the old worker in a local browser smoke test. The deployed upgrade check remains open in Phase 8.

Relevant files:

- `public/manifest.webmanifest`
- `public/sw.js`

## Phase 2 — Create one offline guide data source

- [x] Define the offline content contract: version, generated date, points, detail map, slug mapping.
- [x] Create a single read-only export endpoint such as `/api/offline-guide.json`.
- [x] Pull the data from Supabase in one controlled server-side export, not from scattered browser fetches.
- [x] Use one shared slug/location resolver across online and offline paths.
- [x] Ensure all itinerary links and detail links resolve via the same logic as in `src/utils/getPointsSlug.ts`.
- [x] Add versioning through a timestamp or deterministic hash.
- [x] Set HTTP cache headers for update checks, but do not use HTTP cache as the offline source of truth.

Relevant files:

- `src/utils/getPointsSlug.ts`
- `src/pages/api/points.json.ts`
- `src/pages/itinerar.astro`
- `src/pages/bod/[slug].astro`

## Phase 3 — Build browser-side offline storage

- [x] Add a dedicated IndexedDB layer for offline guide data and metadata.
- [x] Store metadata and expose guide state in the UI:
  - version
  - downloadedAt
  - lastCheckedAt
  - size estimate
  - state: not-downloaded / downloading / ready / update-available / error
- [x] Implement download flow:
  - fetch offline guide
  - validate structure
  - keep the working guide in place while fetching and validating the replacement
  - mark ready after verifying shell assets and committing the replacement in one transaction
- [x] Implement:
  - delete guide
  - re-download guide
  - check for update
  - cancellation handling
  - clear error state
- [x] Keep v1 text+details only; do not include full gallery images by default.
- [x] Reset for testing using Remove Guide, or clear IndexedDB and Cache Storage in DevTools for a fresh install.

Relevant files:

- likely new client-side module under `src/lib` or `src/utils`
- existing app shell in `src/layouts/BaseLayout.astro`

## Phase 4 — Make itinerary render from local data

- [x] Extract the pure itinerary filtering logic from the current SSR page.
- [x] Make it reusable in online and offline modes.
- [x] If the guide is ready, filter from local data instead of cached HTML route variants.
- [x] If offline and no guide is downloaded, show a clear “download guide first” state.
- [x] Preserve URL query state such as `/itinerar?filtr=ubytovani`.
- [x] Keep the online SSR path in use when the app is connected.
- [x] Add an itinerary card with actions:
  - Download guide
  - Downloading...
  - Ready
  - Update available
  - Remove guide

Relevant files:

- `src/pages/itinerar.astro`
- `src/components/InstallBanner.astro`

## Phase 5 — Make point details render from local data

- [x] Extract pure detail preparation from `src/pages/bod/[slug].astro`.
- [x] Create an offline detail resolver that reads from the downloaded guide dataset.
- [x] Add a fallback for missing guide data:
  - “This point is not in your downloaded guide”
  - return to itinerary action
- [x] Ensure the same slug logic is used in online and offline detail rendering.
- [x] Keep full gallery images out of v1 unless separately added as optional package.
- [x] Exercise these routes in the local browser smoke test:
  - grouped point detail
  - standalone point detail
  - direct URL refresh while offline

Relevant files:

- `src/pages/bod/[slug].astro`
- `src/utils/getPointsSlug.ts`

## Phase 6 — Remove the brittle route snapshot model

- [x] Remove manual detail-route caching from `public/sw.js`.
- [x] Remove the obsolete injection mechanism from `src/scripts/inject-detail-pages.cjs`.
- [x] Remove npm script steps tied to route injection after local route checks.
- [x] Configure the worker navigation fallback to return the app shell for public routes.
- [x] Let the client decide whether to render itinerary or detail content from local data.
- [x] Keep a helpful offline fallback for unknown pages.

Relevant files:

- `public/sw.js`
- `src/scripts/inject-detail-pages.cjs`

## Phase 7 — Unify install, connection, and guide status

- [x] Replace the disconnected installation and connection UI with a shared PWA module.
- [x] Keep installation UX separate from offline guide state.
- [x] Use install prompt only when the browser offers it.
- [x] Show Safari-specific instructions for iOS.
- [x] Remove the misleading “app is ready for offline use” toast that appears on every page load.
- [x] Announce important transitions through the guide status or connection notice:
  - download complete
  - download failed
  - update available
  - connection lost/restored
- [x] Keep the header indicator focused on connection state.
- [x] Use a single guide-status model: not-downloaded / downloading / ready / update-available / error.

Relevant files:

- `src/layouts/BaseLayout.astro`
- `src/components/Header.astro`
- `src/components/InstallBanner.astro`
- `src/components/InstallModal.astro`

## Phase 8 — Validate and merge

- [ ] Test on Preview using a clean browser profile.
- [ ] Validate on:
  - Chrome Android
  - Safari iOS
  - Chrome desktop
  - Edge desktop
- [ ] Verify:
  - manifest valid
  - worker installed
  - app shell cached
  - offline guide stored
  - itinerary works offline
  - detail works offline
  - old cache entries removed
- [ ] Confirm no broken fallback gives a blank 503 or home-page fallback incorrectly.
- [x] Update the guide documentation, blog, and FAQ to reflect the locally validated flow.
- [ ] Confirm public documentation against the deployed Preview.
- [ ] Merge only after the acceptance tests pass.

Relevant files:

- `src/docs/offline-pwa-audit-and-redesign.md`
- `src/docs/offline-pwa.md`

## Release-blocking acceptance criteria

These checkboxes track HTTPS Preview sign-off. The local results above record pre-release verification.

- [ ] PWA is installable in Chrome/Edge with valid icons.
- [ ] The offline guide can be explicitly downloaded.
- [ ] Offline itinerary works with all current filters after reopening the app without network.
- [ ] Offline point details work via both itinerary flow and direct URL refresh.
- [ ] Unknown offline routes show a helpful state instead of 503 or wrong fallback.
- [ ] Newer guide versions are checked after reconnecting and applied only through a clear user action.
- [ ] No stale manual HTML route list remains in the worker.
- [ ] Public docs match actual shipped behavior.

## Suggested implementation order

1. Phase 1 — PWA foundation
2. Phase 2 — offline data contract
3. Phase 3 — browser storage
4. Phase 4 — itinerary rendering from local data
5. Phase 5 — detail rendering from local data
6. Phase 6 — retire brittle route snapshot logic
7. Phase 7 — unify UI status states
8. Phase 8 — validation and merge

This should be treated as the working checklist for the repo until the app is proven offline in preview and then production.
