# Ci Zhu — Data & AI Leader

Ci Zhu’s personal site covers enterprise data delivery, AI engineering,
open-source work and academic training.

**Live site** [ci-zhu.com](https://ci-zhu.com)

`cz1993.com` remains active as a permanent, path-preserving redirect so existing
links continue to work while traffic and analytics converge on the canonical
domain.

## Highlights

- Interactive WebGL terrain, sphere and helix with a static fallback
- Leadership, engineering and business perspectives, including team composition
- Six linked case studies under `/work` and three field notes under `/notes`
- Server-rendered articles, profile metadata and an XML sitemap
- Leadership, change management, and four AI engineering capabilities
- MirrorArc technical alpha, MetricGraph synthetic demo, and VCRS public preview
- University of Waterloo and Smith School of Business education
- Responsive layouts, accessible navigation, and reduced-motion support

## Stack

- React 19 and Next.js App Router APIs
- [vinext](https://github.com/cloudflare/vinext) and Vite
- Cloudflare Workers
- TypeScript and CSS

## Local development

Node.js 22.13 or newer is required.

```bash
npm install
npm run dev
```

Run npm from the project root. The local `.npmrc` keeps the cache in `.npm-cache/`.

The local site runs at the URL printed by vinext, normally
`http://localhost:3001`.

## Validation

```bash
npm run check
npm run profile:check
npm run test:profile
npm test
```

## Deployment

For an approved Cloudflare release, authenticate Wrangler with the target account and deploy.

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
The build copies the manifest to `dist/.openai/`. A Cloudflare deployment does
not save a version in Sites.

## Content management

Edit the public copy in `content/site.ts` and the full cases in
`content/case-details.ts`. Keep editorial source packages out of Git and public
assets. Keep published slugs stable. The sitemap and page metadata come from
the same content. Update the rendered route tests when adding a page.

The homepage lives in `app/page.tsx`. The interactive controls are in
`app/profile-shell.tsx` and `app/landscape.tsx`. The particle renderer is in
`app/particles.ts`. With reduced motion enabled the scene starts paused.
Without WebGL or JavaScript, the site shows `public/terrain.webp`.

The facts behind the profile, and a check that the site and other profile
surfaces still agree with them, are in [`profile/`](profile/README.md). Run
`npm run profile:check` after any content change.

## License

All rights reserved. The source is public for portfolio review and learning;
reuse of Ci Zhu's personal content, portrait, or institutional branding is not
granted.
