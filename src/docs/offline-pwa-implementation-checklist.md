# Offline/PWA implementation checklist

This checklist is derived from the current-state audit in `offline-pwa-audit-and-redesign.md` and is intended as an implementation tracker for the real offline feature work.

## Branch verification

- The implementation now uses a build-versioned service worker, a shared offline entry page, and a versioned IndexedDB guide. The worker caches the entry page and its assets. It does not cache SSR itinerary or point-detail pages.
- The production build and strict TypeScript checks for the new guide modules pass. The live Supabase export returned 155 points and 121 resolvable routes with a stable version.
- Local Chrome and Edge smoke tests against the production build covered Chromium installability diagnostics, a fresh worker install and a legacy-worker upgrade, download, offline launch and filters, grouped and standalone details, fallbacks, cancellation, failed replacement, guide removal, and return to online SSR. These browser tests used fixture data.
- A separate Chrome test downloaded all 155 live Supabase points through the local production preview. After stopping that server, an itinerary filter and a direct point URL still loaded.
- Online and offline itinerary and point-detail pages now share the same presentation components, CSS, and site layout. The build precaches the styles and scripts used by these components. The guide export includes route colors and the fields used by the online itinerary cards.
- Local visual checks compare the navigation filter, a grouped point, and a standalone point with the previous online build and the new offline view at 390 px and 1280 px. The visual comparisons use the same page region and exclude guide status and install prompt differences.
- A local same-origin upgrade from the previous production worker retained a live downloaded guide. The itinerary and a point opened offline with the new layout and saved data.
- To reproduce the live test, run `npm run build`, then `npm run preview`, and open the printed address (`http://127.0.0.1:4173` by default). Astro dev uses `http://localhost:4321` by default for live edits. Offline downloads are available in the production preview.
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
- [x] Render the same itinerary view, cards, CSS, and site layout online and offline.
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
- [x] Render the same point header, service sections, and site layout online and offline. The online page supplies the gallery.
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

## Next iteration — Compact guide controls and on-demand downloads

This iteration covers the itinerary and point details. Preserve their shared presentation, normal online SSR, and offline URLs. The map and photo galleries remain outside the offline package. The mobile mockup in `work/offline-guide-journey.html` is a visual reference. Use the existing header, tokens, buttons, and spacing as the production reference.

### 1. Capture the baseline

- [x] Record a clean-profile Network trace for the home page, one itinerary filter, and one point detail on a production build. Separate normal page assets from service-worker requests. Record transfer sizes and the exact assets fetched.
- [x] Save current mobile and desktop screenshots of the itinerary, point details, and open mobile navigation. Record the current download, update, and removal behavior.
- [x] Keep a copy of the previous production build and download its guide in a test profile. Use that profile to verify upgrade behavior on the same origin.

### 2. Move the full offline package behind the download action

- [x] Split the worker's build manifest into a small, self-contained fallback and the versioned guide shell with all its required scripts and styles. A clean first visit or PWA install fetches only the minimal fallback and assets used by the page itself.
- [x] Fetch the full guide shell and data only when the user chooses **Stáhnout průvodce** or **Aktualizovat průvodce** and the necessary files are missing. Reuse a complete matching shell when available.
- [x] Stage and verify the replacement shell before promoting it. Commit the validated dataset in IndexedDB and report **Staženo** only when both parts are usable. Coordinate cancellation and concurrent actions so a failed write, partial cache, or stale request cannot replace a working guide.
- [x] Test the worker upgrade path before changing cache cleanup. Preserve the previously usable shell and guide across deployment, even if the user opens the app with a weak connection. Clean up obsolete assets after the replacement is verified. Keep header status tied to the pair that can actually render offline.
- [x] Keep the original URL on offline navigation. Serve the small fallback when the full package is absent, and the shared itinerary or detail view from the saved package when it is present. Keep unrelated route and admin behavior consistent with the existing policy.

### 3. Check versions quietly

- [x] Keep the content-based hash and `HEAD`/`ETag` comparison. Verify that repeated exports of the same public guide have the same version, a public data edit changes it, and a CSS-only build does not. Preserve ordering where it affects the visible content.
- [x] Skip automatic checks for people without a saved guide. With a guide, check in the background on open or reconnect when due. Start with a 24-hour interval between successful automatic checks, a bounded request timeout, and a shorter retry backoff after failures. Prevent duplicate requests on repeated navigation or reconnect events.
- [x] Persist the last successful check and confirmed available version against the current saved version. **Ověřit aktualizaci** checks immediately. A timeout leaves the current guide status intact, including any previously confirmed update. Only a successful comparison can discover an update.
- [x] Preserve the saved guide when an update is cancelled or fails. Offer **Aktualizovat průvodce** explicitly and clear the update indicator after the replacement succeeds.

### 4. Build the small header control and guide panel

- [x] Replace the full guide card with a download icon in the existing header row beside the mobile menu. Use the same control online and offline. Keep the connection indicator separate and give the button a text alternative that announces the guide state. Verify a comfortable touch target without increasing header height or pushing the menu off-screen.
- [x] Use gray for **Není staženo**, green for **Staženo**, amber for **Dostupná aktualizace**, and a small progress indicator during a download. Put retry information in the panel. If a previous guide still works, show that alongside an update failure.
- [x] Open a bottom sheet on mobile and a compact dialog on desktop. Show only the relevant action, progress or error, and saved download date and size. Use existing component styles. Support keyboard use, Escape, focus containment and return, and screen-reader status announcements.
- [x] Show one short, dismissible introduction on the first eligible itinerary visit. Remember dismissal and hide it after download. Discovery of an update changes the dot without opening the panel or inserting a banner.
- [x] When offline without a guide, explain the missing content in the requested page. Disable actions that need a connection and leave local actions available. Keep the guide panel separate from PWA installation prompts.

### 5. Run the acceptance tests after implementation

- [x] **Transfer budget.** Repeat the clean-profile Network traces in desktop and mobile viewport sizes with throttling. Before the download action, verify zero requests for the guide JSON and the full offline renderer, including after worker activation. Verify the full package is fetched after the action and assets are reused on subsequent visits. Record transfer sizes against the baseline.
- [x] **Download and storage.** Test a first download, cancellation, corrupt or incomplete response, failed asset request, and a storage write failure. Verify **Staženo** only after completion, then restart the browser and retest the saved guide. Verify removal returns the UI to **Není staženo** and leaves normal online browsing working.
- [x] **On the trail.** Download from home before visiting the itinerary or details. Close the app, disconnect, reopen, and exercise every filter, a grouped point, a standalone point, direct URL refreshes, the mobile menu, and geolocation. Repeat without a saved guide and at an unknown URL.
- [x] **Updates and upgrades.** Use a controlled fixture where one point detail changes. Verify same-version, changed-version, timeout, repeated reconnect, and manual check behavior. Verify an interrupted replacement leaves the old guide readable and a successful one activates the new data. Upgrade from the previous production worker on the same origin with a real saved guide and verify offline access before and after the replacement is ready.
- [x] **Visual and accessibility regression.** Compare the before and after screenshots at narrow mobile, standard mobile, and desktop widths. Verify that the header and guide panel fit the site, the first-visit tip is dismissible, steady-state status adds no row, and itinerary cards, details, footer, online galleries, and navigation retain their existing appearance and behavior. Check keyboard access, focus, offline labels, and state announcements.
- [x] **Local verification.** Production build, targeted strict TypeScript and ESLint checks, and the Chrome and Edge browser suite passed.
- [ ] **Release gate.** Run the HTTPS Preview checks in desktop Chrome and Edge and on physical Android Chrome and iOS Safari, including installed cold launch and a same-origin worker upgrade. Verify the updated public instructions on Preview and record the results before merging.

### Local acceptance results

- When an earlier worker controls the new page, starting a download checks worker compatibility and asks the browser to update it if necessary. A local same-origin test verified recovery without clearing browser storage. The delete action is disabled before a guide is saved and after removal.

- The install action and Safari instructions are inside the header dialog. The page no longer renders a standalone installation banner. Local preview detects a rebuild and asks for a restart before serving HTML from the earlier build.

- A clean profile on the previous build requested 14 shell assets before user interaction, about 92 KB gzipped. The current worker installs a 412-byte gzipped fallback. Under throttling, home, itinerary, and point-detail visits requested neither guide JSON nor the full offline renderer before explicit download. These figures are for the worker precache payload and exclude the normal page assets and worker script.
- Browser tests used the live 155-point download and controlled faults for cancellation, invalid JSON, failed assets, and IndexedDB write errors. All seven itinerary filters, grouped and standalone point URLs, geolocation, removal, and offline direct navigation passed. A fresh Chrome process opened the itinerary and a direct point URL using the saved profile after the server disconnected.
- A same-origin upgrade kept the previous worker's downloaded guide usable offline. The guide panel offers **Obnovit offline soubory** to switch to the current shell without advertising a content update. A failed update kept the old guide. A successful update reused matching shell files.
- The same export produced the same ETag across the baseline and new builds. A fixture detail edit changed it. A due reconnect check ran once, showed amber without opening the dialog, and kept the confirmed state after a later timeout.
- The local screenshot comparison used the prior production build as the content reference. Checked the 65 px header and page fit at 390, 768, and 1280 px, and the offline bottom sheet and menu at 320 px. The footer wraps at narrow widths. Keyboard Escape returned focus to the guide button.
