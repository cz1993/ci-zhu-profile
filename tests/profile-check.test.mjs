import assert from "node:assert/strict";
import test from "node:test";
import { deflateRawSync } from "node:zlib";

import { checkGitHub, checkSurface, docxText, loadConfig, normalize, readSurface } from "../profile/check.mjs";

/** Build a one-file zip in memory, enough to stand in for a .docx. */
function zipOf(name, content, compress = true) {
  const raw = Buffer.from(content, "utf8");
  const data = compress ? deflateRawSync(raw) : raw;
  const nameBytes = Buffer.from(name, "utf8");

  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(compress ? 8 : 0, 8);
  local.writeUInt32LE(data.length, 18);
  local.writeUInt32LE(raw.length, 22);
  local.writeUInt16LE(nameBytes.length, 26);

  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(compress ? 8 : 0, 10);
  central.writeUInt32LE(data.length, 20);
  central.writeUInt32LE(raw.length, 24);
  central.writeUInt16LE(nameBytes.length, 28);
  central.writeUInt32LE(0, 42);

  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(1, 8);
  end.writeUInt16LE(1, 10);
  end.writeUInt32LE(central.length + nameBytes.length, 12);
  end.writeUInt32LE(local.length + nameBytes.length + data.length, 16);

  return Buffer.concat([local, nameBytes, data, central, nameBytes, end]);
}

// Tests use the public record only, so they pass with or without a private overlay.
const { config } = loadConfig({ overlay: false });
const plain = { id: "sample", label: "Sample" };

test("normalize makes date ranges comparable", () => {
  assert.equal(normalize("2024 - Present"), "2024–Present");
  assert.equal(normalize("2017 – 2018"), normalize("2017–2018"));
  assert.equal(normalize("row- and object-level"), "row- and object-level");
});

test("reads paragraph text from compressed and stored .docx files", () => {
  const xml = "<w:document><w:p><w:r><w:t>Tom &amp; Co</w:t></w:r></w:p><w:p><w:r><w:t>2024</w:t><w:tab/><w:t>Present</w:t></w:r></w:p></w:document>";
  for (const compress of [true, false]) {
    assert.equal(docxText(zipOf("word/document.xml", xml, compress)), "Tom & Co\n2024 Present\n");
  }
});

test("accepts figures that match the record", () => {
  const { failures, seen } = checkSurface(config, plain,
    "Lowered cost by 20%–25%, retired about 600 Power BI Pro licences and shortened deployment cycles by 30%.");
  assert.deepEqual(failures, []);
  assert.deepEqual(seen["platform-cost"], ["20–25"]);
  assert.deepEqual(seen["licences-retired"], ["600"]);
});

test("adoption, shared measures and MAP backtest claims use the approved scope and figures", () => {
  const source = config.surfaces.find(surface => surface.id === "site-source");
  const { seen, failures } = checkSurface(config, source, readSurface(source));
  assert.deepEqual(failures, []);
  for (const [id, value] of Object.entries({
    adoption: "8", "shared-measures": "70", "pipeline-sources": "20",
    "map-review": "10", "map-coverage": "35", "map-lift": "3.5",
  })) assert.deepEqual(seen[id], [value], id);
  for (const claim of [
    "12× platform adoption", "60% fewer conflicting KPIs", "30+ source systems",
    "The highest-risk 20% of pairs", "Caught 55% of new exceptions", "5× the random baseline",
    "Types of systems integrated", "Departments on one data roadmap",
  ]) assert.ok(checkSurface(config, source, claim).failures.length, claim);
});

test("the new measures distinguish time to decision, delivery volume and the current cost range", () => {
  const site = { id: "site-source" };
  const { failures, seen } = checkSurface(config, site,
    "20–25% average savings. Time from raw data to a decision fell by 90%. Eight AI agents delivered 1,500+ pull requests.");
  assert.deepEqual(failures, []);
  assert.deepEqual(seen["decision-time"], ["90"]);
  assert.deepEqual(seen["agent-delivery"], ["1500"]);
  assert.deepEqual(seen["agent-team"], ["eight"]);
  for (const claim of [
    "10–15% lower costs", "60 hours", "600 legacy licences", "10% less time from data to decision",
    "9 AI agents", "2,000 pull requests", "3,100 hours",
  ]) {
    assert.ok(checkSurface(config, site, claim).failures.length, claim);
  }
});

test("flags a figure that differs from the record", () => {
  const { failures } = checkSurface(config, plain, "Retired 700 Pro licenses and reached 12.4 MAPE.");
  assert.deepEqual(failures.map((f) => f.check), ["Licences retired", "Forecast MAPE"]);
});

test("flags wording the owner has retired", () => {
  const { failures } = checkSurface(config, plain, "Migrated with zero business disruption.");
  assert.equal(failures.length, 1);
  assert.match(failures[0].check, /zero-disruption/);
});

test("reports a missing or altered role on a surface that must list them", () => {
  const complete = [...config.roles.map((r) => `${r.title} ${r.start} - ${r.end}`),
    ...config.education.map((e) => `${e.school} ${e.credential} ${e.start} – ${e.end}`)].join("\n");
  const surface = { ...plain, expects: ["roles", "education"] };
  assert.deepEqual(checkSurface(config, surface, complete).failures, []);

  const altered = complete.replace("2018 - 2021", "2019 - 2021");
  assert.deepEqual(checkSurface(config, surface, altered).failures.map((f) => f.check),
    ["role dates: Business Intelligence Architect"]);
});

test("checks the certifications a surface features, and only those", () => {
  const record = {
    ...config,
    certifications: [
      { title: "Microsoft Certified: Fabric Data Engineer Associate", short: "Fabric Data Engineer", featured: true },
      { title: "An older certificate", featured: false },
    ],
  };
  const surface = { ...plain, expects: ["certifications"] };
  assert.deepEqual(checkSurface(record, surface, "Microsoft Certified: Fabric Data Engineer Associate").failures, []);
  assert.deepEqual(checkSurface(record, surface, "Microsoft Certified: Azure Fundamentals").failures.map((f) => f.check),
    ["certification: Microsoft Certified: Fabric Data Engineer Associate"]);
});

/** A stand-in for the GitHub API: answers from a fixed table, and fails like GitHub for anything else. */
const fakeGitHub = (table) => (path) => {
  if (!(path in table)) throw new Error("HTTP 404");
  return table[path];
};

const githubRecord = {
  ...config,
  checks: {
    ...config.checks,
    metrics: [...config.checks.metrics,
      { id: "stars", label: "MirrorArc GitHub stars", pattern: "(\\d+)\\+ GitHub stars", allowed: ["90"], repo: "cz1993/MirrorArc" }],
  },
};
const healthyGitHub = {
  "users/cz1993": { name: "Ci Zhu", bio: null, company: null, location: null, blog: "https://ci-zhu.com/" },
  ...Object.fromEntries(config.projects.map((p) => [
    `repos/${new URL(p.url).pathname.slice(1)}`,
    { private: false, archived: false, description: "A public project.", stargazers_count: 97 },
  ])),
};

test("accepts a GitHub profile and repositories that agree with the record", () => {
  assert.deepEqual(checkGitHub(githubRecord, fakeGitHub(healthyGitHub)).failures, []);
});

test("flags GitHub drift: another website, a star floor not met, a missing repository, retired wording", () => {
  const table = {
    ...healthyGitHub,
    "users/cz1993": { ...healthyGitHub["users/cz1993"], blog: "https://old-site.example", bio: "Migrated with zero disruption." },
    "repos/cz1993/MirrorArc": { ...healthyGitHub["repos/cz1993/MirrorArc"], stargazers_count: 80 },
  };
  delete table["repos/cz1993/MetricGraph"];
  assert.deepEqual(checkGitHub(githubRecord, fakeGitHub(table)).failures.map((f) => f.check).sort(),
    ["GitHub website", "MirrorArc GitHub stars", "repository: MetricGraph", "wording: zero-disruption"]);
});

test("the site content in this repository agrees with the record", () => {
  for (const surface of config.surfaces) {
    assert.deepEqual(checkSurface(config, surface, readSurface(surface)).failures, []);
  }
});
