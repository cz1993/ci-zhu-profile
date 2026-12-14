import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { checkSurface, htmlText, loadConfig, normalize } from "../profile/check.mjs";

const projectRoot = new URL("../", import.meta.url);

async function render(pathname = "/", origin = "http://localhost") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${origin}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(pathname, origin), {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the complete public profile", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Ci Zhu \| Data &amp; AI Leader in Greater Toronto<\/title>/i);
  const { config } = loadConfig({ overlay: false });
  const visible = normalize(htmlText(html));
  assert.deepEqual(checkSurface(config, config.live[0], visible).failures, []);
  assert.match(visible, /I lead data strategy and analytics at Enercare/);
  assert.match(visible, /30% Shorter deployment cycles Enercare · Azure DevOps/);
  assert.match(visible, /knowledge assistant pilot with human review/);
  assert.match(visible, /synthetic metadata/i);
  assert.match(visible, /no vendor endorsement/);
  assert.match(html, /MirrorArc/);
  assert.match(html, /University of Waterloo/);
  assert.match(html, /Smith School of Business/);
  assert.match(html, /src="\/ci-zhu-portrait\.webp"/);
  assert.match(html, /rel="canonical" href="https:\/\/ci-zhu\.com\/"/);
  assert.match(html, /property="og:image" content="https:\/\/ci-zhu\.com\/og\.png"/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("server-renders the notes index", async () => {
  const response = await render("/notes");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Field notes/i);
  assert.match(html, /Governed knowledge beats another chatbot/i);
  assert.match(html, /Return to profile/i);
});

test("redirects every legacy hostname to the canonical domain", async () => {
  for (const origin of [
    "http://ci-zhu.com",
    "https://www.ci-zhu.com",
    "https://cz1993.com",
    "https://www.cz1993.com",
  ]) {
    const response = await render("/notes?utm_source=legacy", origin);
    assert.equal(response.status, 308);
    assert.equal(
      response.headers.get("location"),
      "https://ci-zhu.com/notes?utm_source=legacy",
    );
  }
});

test("keeps public repository metadata and content centralized", async () => {
  const [packageJson, content, layout, readme, worker, wrangler] = await Promise.all([
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../content/site.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
    readFile(new URL("../wrangler.jsonc", import.meta.url), "utf8"),
  ]);

  assert.match(packageJson, /"name": "ci-zhu-profile"/);
  assert.match(packageJson, /"deploy": "vinext deploy --name ci-zhu-profile"/);
  assert.match(content, /github\.com\/cz1993\/MirrorArc/);
  assert.match(layout, /default: seo.title/);
  assert.match(layout, /metadataBase: new URL\(profile.links.website\)/);
  assert.match(readme, /\[ci-zhu\.com\]\(https:\/\/ci-zhu\.com\)/);
  assert.match(worker, /PRIMARY_HOSTNAME = "ci-zhu\.com"/);
  assert.match(wrangler, /"pattern": "ci-zhu\.com"/);
  assert.match(wrangler, /"pattern": "cz1993\.com"/);

  await assert.rejects(access(new URL("app/_sites-preview", projectRoot)));
});

const readingPaths = [
  "/notes",
  "/notes/governed-knowledge-over-another-chatbot",
  "/notes/fabric-migration-is-an-operating-model",
  "/notes/from-ai-demo-to-enterprise-system",
  "/work/fabric", "/work/integration", "/work/commerce",
  "/work/rag", "/work/forecast", "/work/agent-skills",
];
const origin = "https://ci-zhu.com";

test("publishes the canonical sitemap and keeps the existing public crawler access", async () => {
  const robots = await render("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(robots.headers.get("content-type"), /text\/plain/);
  assert.equal((await robots.text()).trim().toLowerCase(),
    "user-agent: *\nallow: /\n\nsitemap: https://ci-zhu.com/sitemap.xml");

  const sitemap = await render("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type"), /xml/);
  const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls.sort(), ["/", ...readingPaths].map(path => origin + path).sort());
});

test("every public reading page has its own server HTML, metadata, author and crawlable link", async () => {
  const titles = new Set();
  const descriptions = new Set();
  const { config } = loadConfig({ overlay: false });
  const identity = config.identity;
  let home;
  for (const path of ["/", ...readingPaths]) {
    const response = await render(path, origin);
    assert.equal(response.status, 200, path);
    assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex/i);
    const html = await response.text();
    const head = html.split("</head>")[0];
    const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    const url = origin + path;
    if (path === "/") home = markup;
    else assert.ok(home.includes(`href="${path}"`), path);
    assert.equal(markup.match(/<h1\b/g)?.length, 1, path);
    assert.equal(head.match(/rel="canonical"/g)?.length, 1, path);
    assert.ok(head.includes(`rel="canonical" href="${url}"`), path);
    assert.ok(head.includes(`property="og:url" content="${url}"`), path);
    assert.doesNotMatch(head, /noindex/i);
    const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = head.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(title?.includes(identity.name) && description, path);
    assert.ok(head.includes(`name="twitter:title" content="${title}"`), path);
    assert.ok(head.includes(`property="og:description" content="${description}"`), path);
    assert.ok(!titles.has(title) && !descriptions.has(description), path);
    titles.add(title);
    descriptions.add(description);

    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(json, path);
    const { "@graph": graph, "@context": context } = JSON.parse(json);
    assert.equal(context, "https://schema.org");
    const node = type => graph.find(item => item["@type"] === type);
    const author = node("Person");
    assert.equal(author.name, identity.name);
    assert.equal(author.url, origin + "/");
    if (path === "/") {
      assert.equal(node("ProfilePage").mainEntity["@id"], author["@id"]);
      assert.equal(node("WebSite").url, origin + "/");
      assert.equal(author.jobTitle, config.roles[0].title);
      assert.deepEqual(author.sameAs.sort(), [identity.links.github, identity.links.linkedin].sort());
    } else {
      const article = node(path === "/notes" ? "CollectionPage" : path.startsWith("/work/") ? "Article" : "BlogPosting");
      assert.equal(article.url, url);
      assert.equal(article.author["@id"], author["@id"]);
      if (path !== "/notes") {
        assert.match(markup, /class="byline"/);
        assert.match(markup, /<section><h2>/);
        assert.match(markup, /class="related"/);
      }
      const visible = normalize(htmlText(markup));
      assert.deepEqual(checkSurface(config, {id: path}, visible).failures, []);
      if (path === "/work/rag") assert.match(visible, /deployed the assistant as a pilot with human review/);
      if (path === "/work/agent-skills") assert.match(visible, /30% shorter deployment cycles after introducing Azure DevOps pipelines and the standard release process/);
      if (path === "/work/fabric") assert.match(visible, /approximately 600 legacy Power BI Pro licences/);
    }
  }
});

test("missing pages and unknown case and note slugs return a useful 404", async () => {
  for (const path of ["/does-not-exist", "/work/unknown", "/notes/unknown"]) {
    const response = await render(path, origin);
    assert.equal(response.status, 404, path);
    const html = await response.text();
    assert.match(html, /Page not found/);
    assert.match(html, /href="\/#work"/);
  }
});

test("the Worker build retains the existing Sites manifest", async () => {
  const manifest = file => readFile(new URL(file, projectRoot), "utf8");
  assert.equal(await manifest("dist/.openai/hosting.json"), await manifest(".openai/hosting.json"));
});
