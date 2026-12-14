import credentials from "@/profile/credentials.json";
import { caseStudies, education, projects } from "./site";

export const workAreas = [
  {
    id: "platforms",
    label: "Platforms",
    title: "Data platforms",
    summary: "I design the move from disconnected systems to shared reporting. That includes deciding what to migrate first and how to check reports before switching.",
    color: "#6bf0da",
  },
  {
    id: "decisions",
    label: "Decisions",
    title: "Decision science",
    summary: "I use forecasts and customer data to answer operating questions. How much stock should we carry? What happens between a campaign and a purchase?",
    color: "#87bdff",
  },
  {
    id: "applied-ai",
    label: "Applied AI",
    title: "AI & engineering",
    summary: "I build ways for people to check an AI answer or a code change. My work spans a service pilot, release pipelines and reusable instructions for agents.",
    color: "#b7a1ff",
  },
] as const;

export const foundations = [
  {
    id: "waterloo",
    label: "Waterloo",
    title: "Mathematics, statistics and operations research",
    href: "#waterloo",
    detail: education.find(school => school.id === "waterloo")!.school,
  },
  {
    id: "credentials",
    label: "Certificates",
    title: "Professional certificates",
    href: "#credentials",
    detail: "Data engineering, analytics, AI and machine learning operations",
  },
  {
    id: "smith",
    label: "Queen’s",
    title: education.find(school => school.id === "smith")!.degree,
    href: "#smith",
    detail: "Smith School of Business at Queen’s University",
  },
] as const;

type Path = {
  id: typeof caseStudies[number]["id"];
  label: string;
  foundation: typeof foundations[number]["id"][];
  credentials: string[];
  area: typeof workAreas[number]["id"];
  need: string;
  example: string;
  result: string;
  project?: "vcrs" | "metricgraph" | "mirrorarc";
};

export const paths: Path[] = [
  {
    id: "forecast",
    label: "Data science",
    foundation: ["waterloo", "credentials"],
    credentials: ["smith-mlops"],
    area: "decisions",
    need: "Plan inventory under uncertainty",
    example: "I built and deployed a demand forecast so planners could weigh the cost of a shortage against the risk of excess stock.",
    result: "The model’s reported mean absolute percentage error (MAPE) was 10.8.",
  },
  {
    id: "commerce",
    label: "Analytics",
    foundation: ["waterloo", "credentials"],
    credentials: ["fabric-analytics-engineer"],
    area: "decisions",
    need: "Trace a customer journey",
    example: "I led reporting for an employee store and worked on a consumer launch with the commerce team.",
    result: "Analysts could connect marketing activity to orders and payments across the purchase journey.",
  },
  {
    id: "fabric",
    label: "Architecture",
    foundation: ["credentials", "smith"],
    credentials: ["fabric-analytics-engineer", "fabric-data-engineer"],
    area: "platforms",
    need: "Modernize a data platform",
    example: "I led a staged move to Microsoft Fabric. Parallel workspaces gave teams a way to check their reports before switching.",
    result: "We retired about 600 legacy licences. I reported 10–15% lower platform costs across SQL, compute and Fabric.",
    project: "metricgraph",
  },
  {
    id: "integration",
    label: "Data engineering",
    foundation: ["credentials"],
    credentials: ["fabric-data-engineer", "azure-data-engineer"],
    area: "platforms",
    need: "Automate recurring reports",
    example: "I connected 20+ systems and built monitored pipelines that processed 100+ files daily.",
    result: "I estimate that automation saved six product managers about 60 hours a week in total.",
  },
  {
    id: "rag",
    label: "AI engineering",
    foundation: ["smith", "credentials"],
    credentials: ["azure-ai-engineer"],
    area: "applied-ai",
    need: "Make AI answers verifiable",
    example: "I led a retrieval-based assistant pilot for service representatives. It brought product and campaign sources into the review process.",
    result: "Representatives could check the evidence before using an answer. The pilot kept the final decision with a person.",
    project: "mirrorarc",
  },
  {
    id: "agent-skills",
    label: "AI agents",
    foundation: ["smith", "credentials"],
    credentials: ["azure-ai-engineer", "smith-mlops"],
    area: "applied-ai",
    need: "Make agent work reviewable",
    example: "I turned recurring data engineering tasks into versioned instructions with defined inputs and checks. I separate implementation from independent review.",
    result: "Reviewers can trace a proposed change back to the task, the transformation rules and the tests.",
    project: "vcrs",
  },
];

export function connections(id: string) {
  return paths.filter(path => [path.id, path.area, ...path.foundation].some(item => item === id));
}

export function evidence(path: Path) {
  return {
    study: caseStudies.find(study => study.id === path.id)!,
    credentials: credentials.filter(item => path.credentials.includes(item.id)),
    project: projects.find(item => item.id === path.project),
  };
}
