import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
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

const contextScript = fileURLToPath(new URL("../profile/context.mjs", import.meta.url));
const exportContext = (...options) => execFileSync(process.execPath,
  ["--experimental-strip-types", contextScript, ...options], { encoding: "utf8" });
const brief = exportContext();
const reference = JSON.parse(exportContext("--json"));

test("the portable context preserves the six results, attribution and evidence links", () => {
  const results = [...reference.impact, ...reference.scale];
  assert.deepEqual(results.map(r => [r.id, r.value, new URL(r.url).pathname]), [
    ["platform-cost", "20–25%", "/work/fabric"],
    ["decision-time", "90%", "/work/integration"],
    ["deployment-cycles", "30%", "/work/rag"],
    ["adoption", "8×", "/work/fabric"],
    ["shared-measures", "70%", "/work/integration"],
    ["agent-delivery", "1,500+", "/work/agent-skills"],
  ]);
  for (const r of results) {
    assert.ok(brief.includes(r.statement) && brief.includes(r.method) && brief.includes(r.note));
    assert.ok(r.statement.replaceAll(",", "").includes(r.value.replaceAll(",", "").replace("+", "")));
  }
  const [cost, time, release, users, measures, agents] = results;
  assert.match(cost.statement, /2026.*average/);
  assert.match(time.statement, /estimate.*raw data to a decision/);
  assert.match(time.method, /SSIS.*six product managers/);
  assert.match(release.statement, /Azure DevOps/);
  assert.doesNotMatch(release.statement + release.method, /agents/i);
  assert.match(users.statement, /At least 8×.*self-service/);
  assert.match(measures.method, /conformed master model/);
  assert.match(agents.statement, /eight AI agents.*pull requests for review/);
});

test("selection and headlines are anonymous and preserve the limits of each case", () => {
  assert.deepEqual(reference.selectedWork.map(w => w.examples.map(e => e.id)), [
    ["fabric", "integration"], ["forecast", "map-intelligence"], ["rag", "agent-skills"],
  ]);
  const anonymous = brief.split("## Career history")[0] +
    JSON.stringify([reference.impact, reference.scale, reference.selectedWork]);
  for (const { employer } of config.roles) assert.ok(!anonymous.includes(employer));
  assert.doesNotMatch(anonymous, /\bLG\b/);
  assert.match(brief, /improvement predates the work with AI agents/);
  assert.match(brief, /Work on orchestration and near-real-time ingestion continues/);
  assert.match(anonymous, /20\+ source systems/);
  assert.match(anonymous, /four held-out weeks.*10%.*would have caught 35%.*3\.5×/);
  assert.match(anonymous, /pilot.*Azure AI Search/);
  assert.match(anonymous, /XGBoost.*random forest.*LSTM.*retailer and product category/);
  for (const output of [brief, JSON.stringify(reference)]) {
    assert.doesNotMatch(output, /privateDir|private\.json|(?:^|[\s"])\/Users\/|\b\d+\+? users\b|Power BI Pro|60 hours|10–15%/i);
  }
  for (const field of ["surfaces", "checks", "facts", "live", "open"]) assert.ok(!(field in reference));
  for (const id of ["profile-context", "site-live"]) {
    assert.ok(checkSurface(config, { id }, "Retired 600 legacy licences").failures.length);
  }
});

test("the current team is grouped by function with reporting lines qualified for the whole team", () => {
  const { team } = reference.career.responsibilities.find(r => r.company === "Enercare");
  assert.match(team.statement, /2026.*3 Data Engineers, 3 Data Analytical Engineers and 2 AI Engineers/);
  assert.match(team.statement, /all eight.*direct and dotted-line reporting/);
  assert.ok(brief.includes(team.statement));
  assert.doesNotMatch(brief + JSON.stringify(reference), /full-time engineers|contractors|Power BI developers/i);
  const source = config.surfaces.find(s => s.id === "site-source");
  for (const text of [readSurface(source), brief, JSON.stringify(reference)]) {
    const { seen } = checkSurface(config, plain, text);
    assert.deepEqual(seen["data-engineers"], ["3"]);
    assert.deepEqual(seen["data-analytical-engineers"], ["3"]);
    assert.deepEqual(seen["ai-engineers"], ["2"]);
  }
  for (const claim of ["4 Data Engineers", "2 Data Analytical Engineers", "3 AI Engineers"]) {
    assert.equal(checkSurface(config, plain, claim).failures.length, 1, claim);
  }
});

test("the brief and reference share the four leadership practices", () => {
  const section = brief.split("## How I lead\n")[1].split("## Career history")[0];
  const { leadership } = reference.career;
  assert.deepEqual(leadership.map(item => item.title), [
    "Lead through influence", "Make decisions transparent", "Give people a say in the work", "Share knowledge",
  ]);
  for (const { title, body } of leadership) {
    assert.ok(section.includes(title) && section.includes(body), title);
  }
  assert.match(section, /motivated.*improve/);
});

test("career, credentials and public projects match the public record", () => {
  assert.deepEqual(reference.career.roles, config.roles);
  assert.match(brief, /three developers directly and led four department analysts through dotted-line reporting/);
  assert.deepEqual(reference.education, config.education);
  assert.match(brief, /Mathematical Optimization.*Operations Research Specialization and Joint Honours Statistics/);
  assert.deepEqual(reference.certifications, config.certifications);
  for (const { title, issued, expires, number, credentialId, url } of reference.certifications) {
    for (const value of [title, issued, expires, number, credentialId, url].filter(Boolean)) {
      assert.ok(brief.includes(value), title);
    }
  }
  const training = new Set(reference.certifications.map(c => c.id));
  for (const study of reference.selectedWork.flatMap(w => w.examples)) {
    assert.ok(study.relevantTraining.length && study.relevantTraining.every(id => training.has(id)));
  }
  assert.deepEqual(reference.career.commerce.relevantTraining, []);
  const project = ({ id, name, url, status }) => ({ id, name, url, status });
  assert.deepEqual(reference.projects.map(project), config.projects.map(project));
  for (const p of reference.projects) assert.ok(brief.includes(p.url) && brief.includes(p.boundary));
});

test("the reference distinguishes academic definitions, practical methods and applied examples", () => {
  const knowledge = new Map(reference.knowledge.map(k => [k.id, k]));
  const techniques = new Set(reference.techniques.map(t => t.id));
  const cases = new Set(reference.selectedWork.flatMap(w => w.examples.map(e => e.id)));
  cases.add(reference.career.commerce.id);
  const projects = new Set(reference.projects.map(p => p.id));
  const graph = knowledge.get("graph-theory");
  assert.match(graph.definition, /vertex set.*edge set/);
  assert.match(JSON.stringify(graph.sections), /breadth-first search.*depth-first search/);
  for (const k of knowledge.values()) assert.ok(k.definition && k.sections.length && k.reading.length);
  for (const o of reference.outcomes) {
    assert.ok(o.caseId ? cases.has(o.caseId) : projects.has(o.projectId));
    assert.ok(o.connections.length);
    for (const { techniqueId, knowledgeId, application } of o.connections) {
      assert.ok(knowledge.has(knowledgeId) && techniques.has(techniqueId) && application);
    }
  }
});
