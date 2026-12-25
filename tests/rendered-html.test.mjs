import assert from "node:assert/strict";
import { access, readFile, readdir, stat } from "node:fs/promises";
import test from "node:test";
import { findPath } from "../app/traversal.mjs";
import { checkSurface, htmlText, loadConfig, normalize } from "../profile/check.mjs";

const projectRoot = new URL("../", import.meta.url);

async function render(pathname = "/", origin = "http://localhost", fetchAsset) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${origin}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(pathname, origin), {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: fetchAsset ?? (async () => new Response("Not found", { status: 404 })),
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
  assert.match(visible, /I lead data and AI teams across business and IT/);
  assert.match(visible, /30% Shorter deployment cycles Reusable pipelines automate checks and cut manual steps/);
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

const employers = /\b(?:Enercare|LG|Online Business Solutions)\b|data-company/i;

test("highlights and three work areas are employer-free and link to the six cases", async () => {
  const html = (await (await render()).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const intro = html.slice(html.indexOf('class="hero"'), html.indexOf('id="experience"'));
  assert.doesNotMatch(intro, employers);
  assert.doesNotMatch(intro, /10–15%|60 hours|600 legacy|Departments served|Systems connected|Departments on one data roadmap|Types of systems integrated/);
  const work = intro.slice(intro.indexOf('id="work"'));
  assert.equal(work.match(/<article\b/g)?.length, 3);
  const applications = [...work.matchAll(/class="applications">([\s\S]*?)<\/div>/g)]
    .map(([, group]) => [...group.matchAll(/href="\/work\/([^"]+)"/g)].map(([, slug]) => slug));
  assert.deepEqual(applications, [
    ["fabric", "integration"], ["forecast", "map-intelligence"], ["rag", "agent-skills"],
  ]);
  assert.match(work, /At least 8× as many people/);
  assert.match(work, /conflicting and duplicate dashboard measures by 70%/);
  assert.doesNotMatch(work, /Automate recurring reports|Trace a customer journey/);
  for (const id of ["smith","waterloo","credentials","decisions","platforms","applied-ai"]) {
    assert.ok(html.includes('id="' + id + '"'), id);
  }
  assert.match(html, /<h3>Enercare<\/h3>/);
  assert.match(html, /<h3>LG Electronics<\/h3>/);
});

test("the leadership view shows the current team by function and explains how Ci leads", async () => {
  const html = await (await render()).text();
  const experience = normalize(htmlText(html.slice(html.indexOf('id="experience"'), html.indexOf('id="education"'))));
  assert.match(experience, /team changes in 2026.*eight engineers.*mix of direct and dotted-line reports/);
  assert.match(experience, /3 Data Engineers 3 Data Analytical Engineers 2 AI Engineers/);
  assert.match(experience, /Enercare.*team of eight across data engineering, analytics and AI/);
  assert.doesNotMatch(experience, /full-time engineers|contractors|Power BI developers/i);
  assert.match(experience, /How I lead.*influence.*transparent.*motivated.*Share knowledge/);
});

test("career entries link each result to its evidence and expand only the current role by default", async () => {
  const html = (await (await render()).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const career = html.slice(html.indexOf('class="timeline"'), html.indexOf('class="expertise"'));
  const [current, earlier] = [...career.matchAll(/<article>([\s\S]*?)<\/article>/g)].map(match => match[1]);
  assert.match(current, /Enercare[\s\S]*<details open(?:="")?><summary>Responsibilities and results/);
  assert.match(earlier, /LG Electronics[\s\S]*<details><summary>Responsibilities and results/);
  assert.match(current, /8×[\s\S]+70%[\s\S]+20–25%[\s\S]+30%[\s\S]+pilot with human review/);
  assert.match(earlier, /100\+ files daily[\s\S]+90%[\s\S]+XGBoost, LSTM and random forest/);
  assert.doesNotMatch(career, /1,500|MAP intelligence|map-intelligence|agent-skills/);
  for (const [, path, section] of career.matchAll(/href="(\/work\/[^"#]+)(?:#([^"]+))?"/g)) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    if (section) assert.ok((await response.text()).includes('id="' + section + '"'), section);
  }
});

test("both groups of highlights expose their measures, scope and supporting links before hydration", async () => {
  const html = (await (await render()).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const highlights = html.slice(html.indexOf('id="highlights"'), html.indexOf('id="work"'));
  const cards = [...highlights.matchAll(/<a href="([^"]+)">([\s\S]*?)<\/a>/g)];
  assert.equal(cards.length, 6);
  const expected = [
    ["/work/fabric", /20–25% Average platform cost savings .*retired legacy licences/],
    ["/work/integration#reporting", /90% Less time from data to decision .*six product managers/],
    ["/work/rag#release-controls", /30% Shorter deployment cycles .*automate checks and cut manual steps/],
    ["/work/fabric#self-service", /8× Platform adoption Minimum growth in users .*self-service reporting/],
    ["/work/integration#shared-measures", /70% Fewer conflicting or duplicate KPIs .*shared dashboard model/],
    ["/work/agent-skills#agent-delivery", /1,500\+ Pull requests delivered .*eight AI agents/],
  ];
  for (const [index, [, href, body]] of cards.entries()) {
    assert.equal(href, expected[index][0]);
    assert.match(normalize(htmlText(body)), expected[index][1]);
    const [path, anchor] = href.split("#");
    if (anchor) {
      const target = path ? await (await render(path)).text() : html;
      assert.ok(target.includes('id="' + anchor + '"'), href);
    }
  }
});

test("the theme preference loads before the site and the map has a static blueprint", async () => {
  const html = await (await render()).text();
  const head = html.split("</head>")[0];
  assert.match(head, /localStorage\.getItem\("cz-theme"\)/);
  assert.match(head, /prefers-color-scheme: dark/);
  assert.match(html, /class="drawing-guides"/);
  assert.match(html, /class="drawing-caption"/);
  assert.match(normalize(htmlText(html)), /56 nodes · 125 links/);
});

test("five featured credentials agree with the visible profile and verification links", async () => {
  const html = await (await render()).text();
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
  const person = JSON.parse(json)["@graph"].find(item => item["@type"] === "Person");
  const { config } = loadConfig({ overlay: false });
  const visible = normalize(htmlText(html));
  assert.deepEqual(checkSurface(config, { expects: ["certifications"] }, visible).failures, []);
  assert.equal(person.hasCredential.length, 5);
  assert.equal(config.certifications.filter(item => item.url).length, 3);
  assert.equal(person.knowsAbout.length, 41);
  for (const topic of person.knowsAbout) assert.ok(visible.includes(normalize(topic)), topic);
  for (const item of config.certifications) {
    const record = person.hasCredential.find(credential => credential.name === item.title);
    assert.ok(record, item.id);
    assert.ok(html.includes('id="' + item.id + '"'));
    assert.ok(visible.includes(item.title));
    assert.ok(html.includes('dateTime="' + item.issued + '"') || html.includes('datetime="' + item.issued + '"'));
    if (item.url) {
      assert.equal(record.identifier, item.credentialId);
      assert.equal(item.url, "https://learn.microsoft.com/en-us/users/cz27/credentials/" + item.credentialId.toLowerCase());
      assert.equal(record.url, item.url);
      assert.ok(html.includes('href="' + item.url + '"'));
      assert.ok(htmlText(html).includes(item.number));
      assert.ok(visible.includes(item.credentialId));
      assert.ok(html.includes(item.expires));
    } else {
      assert.equal(record.url, "https://ci-zhu.com/#" + item.id);
      assert.equal(record.identifier, undefined);
    }
  }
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
  "/work/rag", "/work/forecast", "/work/map-intelligence", "/work/agent-skills",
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
  assert.deepEqual(urls.sort(), ["/", "/viberoll/", ...readingPaths].map(path => origin + path).sort());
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
        assert.match(markup, /<section(?: id="[^"]+")?><h2>/);
        assert.match(markup, /class="related"/);
      }
      const visible = normalize(htmlText(markup));
      assert.deepEqual(checkSurface(config, {id: path}, visible).failures, []);
      if (path.startsWith("/work/")) assert.doesNotMatch(html, employers, path);
      if (path === "/work/rag") {
        assert.match(visible, /deployed the assistant as a pilot with human review/);
        assert.match(visible, /reusable Azure DevOps pipelines shortened deployment cycles by 30%/i);
        assert.match(visible, /before introducing AI agents/);
        assert.doesNotMatch(visible, /1,500/);
      }
      if (path === "/work/map-intelligence") {
        assert.match(visible, /minimum advertised price/i);
        assert.match(visible, /four-week backtest.*10% of pairs would have caught 35% of new exceptions.*3.5×/);
        assert.match(visible, /only information available at the start of that week/);
        assert.match(visible, /2% of new exceptions and could not receive a score/);
        assert.doesNotMatch(visible, /[$€£]|\b(?:CAD|USD|SKU|Shopify|Magento|PayPal|Salesforce)\b/i);
        assert.deepEqual([...markup.matchAll(/class="comparison-track"[^>]*><div style="width:(\d+)%/g)]
          .map(match => Number(match[1])), [10, 35]);
      }
      if (path === "/work/forecast") {
        for (const term of ["XGBoost", "random forest", "LSTM", "feature store", "hyperparameter tuning",
          "retailer and category", "model drift", "retrain", "MAPE of 10.8"]) assert.ok(visible.includes(term), term);
      }
      assert.doesNotMatch(visible, /10–15%|60 hours|600 legacy/);
      if (path === "/work/agent-skills") {
        assert.match(visible, /separate workspaces/);
        assert.match(visible, /reviewer who did not write the change/);
        assert.doesNotMatch(visible, /30%/);
        assert.match(visible, /eight AI agents that delivered over 1,500 pull requests/);
        assert.doesNotMatch(visible, /1,500 (?:merged|approved)/);
      }
      if (path === "/work/fabric") {
        assert.match(visible, /Through 2026, I calculated average cost savings of 20–25%/);
        assert.match(visible, /I led my engineering team through the design, implementation and validation/);
        assert.doesNotMatch(visible, /The engineering team implemented|[0-9]+\+? users/);
        for (const term of ["capacity metrics", "time window", "Spark pool", "Fabric artifact", "Parquet",
          "pipeline schedules", "at least 8× its original user base"]) assert.ok(visible.includes(term), term);
        assert.match(visible, /database objects and SQL queries/);
        assert.match(visible, /adjusted reservation plans/);
      }
      if (path === "/work/integration") {
        assert.match(visible, /time from raw data to a decision fell by 90%/);
        assert.match(visible, /earlier SQL Server project/);
        assert.match(markup, /id="business-systems"/);
        assert.match(visible, /metadata-driven pipelines in Azure Data Factory and Microsoft Fabric/);
        assert.match(visible, /20\+ source systems.*conformed master model.*measures by 70%/);
        assert.match(visible, /medallion architecture.*bronze.*silver.*gold/);
        assert.match(visible, /Salesforce CRM/);
      }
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
  assert.equal(JSON.parse(await manifest(".openai/hosting.json")).d1, "DB");
  for (const sql of ["0000_node_feedback.sql","0001_reports.sql","0002_endorsement_reports.sql"]) {
    assert.equal(await manifest("dist/.openai/drizzle/" + sql), await manifest("drizzle/" + sql));
  }
});

test("the initial spotlight contains only the outcome and its connected techniques and knowledge", async () => {
  const html = (await (await render()).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const focus = html.match(/data-spotlight="([^"]+)"/)[1];
  assert.equal(focus, "platform-savings");
  const related = new Set([focus]);
  for (const [, a, b] of html.matchAll(/data-from="([^"]+)" data-to="([^"]+)"/g)) {
    if (a === focus || b === focus) related.add(a === focus ? b : a);
  }
  const vertices = [...html.matchAll(/data-node="([^"]+)" data-type="([^"]+)"([^>]*)>/g)];
  const visible = vertices.filter(([, , , attrs]) => !attrs.includes("data-dim"));
  assert.deepEqual(new Set(visible.map(([, id]) => id)), related);
  assert.equal(visible.filter(([, , type]) => type === "Outcome").length, 1);
  assert.equal(visible.filter(([, , type]) => type === "Knowledge").length, 3);
  assert.equal(visible.filter(([, , type]) => type === "Experience").length, 3);
  assert.deepEqual(vertices.filter(([, , , attrs]) => attrs.includes("data-lit")).map(([, id]) => id), [focus]);
});

function projectCards(html) {
  const cards = [...html.matchAll(/<article class="project" id="([^"]+)">([\s\S]*?)<\/article>/g)];
  assert.deepEqual(cards.map(([, id]) => id), ["mirrorarc", "metricgraph", "vcrs", "viberoll"]);
  return Object.fromEntries(cards.map(([, id, card]) => [id, card]));
}

test("VibeRoll follows VCRS and links to the installed game and public repository", async () => {
  const html = (await (await render()).text()).split("</main>")[0];
  const card = projectCards(html).viberoll;
  const { config } = loadConfig({ overlay: false });
  const project = config.projects.find(p => p.id === "viberoll");
  assert.equal(project.url, "https://github.com/cz1993/viberoll");
  assert.ok(card.includes('href="' + project.url + '"'));
  assert.match(card, /href="\/viberoll\/">Play VibeRoll<\/a>/);
  assert.match(card, /aria-label="VibeRoll [^"]+island\."/);
  assert.match(html, /data-topic="island-discoveries" href="#viberoll"/);
});

test("each project renders an accessible still preview with self-contained artwork", async () => {
  const html = (await (await render()).text()).split("</main>")[0];
  const captions = {
    mirrorarc: "Source Markdown Trace",
    metricgraph: "KPI Measure Reports",
    vcrs: "Code Review Merge",
    viberoll: "Prompt Verify Discover",
  };
  const ids = new Set();
  for (const [project, card] of Object.entries(projectCards(html))) {
    const preview = card.match(/<figure class="project-preview"[^>]*>[\s\S]*?<\/figure>/)?.[0];
    assert.ok(preview, project);
    assert.match(preview, /data-running="false"/);
    assert.doesNotMatch(preview, /<button|<iframe/);
    assert.match(preview, /<svg [^>]*role="img"[^>]*aria-label="[^"]+"/);
    assert.equal(normalize(htmlText(preview)), captions[project]);
    const local = new Set();
    for (const [, id] of preview.matchAll(/\bid="([^"]+)"/g)) {
      assert.ok(!ids.has(id), "Duplicate SVG ID " + id);
      ids.add(id);
      local.add(id);
    }
    for (const [, id] of preview.matchAll(/(?:url\(#|href="#)([\w-]+)/g)) {
      assert.ok(local.has(id), project + " is missing " + id);
    }
    if (project === "mirrorarc") {
      assert.match(preview, /<img [^>]*loading="lazy"/);
      assert.ok(preview.includes('src="/mirrorarc-reflection.jpg"'));
      await access(new URL("dist/client/mirrorarc-reflection.jpg", projectRoot));
    }
  }
});

test("the VibeRoll preview ships its backdrop and complete animation frames", async () => {
  const html = (await (await render()).text()).split("</main>")[0];
  const preview = projectCards(html).viberoll;
  assert.match(preview, /<img [^>]*loading="lazy"[^>]*>/);
  assert.ok(preview.includes('src="/viberoll/art/valley.webp"'));
  await access(new URL("dist/client/viberoll/art/valley.webp", projectRoot));

  const strips = [...preview.matchAll(/<image [^>]*href="(\/viberoll-preview\/[^"]+)"[^>]*>/g)];
  assert.equal(strips.length, 3);
  for (const [tag, path] of strips) {
    const png = await readFile(new URL("dist/client" + path, projectRoot));
    const frames = Number(tag.match(/steps\((\d+)\)/)?.[1]);
    assert.ok(frames > 1 && png.readUInt32BE(16) % frames === 0, path);
    const width = Number(tag.match(/width="(\d+)"/)?.[1]);
    const height = Number(tag.match(/height="(\d+)"/)?.[1]);
    assert.equal(width / height, png.readUInt32BE(16) / png.readUInt32BE(20), path);
  }
});

test("VibeRoll opts into profile navigation before the external stylesheet loads", async () => {
  const html = await readFile(new URL("dist/client/viberoll/index.html", projectRoot), "utf8");
  const head = html.split("</head>")[0].split(/<link[^>]+rel="stylesheet"/)[0];
  // Chrome can decide whether to transition before the first stylesheet has arrived.
  assert.match(head, /<style>\s*@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{\s*@view-transition\s*\{\s*navigation:\s*auto/);
});

test("the Worker ships the full game at its own path and keeps saves on the canonical host", async () => {
  const game = new URL("dist/client/viberoll/", projectRoot);
  const release = new URL("node_modules/viberoll-web/site/", projectRoot);
  for (const path of await readdir(release, { recursive: true })) {
    const file = new URL(path, release);
    if ((await stat(file)).isFile()) {
      assert.ok((await readFile(file)).equals(await readFile(new URL(path, game))), path);
    }
  }
  const html = await readFile(new URL("index.html", game), "utf8");
  assert.match(html, /rel="canonical" href="https:\/\/ci-zhu\.com\/viberoll\/"/);
  assert.match(html, /src="\/viberoll\/assets\/[^"]+\.js"/);
  assert.match(html, /href="\/viberoll\/assets\/[^"]+\.css"/);
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
    assert.ok(path.startsWith("/viberoll/"), path);
    await access(new URL("dist/client" + path, projectRoot));
  }
  const worker = JSON.parse(await readFile(new URL("dist/server/wrangler.json", projectRoot), "utf8"));
  for (const path of ["/viberoll", "/viberoll/"]) {
    assert.ok(worker.assets.run_worker_first.includes(path));
    const requestPath = path + "?from=projects";
    const redirected = await render(requestPath, "https://cz1993.com");
    assert.equal(redirected.status, 308);
    assert.equal(redirected.headers.get("location"), origin + requestPath);
    const response = await render(requestPath, origin, request => new Response(request.url));
    assert.equal(await response.text(), origin + requestPath);
  }
});

test("work and project drawings include text alternatives and reproduce the case data", async () => {
  const html = (await (await render()).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const work = html.slice(html.indexOf('id="work"'), html.indexOf('id="experience"'));
  const projects = html.slice(html.indexOf('id="projects"'), html.indexOf('id="now"'));
  for (const [section, count] of [[work, 3], [projects, 4]]) {
    const drawings = [...section.matchAll(/<svg class="drawing"([^>]*)>/g)];
    assert.equal(drawings.length, count);
    for (const [, attributes] of drawings) {
      assert.match(attributes, /role="img"/);
      assert.match(attributes, /aria-label="[^"]+"/);
    }
  }
  assert.match(work, /20\+ sources/);
  assert.equal(work.match(/class="agent-unit"/g).length, 8);
  const dots = [...work.matchAll(/data-share="(\d+)"[\s\S]*?class="fill-share"[^>]*>([\s\S]*?)<\/g>/g)];
  const study = await (await render("/work/map-intelligence")).text();
  const bars = [...study.matchAll(/class="comparison-track"[^>]*><div style="width:(\d+)%/g)];
  assert.deepEqual(dots.map(([, percent]) => percent), bars.map(([, percent]) => percent));
  assert.equal(dots.length, 2);
  for (const [, percent, group] of dots) assert.equal(group.match(/<circle /g).length, Number(percent));
});

test("one connected graph and its full subject index are visible without JavaScript", async () => {
  const html = (await (await render()).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const nodes = [...html.matchAll(/data-node="([^"]+)" data-type="([^"]+)"/g)];
  assert.equal(nodes.length, 56);
  const vertices = new Map(nodes.map(([,id,kind]) => [id,kind]));
  assert.equal(vertices.size, nodes.length);
  for (const [kind,count] of Object.entries({ Knowledge:12, Experience:29, Outcome:15 })) {
    assert.equal(nodes.filter(node => node[2] === kind).length,count);
  }
  const adjacency = new Map([...vertices.keys()].map(id => [id,new Set()]));
  for (const [,from,to] of html.matchAll(/data-from="([^"]+)" data-to="([^"]+)"/g)) {
    assert.notEqual(vertices.get(from),vertices.get(to));
    assert.ok(!adjacency.get(from).has(to), "Duplicate relationship");
    adjacency.get(from).add(to);
    adjacency.get(to).add(from);
  }
  const connected = new Set(["graph-theory"]);
  for (const id of connected) for (const other of adjacency.get(id)) connected.add(other);
  assert.equal(connected.size, vertices.size);
  for (const id of ["power-bi","metadata-pipelines","data-lineage","platform-savings","reporting-time"]) {
    assert.ok(adjacency.get("graph-theory").has(id),id);
  }
  // This triangle requires three colors. The edge checks above show that three suffice.
  assert.ok(adjacency.get("power-bi").has("platform-savings"));
  const index = html.match(/class="topic-index">([\s\S]*?)<\/details>/)[1];
  const links = [...index.matchAll(/data-topic="([^"]+)" href="([^"]+)"/g)];
  assert.equal(links.length, nodes.length);
  assert.deepEqual(new Set(links.map(match => match[1])), new Set(vertices.keys()));
  assert.doesNotMatch(index, /Queen|Waterloo|Certificate|Degree/i);
  for (const [, , href] of links) {
    if (href.startsWith("#")) assert.ok(html.includes('id="' + href.slice(1) + '"'), href);
    else {
      const [path, anchor] = href.split("#");
      assert.ok(readingPaths.includes(path), href);
      if (anchor) assert.ok((await (await render(path)).text()).includes('id="' + anchor + '"'), href);
    }
  }
  const destinations = new Map(links.map(([, id, href]) => [id, href]));
  for (const [id, href] of Object.entries({
    "self-service": "/work/fabric#self-service",
    "shared-measures": "/work/integration#shared-measures",
    "reporting-time": "/work/integration#reporting",
    "map-risk": "/work/map-intelligence",
    "purchase-journey": "/work/commerce",
    "release-time": "/work/rag#release-controls",
    "agent-delivery": "/work/agent-skills#agent-delivery",
  })) assert.equal(destinations.get(id), href, id);
  for (const tool of ["master-model", "medallion", "metadata-pipelines", "azure-data-factory"]) {
    assert.ok(adjacency.get("shared-measures").has(tool), tool);
  }
  for (const term of ["Graph theory", "Game theory", "Markov chains", "Apache Spark", "MLOps", "SOLID principles", "Metadata-driven pipelines", "Nielsen’s heuristics"]) {
    assert.ok(index.includes(term), term);
  }
});

test("all knowledge nodes have a definition, a worked application and further reading without scripts", async () => {
  const html = (await (await render()).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const concepts = {
    optimization: ["objective function", "Sizing cloud resources"],
    "graph-theory": ["vertex set", "Route and fleet optimization"],
    "relational-algebra": ["set of tuples", "order with three payments"],
    probability: ["σ-algebra of events", "P(D > s)"],
    statistics: ["Statistical inference", "Testing a forecast"],
    "operations-research": ["mathematical models", "inventory model"],
    "markov-chains": ["conditional distribution", "Modelling a purchase journey"],
    "game-theory": ["strategy profile", "Nash equilibrium"],
    "information-retrieval": ["information need", "Precision and recall"],
    "human-factors": ["ergonomics", "Review during a service call"],
    logic: ["every interpretation", "Necessary and sufficient conditions"],
    systems: ["feedback and delays", "A queue of refresh jobs"],
  };
  const ids = [...html.matchAll(/data-node="([^"]+)" data-type="Knowledge"/g)].map(([, id]) => id);
  assert.deepEqual(ids.sort(), Object.keys(concepts).sort());
  for (const [id, [definition, application]] of Object.entries(concepts)) {
    assert.ok(html.includes('data-topic="' + id + '" href="#study-' + id + '"'), id);
    const entry = html.split('id="study-' + id + '"')[1].split("</details>")[0];
    const visible = normalize(htmlText(entry));
    assert.ok(visible.includes(definition), id + " definition");
    assert.ok(visible.indexOf(application) > visible.indexOf(definition), id + " application");
    assert.match(entry, /Further reading<\/h4><a href="https:\/\//, id);
    if (id === "graph-theory") {
      for (const term of ["adjacency lists and matrices", "breadth-first search (BFS)", "depth-first search (DFS)",
        "shortest paths", "trees, planarity, coloring", "Eulerian", "Hamiltonian", "induction",
        "Infrastructure layout", "Scheduling", "Knowledge graphs"]) assert.ok(visible.includes(term), term);
    }
  }
});

test("graph theory reconstructs paths from the displayed undirected links in the same neighbour order", async () => {
  const html = (await (await render()).text()).split("</main>")[0];
  const ids = [...html.matchAll(/data-node="([^"]+)"/g)].map(([, id]) => id);
  const edges = [...html.matchAll(/data-from="([^"]+)" data-to="([^"]+)"/g)]
    .map(([, a, b]) => ({ from: ids.indexOf(a), to: ids.indexOf(b) }));
  const start = ids.indexOf("graph-theory");
  const end = ids.indexOf("optimization");
  const route = method => findPath(edges, start, end, method).map(i => ids[i]);
  assert.deepEqual(route("BFS"), ["graph-theory", "platform-savings", "optimization"]);
  assert.deepEqual(route("DFS"), ["graph-theory", "power-bi", "platform-savings", "ms-fabric", "optimization"]);
  // A dead end explored before the target is not part of the reconstructed route.
  const branch = [{from: 1, to: 0}, {from: 1, to: 2}, {from: 3, to: 0}];
  for (const method of ["BFS", "DFS"]) {
    assert.deepEqual(findPath(branch, 0, 3, method), [0, 3]);
    assert.deepEqual(findPath(branch, 0, 0, method), [0]);
    assert.deepEqual(findPath(branch, 0, 4, method), []);
  }
});

test("node shapes, relationship lines and outcome names agree with the three-color key", async () => {
  const html = (await (await render()).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const types = new Map();
  const outcomes = new Map();
  for (const [, id, kind, body] of html.matchAll(/data-node="([^"]+)" data-type="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    types.set(id, kind);
    assert.ok(html.includes('<symbol id="net-' + kind + '"'), kind);
    assert.ok(body.includes('href="#net-' + kind + '"'), id);
    if (kind === "Outcome") {
      const label = body.match(/<span>([^<]+)<\/span>/)?.[1];
      assert.ok(label, id);
      assert.doesNotMatch(label, /[≈=%\d]/, id);
      outcomes.set(id, label);
    }
  }
  assert.equal(types.size, 56);
  assert.equal(outcomes.size, 15);
  assert.equal(outcomes.get("island-discoveries"), "Island discoveries");
  assert.equal(outcomes.get("platform-savings"), "Lower platform costs");
  assert.equal(outcomes.get("reporting-time"), "Faster decisions");
  assert.equal(outcomes.get("release-time"), "Automated releases");
  const styles = {
    "Knowledge-Experience": "solid",
    "Experience-Outcome": "double",
    "Knowledge-Outcome": "dashed",
  };
  const edges = [...html.matchAll(/data-from="([^"]+)" data-to="([^"]+)" data-edge="(\w+)"/g)];
  assert.equal(edges.length, 125);
  for (const [, from, to, style] of edges) {
    assert.equal(style, styles[types.get(from) + "-" + types.get(to)], from + " → " + to);
  }
});

test("the review screen stays out of search and contains no visitor records", async () => {
  const response = await render("/moderate");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /name="robots" content="noindex,? ?nofollow"/);
  assert.match(html, /<h1>Feedback review<\/h1>/);
  assert.doesNotMatch(html, /FEEDBACK_REVIEW_KEY|feedback_reports|node_feedback/);
});

test("the moderation key cannot be submitted through a native form before hydration", async () => {
  const html = await (await render("/moderate")).text();
  const initial = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.doesNotMatch(initial, /<form\b|<input\b[^>]*type="password"/i);
  assert.match(initial, /Enable JavaScript to review feedback/);
});
