import credentials from "@/profile/credentials.json";
import { caseStudies, projects } from "./site";

export const workAreas = [
  {
    id: "platforms",
    label: "Platforms",
    title: "Data platforms",
    summary: "At least 8× as many people used the platform after we introduced self-service reporting. One set of definitions cut conflicting and duplicate dashboard measures by 70%.",
  },
  {
    id: "decisions",
    label: "Decisions",
    title: "Decision science",
    summary: "In a four-week backtest of minimum advertised price (MAP) data, reviewing the riskiest 10% of retailer–product pairs would have caught 35% of new exceptions, 3.5× the share expected at random.",
  },
  {
    id: "applied-ai",
    label: "Applied AI",
    title: "AI & engineering",
    summary: "I automated release checks to cut deployment time by 30%. In my own projects, I coordinated eight AI agents that delivered over 1,500 pull requests.",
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
    need: "Forecast demand by retailer",
    example: "I built a system that compares XGBoost, LSTM and random forest forecasts for each retailer and product category.",
    result: "Planners used it to weigh shortages against overstock. The reported mean absolute percentage error (MAPE) was 10.8.",
  },
  {
    id: "map-intelligence",
    label: "MAP intelligence",
    credentials: ["smith-mlops"],
    area: "decisions",
    need: "Prioritize MAP exceptions",
    example: "I ranked retailer–product pairs by the risk of a new minimum advertised price (MAP) exception.",
    result: "In a four-week backtest, reviewing the top 10% would have identified 35% of new exceptions, 3.5× the random baseline.",
  },
  {
    id: "fabric",
    label: "Architecture",
    credentials: ["fabric-analytics-engineer", "fabric-data-engineer"],
    area: "platforms",
    need: "Migrate to Microsoft Fabric",
    example: "I led my team through implementation and validation. We built a tool to trace Fabric capacity spikes to individual jobs.",
    result: "Workload tuning, cloud sizing, reservations and retiring legacy licences contributed to average platform savings of 20–25% through 2026.",
    project: "metricgraph",
  },
  {
    id: "integration",
    label: "Data engineering",
    credentials: ["fabric-data-engineer", "azure-data-engineer"],
    area: "platforms",
    need: "Integrate 20+ data sources",
    example: "I built metadata-driven pipelines in Azure Data Factory and Fabric. We could add a source by defining its load rules once.",
    result: "A medallion architecture and conformed master model let teams reuse the same measures across dashboards.",
  },
  {
    id: "rag",
    label: "AI and release engineering",
    credentials: ["azure-ai-engineer"],
    area: "applied-ai",
    need: "Verify AI answers and releases",
    example: "I led a pilot that let service representatives check suggested answers against their sources.",
    result: "For software releases, I put recurring checks into reusable Azure DevOps pipelines so engineers had fewer manual steps to repeat.",
    project: "mirrorarc",
  },
  {
    id: "agent-skills",
    label: "Multi-agent systems",
    credentials: ["azure-ai-engineer", "smith-mlops"],
    area: "applied-ai",
    need: "Coordinate a team of AI agents",
    example: "In my own projects I give each agent a defined task, an isolated workspace and a way to test the change.",
    result: "An independent reviewer checks the code and test results against the original request.",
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
