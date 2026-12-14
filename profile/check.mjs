// Profile integrity check.
// Compares every profile surface (site content, resume, live site, GitHub) with
// the fact record in profile/facts.json plus an optional private overlay.
// Standard library only. Usage: node profile/check.mjs [--live]
// --live adds the live site and GitHub; GitHub is read through the GitHub CLI.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";

const here = dirname(fileURLToPath(import.meta.url));

/** Make dashes and spacing uniform so "2024 - Present" equals "2024–Present". */
export function normalize(text) {
  return text
    .replace(/ /g, " ")
    .replace(/[‘’]/g, "'")
    .replace(/\s*[–—]\s*/g, "–")
    .replace(/(\d)\s*-\s*(\d)/g, "$1–$2")
    .replace(/(\d)\s*-\s*(Present)/gi, "$1–$2")
    .replace(/\s+/g, " ")
    .trim();
}

const normalizeValue = (value) =>
  normalize(value).replace(/[,%\s]/g, "").toLowerCase();

/** Read one file out of a zip archive (a .docx is a zip of XML files). */
export function readZipEntry(buffer, wanted) {
  let end = buffer.length - 22;
  while (end >= 0 && buffer.readUInt32LE(end) !== 0x06054b50) end -= 1;
  if (end < 0) throw new Error("not a zip archive");
  const count = buffer.readUInt16LE(end + 10);
  let at = buffer.readUInt32LE(end + 16);
  for (let i = 0; i < count; i += 1) {
    if (buffer.readUInt32LE(at) !== 0x02014b50) throw new Error("damaged zip directory");
    const method = buffer.readUInt16LE(at + 10);
    const size = buffer.readUInt32LE(at + 20);
    const nameLength = buffer.readUInt16LE(at + 28);
    const extraLength = buffer.readUInt16LE(at + 30);
    const commentLength = buffer.readUInt16LE(at + 32);
    const local = buffer.readUInt32LE(at + 42);
    const name = buffer.toString("utf8", at + 46, at + 46 + nameLength);
    if (name === wanted) {
      const start = local + 30 + buffer.readUInt16LE(local + 26) + buffer.readUInt16LE(local + 28);
      const data = buffer.subarray(start, start + size);
      if (method === 0) return data;
      if (method === 8) return inflateRawSync(data);
      throw new Error(`unsupported zip compression method ${method}`);
    }
    at += 46 + nameLength + extraLength + commentLength;
  }
  throw new Error(`${wanted} not found in archive`);
}

const decodeEntities = (text) =>
  text
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");

export function docxText(buffer) {
  const xml = readZipEntry(buffer, "word/document.xml").toString("utf8");
  return decodeEntities(
    xml.replace(/<\/w:p>/g, "\n").replace(/<w:tab\/>/g, " ").replace(/<[^>]+>/g, ""),
  );
}

export function htmlText(html) {
  return decodeEntities(
    html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " "),
  );
}

/** Load the public record and merge the private overlay when one is configured. */
export function loadConfig({ root = resolve(here, ".."), overlay = true } = {}) {
  const config = JSON.parse(readFileSync(resolve(root, "profile/facts.json"), "utf8"));
  config.certifications = JSON.parse(readFileSync(resolve(root, "profile/credentials.json"), "utf8"));
  config.surfaces = config.surfaces.map((s) => ({ ...s, base: root }));
  const pointer = resolve(root, "profile/local.json");
  if (!overlay || !existsSync(pointer)) return { config, privateDir: null };

  const { privateDir } = JSON.parse(readFileSync(pointer, "utf8"));
  const extra = JSON.parse(readFileSync(resolve(privateDir, "private.json"), "utf8"));
  config.facts.push(...(extra.facts ?? []));
  const published = new Set(config.certifications.map(item => item.id));
  config.certifications.push(...(extra.certifications ?? []).filter(item => !published.has(item.id)));
  config.surfaces.push(...(extra.surfaces ?? []).map((s) => ({ ...s, base: privateDir })));
  config.checks.metrics.push(...(extra.checks?.metrics ?? []));
  config.checks.forbid.push(...(extra.checks?.forbid ?? []));
  config.open = extra.open ?? [];
  return { config, privateDir };
}

export function readSurface(surface) {
  const paths = surface.paths.map((p) => (isAbsolute(p) ? p : resolve(surface.base, p)));
  return paths
    .map((p) => (surface.kind === "docx" ? docxText(readFileSync(p)) : readFileSync(p, "utf8")))
    .join("\n");
}

function expectations(config, surface) {
  const wanted = [];
  if (surface.expects?.includes("roles")) {
    for (const role of config.roles) {
      wanted.push({ what: `role title: ${role.title}`, needle: role.title });
      wanted.push({ what: `role dates: ${role.title}`, needle: `${role.start}–${role.end}` });
    }
  }
  if (surface.expects?.includes("education")) {
    for (const item of config.education) {
      wanted.push({ what: `school: ${item.school}`, needle: item.school });
      wanted.push({ what: `credential: ${item.credential}`, needle: item.credential });
      wanted.push({ what: `education dates: ${item.school}`, needle: `${item.start}–${item.end}` });
    }
  }
  if (surface.expects?.includes("certifications")) {
    for (const item of config.certifications ?? []) {
      if (item.featured) wanted.push({ what: `certification: ${item.title}`, needle: item.short ?? item.title });
    }
  }
  return wanted;
}

/** Check one surface's text. Returns failures plus the metric values it states. */
export function checkSurface(config, surface, rawText) {
  const text = normalize(rawText);
  const lower = text.toLowerCase();
  const failures = [];
  const seen = {};

  for (const metric of config.checks.metrics) {
    const allowed = metric.allowed.map(normalizeValue);
    const values = new Set();
    for (const match of text.matchAll(new RegExp(metric.pattern, "gi"))) {
      const value = normalizeValue(match.slice(1).find((group) => group !== undefined) ?? "");
      values.add(value);
      if (!allowed.includes(value)) {
        failures.push({
          check: metric.label,
          detail: `states "${match[0]}"; the record allows ${metric.allowed.join(" or ")}`,
        });
      }
    }
    seen[metric.id] = [...values];
  }

  for (const rule of config.checks.forbid) {
    if (rule.surfaces && !rule.surfaces.includes(surface.id)) continue;
    const match = text.match(new RegExp(rule.pattern, "i"));
    if (match) failures.push({ check: `wording: ${rule.id}`, detail: `contains "${match[0]}". ${rule.why}` });
  }

  for (const { what, needle } of expectations(config, surface)) {
    if (!lower.includes(normalize(needle).toLowerCase())) {
      failures.push({ check: what, detail: `"${needle}" not found` });
    }
  }

  return { failures, seen };
}

/** Read GitHub's API through the GitHub CLI, so its saved sign-in is used and never handled here. */
export function githubApi(path) {
  return JSON.parse(execFileSync("gh", ["api", path], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }));
}

const githubPath = (url) => new URL(url).pathname.replace(/^\/|\/$/g, "");
const siteAddress = (url) => url.replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/$/, "").toLowerCase();

/** Compare the GitHub profile and the record's project repositories with the record. */
export function checkGitHub(config, api = githubApi) {
  const failures = [];
  const profile = api(`users/${githubPath(config.identity.links.github)}`);
  if (profile.name !== config.identity.name) {
    failures.push({ check: "GitHub name", detail: `shows "${profile.name}"; the record says "${config.identity.name}"` });
  }
  if (profile.blog && siteAddress(profile.blog) !== siteAddress(config.identity.links.site)) {
    failures.push({ check: "GitHub website", detail: `shows "${profile.blog}"; the record says ${config.identity.links.site}` });
  }
  const texts = [profile.name, profile.bio, profile.company, profile.location, profile.blog];

  const repos = new Map();
  const readRepo = (path) => {
    if (!repos.has(path)) {
      try {
        repos.set(path, api(`repos/${path}`));
      } catch {
        repos.set(path, null);
      }
    }
    return repos.get(path);
  };

  for (const project of (config.projects ?? []).filter((p) => p.url?.startsWith("https://github.com/"))) {
    const repo = readRepo(githubPath(project.url));
    if (!repo) {
      failures.push({ check: `repository: ${project.name}`, detail: `${project.url} could not be read` });
      continue;
    }
    if (repo.private) failures.push({ check: `repository: ${project.name}`, detail: "is private, but the profile links to it" });
    if (repo.archived) failures.push({ check: `repository: ${project.name}`, detail: "is archived" });
    texts.push(repo.description);
  }

  // A figure tied to a repository (such as "90+ GitHub stars") is a floor the live count must meet.
  for (const metric of config.checks.metrics.filter((m) => m.repo)) {
    const repo = readRepo(metric.repo);
    const floor = Math.max(...metric.allowed.map(Number));
    if (!repo) failures.push({ check: metric.label, detail: `${metric.repo} could not be read` });
    else if (repo.stargazers_count < floor) {
      failures.push({ check: metric.label, detail: `${metric.repo} has ${repo.stargazers_count} stars; surfaces may claim ${floor}+` });
    }
  }

  const text = checkSurface(config, { id: "github", expects: [] }, texts.filter(Boolean).join("\n"));
  return { failures: [...failures, ...text.failures], seen: text.seen };
}

async function main() {
  const live = process.argv.includes("--live");
  const { config, privateDir } = loadConfig();
  const surfaces = [...config.surfaces];
  const results = [];

  for (const surface of surfaces) {
    try {
      results.push({ surface, ...checkSurface(config, surface, readSurface(surface)) });
    } catch (error) {
      results.push({ surface, failures: [{ check: "read", detail: error.message }], seen: {} });
    }
  }

  if (live) {
    for (const surface of config.live ?? []) {
      try {
        const response = await fetch(surface.url, { headers: { accept: "text/html" } });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        results.push({ surface, ...checkSurface(config, surface, htmlText(await response.text())) });
      } catch (error) {
        results.push({ surface, failures: [{ check: "fetch", detail: error.message }], seen: {} });
      }
    }

    const github = { id: "github", label: "GitHub profile and project repositories" };
    try {
      results.push({ surface: github, ...checkGitHub(config) });
    } catch (error) {
      const reason = error.message.split("\n")[0];
      results.push({ surface: github, failures: [{ check: "read", detail: `GitHub could not be read through the GitHub CLI (${reason})` }], seen: {} });
    }
  }

  console.log(`Profile integrity check (record updated ${config.updated})`);
  console.log(privateDir ? "Private overlay: loaded" : "Private overlay: not configured (public facts only)");
  console.log("");

  let failed = 0;
  for (const { surface, failures } of results) {
    failed += failures.length;
    console.log(`${failures.length === 0 ? "PASS" : "FAIL"}  ${surface.label}`);
    for (const failure of failures) console.log(`      - ${failure.check}: ${failure.detail}`);
  }

  console.log("\nFigures each surface states (blank means it does not mention the figure):");
  for (const metric of config.checks.metrics) {
    const cells = results.map(({ surface, seen }) => `${surface.id}=${(seen[metric.id] ?? []).join("/") || "·"}`);
    console.log(`  ${metric.label.padEnd(32)} ${cells.join("   ")}`);
  }

  if (config.open?.length) {
    console.log("\nOpen questions for the owner:");
    for (const item of config.open) console.log(`  - ${item}`);
  }

  console.log(`\n${failed === 0 ? "All surfaces agree with the record." : `${failed} problem(s) found.`}`);
  process.exitCode = failed === 0 ? 0 : 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
