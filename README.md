# Ci Zhu — Data & AI Leader

The source for Ci Zhu's interactive personal profile: a portfolio of enterprise
data delivery, AI engineering, open-source work, and applied academic training.

**Live site:** [ci-zhu.com](https://ci-zhu.com)

`cz1993.com` remains active as a permanent, path-preserving redirect so existing
links continue to work while traffic and analytics converge on the canonical
domain.

## Highlights

- Audience-aware profile views for leadership, engineering, and business
- Six professional cases across enterprise data platforms, analytics, and applied AI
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

Run npm from the project root: `.npmrc` keeps npm's download cache in
`.npm-cache/` here, so dependencies and their cache stay inside this folder.

The local site runs at the URL printed by vinext, normally
`http://localhost:3001`.

## Validation

```bash
npm run check
npm test
```

## Deployment

Authenticate Wrangler with the target Cloudflare account, then deploy:

```bash
npx wrangler login
npm run deploy
```

The Worker configuration is committed in `wrangler.jsonc`. `ci-zhu.com` is the
canonical production domain; its `www` hostname and the legacy `cz1993.com`
hostnames redirect to it before rendering.

## Content management

Public profile copy is centralized in `content/site.ts`; expanded case bodies are in
`content/case-details.ts`. Editorial source packages remain outside the public application
and must not be committed or copied into public assets. Page structure and
interactions live in `app/profile-shell.tsx`, with the visual system in
`app/globals.css`.

The facts behind the profile, and a check that the site and other profile
surfaces still agree with them, are in [`profile/`](profile/README.md). Run
`npm run profile:check` after any content change.

## License

All rights reserved. The source is public for portfolio review and learning;
reuse of Ci Zhu's personal content, portrait, or institutional branding is not
granted.
