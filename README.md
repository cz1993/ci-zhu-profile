# Ci Zhu — Data & AI Leader

Ci Zhu’s personal site covers enterprise data delivery, AI engineering,
open-source work and academic training.

**Live site** [ci-zhu.com](https://ci-zhu.com)

`cz1993.com` remains active as a permanent, path-preserving redirect so existing
links continue to work while traffic and analytics converge on the canonical
domain.

## Highlights

- One searchable 3D network with 12 concepts, 29 tools and practices, and 15 outcomes
- Public feedback on any node, with browser-based withdrawal and owner review
- Separate views of business impact and operating scale
- Leadership, engineering and business perspectives, including team composition
- Six featured cases across three areas, a further commerce case linked from the map and three field notes
- Server-rendered articles, profile metadata and an XML sitemap
- Leadership, change management, and four AI engineering capabilities
- MirrorArc technical alpha, MetricGraph synthetic demo, VCRS public preview and the [VibeRoll browser game](https://ci-zhu.com/viberoll/)
- University of Waterloo and Smith School of Business education and five professional certificates
- Light and dark themes, responsive layouts, keyboard navigation and reduced-motion support

## Stack

- React 19 and Next.js App Router APIs
- [vinext](https://github.com/cloudflare/vinext) and Vite
- Cloudflare Workers
- TypeScript and CSS

## Local development

Node.js 22.13 or newer is required.

```bash
npm ci
npm run build
# Apply pending local migrations as described below before trying feedback.
npm run dev
```

Run npm from the project root. The local `.npmrc` keeps the cache in `.npm-cache/`.

Use the URL printed by vinext. For the built Worker and local D1, run
`npm run start -- --port 3032` and open [the local site](http://127.0.0.1:3032).
Stop that preview before rebuilding its files.

### Local visitor feedback

The `DB` binding is declared in `.openai/hosting.json`. After the initial build,
apply each pending SQL file in `drizzle/` once, in numerical order. For example,
run this command for the first file on a fresh local database.

```bash
npx wrangler d1 execute DB --local --config dist/server/wrangler.json \
  --persist-to .wrangler/state --file drizzle/0000_node_feedback.sql
```

Next apply `0001_reports.sql` and `0002_endorsement_reports.sql` the same way.
Skip files already applied. Dev and the built local preview share the project’s
local database. The automated tests use a separate in-memory database.

### Feedback and moderation

The Worker accepts same-origin submissions at `/api/feedback/<node-id>`.
Endorsements and comments appear immediately. A random HTTP-only browser cookie
allows a visitor to withdraw an endorsement and remove their own comment. The
database stores the hash of that random ID. Clearing the cookie loses access
to earlier submissions. The first submission uses Web Locks to coordinate
cookie creation across tabs. Browsers that block cookies or lack Web Locks can
still read feedback. Display names are optional and unverified. An endorsement
counts a browser, and one person can use more than one browser.

Use the private `FEEDBACK_REVIEW_KEY` at `/moderate` on the
chosen host. Enter a random value of at least 32 characters in that host’s secret
store before opening submissions. Keep the value out of source and client builds.
For local review only, use an ignored `.dev.vars` file and restart development.
Loopback accepts test submissions without a key. The review API always requires it.
Other hosts keep new submissions disabled until the key is configured.

A report flags a comment or an endorsement count for the owner. The owner can
hide and restore individual entries, dismiss reports and lock the screen. A count
report covers the topic as a whole. Hiding one endorsement leaves the others visible.
Feedback is fetched on demand and excluded from search metadata and shared caches.

## Validation

```bash
npm run check
npm run profile:check
npm run test:profile
npm test
```

## Deployment

For an approved direct Cloudflare release, use the assigned D1 database.
Set the build variable `PROFILE_D1_DATABASE_ID` to its real ID, apply pending
migrations to that database and configure the review secret in the Worker
environment. The placeholder ID is only for Sites and local testing. Then use the
target account for deployment.

```bash
npx wrangler login
npm run deploy
```

The Worker configuration is committed in `wrangler.jsonc`. `ci-zhu.com` is the
canonical production domain. The Worker sends HTTP traffic on this hostname,
its `www` variant and both legacy domains to the HTTPS URL, preserving paths and
query strings. Local development uses the compatibility date supported by the
pinned workerd. Production builds retain the date in `wrangler.jsonc`.

The Codex and ChatGPT Sites project keeps its identity in `.openai/hosting.json`.
The build copies the manifest and migrations to `dist/.openai/`. Sites supplies
its own database binding when published. Keep the direct-deployment variable
unset for that build. A direct Cloudflare deployment and a Sites publication
are separate releases. Feedback belongs to the bound database. Separate
databases do not synchronize. Check the intended public host before inviting
visitors to contribute.

### VibeRoll releases

The fourth project links to [VibeRoll](https://github.com/cz1993/viberoll).
`npm ci` installs the versioned web archive and checks it against the lockfile.
Keep Git symlinks enabled. The `public/viberoll` link exposes the package's
static site to Vite, which copies the game into `dist/client/viberoll/`.
The Worker redirects visitors arriving on other domains before loading the
game so their browser saves stay on one origin.

The homepage preview in `app/viberoll-preview.tsx` uses the game's
`art/valley.webp` backdrop and three sprite strips in `public/viberoll-preview/`.
The traveller and fox poses come from the VibeRoll 0.1.4 title screen and the
fire frames from its pixelfx campfire. Each PNG stores one horizontal row of
frames. Keep its frame count in sync with the corresponding `Sprite` element.
The preview pauses offscreen and shows a still campsite with reduced motion.

To upgrade, install the new GitHub release archive with
`npm install --save-dev --save-exact <archive-url>`. Check the archive digest
against the release. Run the tests and preview the built Worker. Follow
**Play VibeRoll**, collect a discovery, prompt again and reload to check the
save. Commit both npm manifests. To roll back, restore the previous manifests
and redeploy after checking save compatibility.

## Content management

Edit the public copy in `content/site.ts`, the full cases in
`content/case-details.ts`, the grouped work in `content/connections.ts` and the
network in `content/universe.ts`. The academic examples and further reading
in `content/foundations.ts` appear in both the map and the server-rendered academic index. Use consistent case IDs across these files. Keep employer names in the employment history.
Describe projects and results independently in the highlights and case studies.

Keep editorial source packages out of Git and public
assets. Keep published slugs stable. The sitemap and page metadata come from
the same content. Update the rendered route tests when adding a page.

The homepage lives in `app/page.tsx`. Each route in `content/universe.ts`
relates a concept and a practice to a result. The map merges shared nodes and
links. Keep IDs stable because feedback and `#map-<node-id>` links use them.
Explain the relevance of an idea without implying a specific course or method
was used on a project unless that information is documented.

`app/network.ts` contains positions, projection and label placement. `app/graph.tsx`
handles rotation, zoom and keyboard navigation. Visitors can start with any
node and inspect its connections in `app/capability-map.tsx`. Each triangle joins
a hatched sphere (knowledge), a blue cube (experience) and a slate octahedron
(outcome). Outcomes have twice the base diameter. Keep the result name on
the graph and put figures, scope and qualifications in its searchable details.
With JavaScript disabled, the SVG and topic index link to the underlying
cases, projects and academic entries.

On the homepage the map highlights one outcome and its neighbours for six
seconds at a time. Previous and next step through the outcomes. Select the
title to inspect the result, or use Explore map to browse all topics. Hovering
over a node, keyboard focus, dragging, opening the explorer or scrolling the
map out of view suspends the tour. Manual pause persists while browsing the map.

`app/illustrations.tsx` pairs each project with its own six-second scene.
MirrorArc's journal uses the public catalog artwork from
`MirrorArc/src/mirrorarc/catalog_assets/reflection.jpg`, copied to
`public/mirrorarc-reflection.jpg`. MetricGraph's cube and VCRS's robots are
inline SVGs. The VibeRoll sprites are described above. The shared controls
in `app/project-preview.tsx` pause each scene when it leaves the viewport
and preserve manual pauses. Each preview has a still version for reduced
motion and browsers without JavaScript.

The work diagrams in `app/illustrations.tsx` explain the three work areas.
The backtest graphic and the case use the same data. The
Experience comparisons show what remains as a percentage of the original
count or duration. On supported browsers, scrolling moves the diagrams, the
career timeline and the reading progress bar in either direction. Reduced
motion starts the map paused and keeps the rest of the page still.

Select Graph theory to compare BFS and DFS paths to Optimization. Both searches
use the same neighbour order on the map’s undirected links. Each link counts
as one step. The highlighted path shows the connections found by each search.
It does not represent a delivery sequence or a causal relationship.

The first visit follows the browser’s colour preference. The switch in the
header and the expanded map saves a choice locally when storage is available.
The CSS variables in `app/globals.css` supply both the vector drawings and the
canvas. Switching themes preserves the camera, selection and comment draft.

For browser checks, verify the spotlight wraps in both directions and holds
while reading a node. Scroll down and back up through the diagrams with motion
enabled, then repeat with reduced motion. Focus a node with the keyboard and
press Escape. The tooltip should close and the node should stay in place for
more than six seconds. Tab away and verify the tour resumes. Use the arrows
and Enter on a node. Search for graph theory and follow paths to several
outcomes. Verify rotation, zoom, reset, Escape, mobile touch targets and the
topic index. In a disposable database, post from one browser and check hover,
reporting and ownership from another.

The facts behind the profile, and a check that the site and other profile
surfaces still agree with them, are in [`profile/`](profile/README.md). Run
`npm run profile:check` after any content change.

## License

All rights reserved. The source is public for portfolio review and learning;
reuse of Ci Zhu's personal content, portrait, or institutional branding is not
granted.
