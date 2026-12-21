// Write a portable snapshot to stdout. Only approved public fields enter either format.
import { loadConfig, checkSurface } from "./check.mjs";
import { caseStudies, experience, leadership, projects, proof, scope, skillGroups } from "../content/site.ts";
import { caseDetails } from "../content/case-details.ts";
import { knowledge, experienceTopics, outcomes } from "../content/universe.ts";
import { foundations } from "../content/foundations.ts";

const { config } = loadConfig({ overlay: false });
const { identity, context, updated, roles, education, certifications } = config;
const { site, github, linkedin } = identity.links;

function fact(id) {
  const { statement, method, status, note } = config.facts.find(item => item.id === id);
  return { statement, method, status, note };
}

function highlights(cards, sources) {
  return cards.map(({ id, label, value, href }) => ({
    id: sources[id], label, value, url: site + href, ...fact(sources[id]),
  }));
}

function workExample(id) {
  const { title, summary, outcome, stack, relevantTraining } = caseStudies.find(item => item.id === id);
  return { id, title, url: `${site}/work/${id}`, summary, outcome, stack, relevantTraining, sections: caseDetails[id] };
}

const reference = {
  updated, identity, summary: context.summary, basis: context.basis, guidance: context.guidance,
  impact: highlights(proof, context.impact),
  scale: highlights(scope, context.scale),
  selectedWork: context.work.map(({ area, cases, facts }) => ({
    area, claims: facts.map(fact), examples: cases.map(workExample),
  })),
  career: {
    roles, leadership,
    scope: ["experience-years", "enercare-departments",
      "lg-integrations", "lg-tuning", "career-integrations", "system-types"].map(fact),
    responsibilities: experience.map(({ id, company, results }) => ({
      company, team: fact(`${id}-team`), results: results.map(({ title, text }) => ({ title, text })),
    })),
    commerce: workExample("commerce"),
  },
  projects: config.projects.map(({ id, name, url, status, description }) => {
    const { summary, contribution, technology, boundary } = projects.find(item => item.id === id);
    return { id, name, url, status, summary: description ?? summary, contribution, technology, boundary };
  }),
  education, certifications, skillGroups,
  practices: fact("practices"), studies: fact("knowledge"),
  knowledge: Object.entries(knowledge).map(([id, [name, definition]]) => ({
    id, name, definition,
    sections: foundations[id].sections.map(([title, text]) => ({ title, text })),
    reading: foundations[id].reading.map(([title, url]) => ({ title, url })),
  })),
  techniques: Object.entries(experienceTopics).map(([id, [name, example]]) => ({ id, name, example })),
  outcomes: outcomes.map(({ id, title, detail, caseId, projectId, links }) => ({
    id, title, detail, caseId, projectId,
    connections: links.map(([techniqueId, knowledgeId, application]) => ({ techniqueId, knowledgeId, application })),
  })),
};

function describe({ statement, method, note }, headline = false) {
  return [headline ? `**${statement}**` : statement, method, note && `_${note}_`].filter(Boolean).join(" ");
}

function brief() {
  const lines = [
    `# ${identity.name} · ${identity.headline}`,
    `${identity.region} · Updated ${updated} · [Website](${site}) · [GitHub](${github}) · [LinkedIn](${linkedin})`,
    `${fact("experience-years").statement} ${context.summary}`,
  ];
  for (const [title, claims] of [["Impact", reference.impact], ["Scale", reference.scale]]) {
    lines.push(`## ${title}`, ...claims.map(c => describe(c, true)));
  }
  lines.push("## Selected work");
  for (const { area, claims, examples } of reference.selectedWork) {
    lines.push(`### ${area}`, ...claims.map(c => describe(c)),
      examples.map(e => `[${e.title}](${e.url})`).join(" · "));
  }
  lines.push("## How I lead", ...leadership.map(({ title, body }) => `**${title}**\n\n${body}`));
  lines.push("## Career history");
  for (const { company, team } of reference.career.responsibilities) {
    const history = roles.filter(r => r.employer === company);
    lines.push(`### ${company}`, history.map(r =>
      `- ${r.start}–${r.end} · ${r.title}${r.award ? " · " + r.award : ""}`).join("\n"), team.statement);
  }
  lines.push(fact("lg-commerce").statement, "### Integration experience across roles",
    fact("career-integrations").statement + " " + fact("system-types").statement);
  lines.push("## Independent projects", ...reference.projects.map(p =>
    `**[${p.name}](${p.url})** · ${p.status}. ${p.summary} ${p.boundary}`));
  lines.push("## Education and practice", ...education.map(e => {
    const school = e.university ? `${e.school} at ${e.university}` : e.school;
    const degree = [e.credential, e.field, e.specialization].filter(Boolean).join(" · ");
    return `**${school}** · ${e.start}–${e.end} · ${degree}`;
  }), reference.practices.statement, reference.studies.statement);
  lines.push("## Featured credentials", ...certifications.map(c => {
    const title = c.url ? `[${c.title}](${c.url})` : c.title;
    return [`**${title}**`, c.issuer, `Issued ${c.issued}`, c.expires && `Expiry ${c.expires}`,
      c.number && `Certificate ${c.number}`, c.credentialId && `Credential ID ${c.credentialId}`]
      .filter(Boolean).join(" · ");
  }));
  lines.push("## Using this context", context.basis, context.guidance.map(item => "- " + item).join("\n"));
  return lines.join("\n\n");
}

const markdown = brief();
const json = JSON.stringify(reference, null, 2);
for (const [text, expects] of [[markdown, ["roles", "education", "certifications"]], [json, []]]) {
  const { failures } = checkSurface(config, { id: "profile-context", expects }, text);
  if (failures.length) throw new Error(failures.map(f => f.check + " " + f.detail).join("\n"));
}
console.log(process.argv.includes("--json") ? json : markdown);
