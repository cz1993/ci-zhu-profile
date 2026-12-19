import credentials from "@/profile/credentials.json";
import { caseStudies, projects } from "./site";

export const workAreas = [
  {
    id: "platforms",
    label: "Platforms",
    title: "Data platforms",
    summary: "I design the move from disconnected systems to shared reporting. That includes deciding what to migrate first and how to check reports before switching.",
  },
  {
    id: "decisions",
    label: "Decisions",
    title: "Decision science",
    summary: "I use forecasts and customer data to answer operating questions. How much stock should we carry? What happens between a campaign and a purchase?",
  },
  {
    id: "applied-ai",
    label: "Applied AI",
    title: "AI & engineering",
    summary: "I build ways for people to check an AI answer or a code change. My work spans a service pilot, release pipelines and reusable instructions for agents.",
  },
] as const;

type Path = {
  id: typeof caseStudies[number]["id"];
  label: string;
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
    credentials: ["smith-mlops"],
    area: "decisions",
    need: "Plan inventory under uncertainty",
    example: "I built and deployed a demand forecast so planners could weigh the cost of a shortage against the risk of excess stock.",
    result: "The model’s reported mean absolute percentage error (MAPE) was 10.8.",
  },
  {
    id: "commerce",
    label: "Analytics",
    credentials: ["fabric-analytics-engineer"],
    area: "decisions",
    need: "Trace a customer journey",
    example: "I led reporting for an employee store and worked on a consumer launch with the commerce team.",
    result: "Analysts could connect marketing activity to orders and payments across the purchase journey.",
  },
  {
    id: "fabric",
    label: "Architecture",
    credentials: ["fabric-analytics-engineer", "fabric-data-engineer"],
    area: "platforms",
    need: "Modernize a data platform",
    example: "I led a staged move to Microsoft Fabric. Parallel workspaces gave teams a way to check their reports before switching.",
    result: "Average platform savings reached 20–25% through 2026. We tuned queries, adjusted cloud capacity and retired legacy software licences.",
    project: "metricgraph",
  },
  {
    id: "integration",
    label: "Data engineering",
    credentials: ["fabric-data-engineer", "azure-data-engineer"],
    area: "platforms",
    need: "Automate recurring reports",
    example: "I built monitored pipelines that processed 100+ files daily and automated recurring reports for six product managers.",
    result: "I estimate that the time from raw data to a decision fell by 90%.",
  },
  {
    id: "rag",
    label: "AI engineering",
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
    credentials: ["azure-ai-engineer", "smith-mlops"],
    area: "applied-ai",
    need: "Automate releases and coordinate AI agents",
    example: "Reusable pipelines automated release checks and shortened deployment cycles by 30%.",
    result: "In a separate effort, I coordinated eight AI agents that delivered over 1,500 pull requests.",
    project: "vcrs",
  },
];

export function connections(id: string) {
  return paths.filter(path => path.area === id);
}

export function evidence(path: Path) {
  return {
    study: caseStudies.find(study => study.id === path.id)!,
    credentials: credentials.filter(item => path.credentials.includes(item.id)),
    project: projects.find(item => item.id === path.project),
  };
}
