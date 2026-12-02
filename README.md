# Na Stezce Českem · Orlické hory

A hiking guide for the Orlické hory stage of Stezka Českem. The public site provides an itinerary, point details, a route map with a GPX download, a blog, and FAQs. Hikers can download the itinerary and text details for use without a connection.

## Stack and data

The application lives at the repository root. It uses Astro 5 with server rendering on Vercel, React 19 for the administration and downloaded offline guide, and Supabase for application data, photo storage, and authentication.

**Supabase is the single source of truth for application data.** There is no Google Sheets integration or sync step. The GPX file and site artwork are static assets in [public](public/).

| Supabase resource | Purpose |
| --- | --- |
| `points` | Route points, kilometre markers, coordinates, categories, and point types |
| `point_details` | Extended point data, location grouping, and photo references linked by `point_id` |
| `faq`, `posts` | FAQ entries and blog articles, including publication status |
| `settings` | Site-wide settings |
| `feedback` | Submissions from the public feedback form |
| Storage bucket `images` | Point photos and their thumbnails |

## Local setup

Use Node.js 24 and run commands from the repository root.

```bash
npm ci
```

Create a local `.env` in the repository root:

```dotenv
PUBLIC_SUPABASE_URL=
PUBLIC_SUPABASE_ANON_KEY=
```

The public Supabase key is used by both Astro and the browser. Supabase Auth and Row Level Security control access to admin operations and data. For the photo backfill's apply mode, configure `SUPABASE_SERVICE_ROLE_KEY` locally. Keep it private and out of the browser and Git.

```bash
npm run dev
```

Astro prints the local URL, usually `http://localhost:4321`. For a production build and local preview:

```bash
npm run build
npm run preview
```

The preview serves the Vercel build at `http://127.0.0.1:4173` by default. Restart preview after rebuilding. Use the same hostname and port throughout offline testing because service workers and browser storage are scoped to the origin.

## Application behavior

- **Itinerary** (`/itinerar`). Astro renders the first view on the server. The default view includes pre-rendered category lists for instant switching. A direct category link renders its selected list first and loads the other lists in the background. Filter URLs are shareable and work with browser history.
- **Point details** (`/bod/[slug]`). Details support standalone points and groups of points at the same location. The gallery loads JPEG thumbnails first and loads the larger JPEG when a visitor selects a photo. New uploads create both files in Storage. Each photo uses one database reference and the app derives its thumbnail path from that reference.
- **Map** (`/mapa-etapy`). The page embeds the Mapy.com route and offers the static [Orlické hory GPX](public/routes/orlicke-hory.gpx) download.
- **Administration** (`/admin`). The React app manages point details and photos, FAQs, blog posts, and site settings. The FAQ and blog editors provide visual rich-text editing and save Markdown. The public pages sanitize rendered answers and articles. A blank blog slug is generated from the title on save.
- **Public theme**. [BaseLayout](src/layouts/BaseLayout.astro) shares the header and footer and applies [public theme tokens](src/styles/public-theme.css). The admin has its own styling.

## Downloaded offline guide

Installing the PWA and downloading the guide are separate actions. Visitors can download the guide from the header in a regular browser tab or in the installed app.

The [offline guide endpoint](src/pages/api/offline-guide.json.ts) returns a versioned snapshot of itinerary and point data. The browser stores it in IndexedDB and caches the files needed to render it. The build generates the service worker’s offline asset list. When navigation cannot reach the server, the worker can serve the offline shell while preserving the original URL. The shell uses the shared itinerary and point-detail views with downloaded data.

The downloaded guide supports category filters and text details. The interactive map and photo galleries require a connection. When an updated guide is available, the visitor can choose when to download it.

To test locally, use the production preview. Download the guide, wait for **Staženo**, disable network access, and open the itinerary and a direct point URL. See the [offline guide](src/docs/offline-pwa.md) and [implementation checklist](src/docs/offline-pwa-implementation-checklist.md) for additional test scenarios.

## Commands and deployment

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Astro development |
| `npm run build` | Create the Vercel build, including offline shell assets |
| `npm run preview` | Serve the built app locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Format project files with Prettier |
| `npm run backfill:point-photos` | Count existing photo references eligible for a size backfill without writing to Supabase |
| `npm run backfill:point-photos -- --apply` | Create both image sizes and update eligible references while retaining the original files |

[`migrate-point-details.ts`](src/scripts/migrate-point-details.ts) is a legacy data migration. Routine development and deployment use the existing Supabase tables.

Vercel builds from the repository root. Set the two public Supabase variables in the corresponding Vercel environments. [astro.config.mjs](astro.config.mjs) configures the server adapter and offline build integration. [vercel.json](vercel.json) defines production caching headers, which can affect when content edits become visible.

Apply the [point creation migration](supabase/migrations/20261202000000_create_admin_point.sql) to the target Supabase database before deploying the **Přidat bod** feature. The function runs with the signed-in role's permissions and requires the admin policies to allow inserts into both `points` and `point_details`.

## Where to look

| Path | Contents |
| --- | --- |
| [src/pages](src/pages/) | Public routes, admin entry, and API routes |
| [src/components](src/components/) | Public UI and shared online/offline guide views |
| [src/admin](src/admin/) | React administration, forms, and Supabase services |
| [src/lib](src/lib/) | Supabase clients, content helpers, and offline guide logic |
| [src/scripts](src/scripts/) | Build, preview, and data maintenance scripts |
| [src/types](src/types/) and [src/utils](src/utils/) | Domain types, grouping, slug, and image helpers |
| [src/styles](src/styles/) | Shared CSS and public design tokens |
| [src/docs](src/docs/) | Roadmap, rebranding notes, and offline implementation docs |
