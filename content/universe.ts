// Stable public IDs also key visitor feedback. Keep a node's ID when its copy changes.
export const knowledge = {
  optimization: [
    "Optimization",
    "Which combination of resources meets the requirements at the lowest cost? First separate the constraints from the objective.",
  ],
  "graph-theory": [
    "Graph theory",
    "A graph shows how things connect. Follow the links from a data model to its reports to see who might be affected when a definition changes.",
  ],
  "relational-algebra": [
    "Relational algebra",
    "Operations such as selecting, joining and projecting rows explain how a query transforms its inputs.",
  ],
  probability: [
    "Probability",
    "An estimate of demand becomes more useful when a planner can reason about the likelihood of a shortage.",
  ],
  statistics: [
    "Statistics",
    "Compare predictions with observations and investigate where the errors are concentrated.",
  ],
  "operations-research": [
    "Operations research",
    "Turn a decision about inventory, resources or timing into a model with constraints and trade-offs.",
  ],
  "markov-chains": [
    "Markov chains",
    "A model of transitions between states. In a simple customer journey the next step depends on the current state, such as having an item in the cart.",
  ],
  "game-theory": [
    "Game theory",
    "When people respond to the same incentive, each person’s best decision can depend on what others do. A shared target can change how teams act.",
  ],
  "information-retrieval": [
    "Information retrieval",
    "Select and rank relevant sources for a question. The quality of the retrieved evidence limits the usefulness of the answer.",
  ],
  "human-factors": [
    "Human factors",
    "What does someone need to see to catch a mistake, understand a recommendation or undo a decision?",
  ],
  logic: ["Logic", "Specific conditions turn an ambiguous requirement into something that can be checked."],
  systems: [
    "Systems thinking",
    "Follow a change through the people, services and data that depend on it. Look for failure modes at the handoffs.",
  ],
} as const;

export const experienceTopics = {
  "ms-fabric": [
    "Microsoft Fabric",
    "I led a staged move to Fabric, including architecture, rollout sequencing and adoption. Engineers implemented and validated the workloads.",
  ],
  "azure-sql": [
    "Azure SQL",
    "We used mirroring and Lakehouse shortcuts during the move, then assessed SQL, compute and Fabric costs together.",
  ],
  "power-bi": ["Power BI", "Parallel workspaces let users check their reports and access before switching."],
  "sql-server": [
    "SQL Server",
    "I designed normalized and dimensional models and connected operational sources to analytical reporting.",
  ],
  pipelines: [
    "Data pipelines",
    "I automated file processing and built monitoring, orchestration and access rules around recurring loads.",
  ],
  "metadata-pipelines": [
    "Metadata-driven pipelines",
    "I use metadata to define sources, destinations and load rules. One process can then handle many feeds without a separate pipeline for each.",
  ],
  spark: [
    "Apache Spark",
    "I use Spark to distribute transformations across workers. Partitioning and data movement influence how much work each worker has to do.",
  ],
  medallion: [
    "Medallion architecture",
    "I use bronze, silver and gold layers to separate raw records, validated data and business-ready tables.",
  ],
  mlops: [
    "MLOps",
    "I use machine learning operations to make model runs reproducible, evaluate changes and track performance after deployment.",
  ],
  forecasting: [
    "Forecasting",
    "I built and deployed a demand model for inventory and logistics planning during supply disruptions.",
  ],
  "model-evaluation": [
    "Model evaluation",
    "I look at the size of a forecasting error and whether the model overestimated or underestimated demand.",
  ],
  "commerce-analytics": [
    "Commerce analytics",
    "I led business intelligence for an employee and partner store and worked with the commerce team on a consumer launch.",
  ],
  "customer-analytics": [
    "Customer analytics",
    "I used customer clustering and segmentation to study differences between customer groups.",
  ],
  "azure-search": [
    "Azure AI Search",
    "A service pilot retrieved relevant product, process and campaign material for representatives to review.",
  ],
  retrieval: [
    "RAG",
    "Retrieval-augmented generation supplies the model with source material for its answer. A reviewer can inspect those sources.",
  ],
  "human-review": [
    "Human review",
    "I design workflows where a person can compare a proposed answer or engineering change with the underlying evidence.",
  ],
  "azure-devops": [
    "Azure DevOps",
    "I introduced deployment pipelines and a standard process for requesting, reviewing and fulfilling releases.",
  ],
  "release-controls": [
    "Release checks",
    "A repeatable release should make its inputs and review steps clear and give the team a way to recover.",
  ],
  "source-tracing": [
    "Source tracing",
    "I keep an original document separate from derived notes so readers can trace a summary and see what needs a refresh.",
  ],
  "data-lineage": [
    "Data lineage",
    "A dependency map lets a reviewer move from a reported measure back to its definition and source.",
  ],
  "metric-governance": [
    "KPI governance",
    "I model business definitions, technical variants, ownership and version history separately.",
  ],
  heuristics: [
    "Nielsen’s heuristics",
    "I apply Nielsen’s ten usability heuristics to evaluate interfaces. Two useful tests are whether people can see the current state and recover from mistakes.",
  ],
  "agent-workflows": [
    "AI agents",
    "I coordinated eight AI agents that delivered over 1,500 pull requests. Each task had defined inputs and review criteria. I kept implementation and independent review separate.",
  ],
  solid: [
    "SOLID principles",
    "I use design principles such as single responsibility to keep instructions, implementation and checks separate and easier to review.",
  ],
  validation: [
    "Automated tests",
    "I use executable checks to compare work with the request. The public toolkit includes a Python validator for repository practices.",
  ],
} as const;

export type Topic = keyof typeof experienceTopics | keyof typeof knowledge;
type Link = readonly [keyof typeof experienceTopics, keyof typeof knowledge, string];
type OutcomeSpec = {
  id: string;
  label: string;
  title: string;
  detail: string;
  caseId?: string;
  projectId?: string;
  links: readonly [Link, Link, Link];
};

// These relationships describe relevance. A theory is not a claim that a
// particular algorithm or technology powered the result.
export const outcomes = [
  {
    id: "platform-savings",
    label: "Lower platform costs",
    title: "Lower data platform costs",
    caseId: "fabric",
    detail:
      "Through 2026, platform savings averaged 20–25%. We optimized orchestration, database objects and queries, adjusted cloud sizing and reservations, and retired legacy licences.",
    links: [
      [
        "ms-fabric",
        "optimization",
        "Match cloud capacity and reservations to workload demand while keeping reports available.",
      ],
      [
        "power-bi",
        "graph-theory",
        "A report can depend on several models. Following those connections helps teams decide what to move together.",
      ],
      [
        "azure-sql",
        "relational-algebra",
        "Understanding joins and filters helps explain which queries consume capacity.",
      ],
    ],
  },
  {
    id: "reporting-time",
    label: "Faster decisions",
    title: "From raw data to a decision",
    caseId: "integration",
    detail:
      "I automated reporting for six product managers. I estimate that the time from raw data to a decision fell by 90%, to about a tenth of the original duration.",
    links: [
      [
        "pipelines",
        "systems",
        "The workflows processed 100+ files daily. Monitoring the whole sequence mattered as much as loading each file.",
      ],
      [
        "sql-server",
        "relational-algebra",
        "A reliable report starts with the right relationship between source records.",
      ],
      [
        "metadata-pipelines",
        "graph-theory",
        "A related design pattern is to describe dependencies in metadata so a pipeline can determine its next task.",
      ],
    ],
  },
  {
    id: "inventory-planning",
    label: "Planning for shortages",
    title: "Weighing shortages against excess stock",
    caseId: "forecast",
    detail:
      "The deployed forecast helped planners estimate demand during supply disruptions. The reported mean absolute percentage error (MAPE) was 10.8.",
    links: [
      [
        "forecasting",
        "operations-research",
        "The inventory decision combines a demand estimate with availability and delivery constraints.",
      ],
      [
        "model-evaluation",
        "statistics",
        "The same absolute error can mean stockouts or excess stock. The direction matters.",
      ],
      [
        "mlops",
        "probability",
        "A useful monitoring question is whether a sudden miss is isolated or the demand distribution has shifted.",
      ],
    ],
  },
  {
    id: "service-evidence",
    label: "Answers with sources",
    title: "Service answers that staff could verify",
    caseId: "rag",
    detail:
      "Representatives could inspect campaign, product and process information before using a suggested answer. The workflow was tested as a pilot with human review.",
    links: [
      ["azure-search", "information-retrieval", "Search selects the passages available to the assistant."],
      ["retrieval", "logic", "Does a source support the answer, and do the eligibility conditions apply?"],
      [
        "human-review",
        "human-factors",
        "Representatives need to see where an answer came from before they can use it.",
      ],
    ],
  },
  {
    id: "release-time",
    label: "Automated releases",
    title: "Faster, repeatable releases",
    caseId: "agent-skills",
    detail:
      "Reusable Azure DevOps pipelines shortened deployment cycles by 30%. Automated checks reduced manual work and helped prevent missed steps.",
    links: [
      ["azure-devops", "systems", "One release process connected request, review and deployment."],
      ["release-controls", "logic", "Explicit conditions make the release decision repeatable."],
      [
        "human-review",
        "human-factors",
        "Reviewers need a clear handoff and an understandable description of the change.",
      ],
    ],
  },
  {
    id: "purchase-journey",
    label: "From campaign to sale",
    title: "From campaign to payment",
    caseId: "commerce",
    detail:
      "Teams could examine orders, payments and customer activity alongside marketing data. I led reporting for one store and contributed to a second launch.",
    links: [
      [
        "commerce-analytics",
        "markov-chains",
        "One way to study a purchase journey is to model transitions between browsing, checkout and payment.",
      ],
      ["customer-analytics", "statistics", "Comparing segments can reveal where customers behave differently."],
      [
        "sql-server",
        "relational-algebra",
        "Connect transactions and payment records without counting an order twice.",
      ],
    ],
  },
  {
    id: "source-provenance",
    label: "Traceable summaries",
    title: "MirrorArc · Trace a summary to its source",
    projectId: "mirrorarc",
    detail:
      "My open-source technical alpha connects original files to derived notes. Readers can trace a claim back to a file and see when a summary needs another look.",
    links: [
      ["source-tracing", "graph-theory", "A path from note to source makes the origin of a claim visible."],
      [
        "heuristics",
        "human-factors",
        "Visibility of system status is a useful lens for asking whether someone can spot stale material.",
      ],
      [
        "human-review",
        "information-retrieval",
        "Finding a document is only the first step. The reader still needs to compare it with the summary.",
      ],
    ],
  },
  {
    id: "metric-impact",
    label: "Impact of KPI changes",
    title: "MetricGraph · Check the impact of a change",
    projectId: "metricgraph",
    detail:
      "My working demo lets a reader inspect a KPI’s definition, owner and downstream dependencies. It uses synthetic metadata, with no live tenant connection or DAX execution.",
    links: [
      [
        "data-lineage",
        "graph-theory",
        "Follow an edge from a measure to a report to see what a definition change could affect.",
      ],
      [
        "metric-governance",
        "game-theory",
        "Incentives can change how teams respond to a target. Who owns the definition and who is measured against it?",
      ],
      [
        "power-bi",
        "relational-algebra",
        "The demo shows how business definitions relate to technical measures and model structure.",
      ],
    ],
  },
  {
    id: "agent-review",
    label: "Checks on AI work",
    title: "VCRS · Review AI-assisted changes",
    projectId: "vcrs",
    detail:
      "My open-source public preview gives teams a way to check repository structure, focus agent instructions and separate implementation from independent review.",
    links: [
      [
        "agent-workflows",
        "systems",
        "Separate the researcher, implementer and reviewer so each has a clear responsibility.",
      ],
      ["solid", "logic", "Keep each rule focused enough to check independently."],
      [
        "validation",
        "graph-theory",
        "A repository is a network of dependencies. Checks can flag when a change crosses a boundary.",
      ],
    ],
  },
  {
    id: "fabric-transition",
    label: "Reports during migration",
    title: "Move reporting in stages",
    caseId: "fabric",
    detail:
      "I led the rollout plan and adoption work. Parallel workspaces, training and a fallback plan helped protect reporting continuity. Near-real-time ingestion is still in progress.",
    links: [
      ["ms-fabric", "systems", "People, reports, access and data movement had to change in a workable order."],
      [
        "medallion",
        "relational-algebra",
        "A related lakehouse pattern separates raw data from validated models and reporting tables.",
      ],
      [
        "spark",
        "optimization",
        "A design question for distributed processing is how to reduce data movement without losing parallelism.",
      ],
    ],
  },
] as const satisfies readonly OutcomeSpec[];

export type Outcome = (typeof outcomes)[number];
export type NodeId = Topic | Outcome["id"];
export const nodeIds = [
  ...Object.keys(knowledge),
  ...Object.keys(experienceTopics),
  ...outcomes.map((s) => s.id),
] as NodeId[];
export const isNode = (id: string): id is NodeId => nodeIds.some((key) => key === id);
export const outcomeLink = (s: Outcome) => ("caseId" in s ? "/work/" + s.caseId : "#" + s.projectId);

export const routes = outcomes.flatMap((outcome) =>
  outcome.links.map(([skill, idea, reason]) => ({
    outcome,
    skill,
    idea,
    reason,
  })),
);

export const connectionsFor = (id: NodeId) =>
  routes.filter((r) => r.outcome.id === id || r.skill === id || r.idea === id);
export function nodeInfo(id: NodeId) {
  const result = outcomes.find((s) => s.id === id);
  if (result) return { kind: "Outcome", label: result.label, title: result.title, detail: result.detail } as const;
  const academic = Object.hasOwn(knowledge, id);
  const [label, detail] = academic
    ? knowledge[id as keyof typeof knowledge]
    : experienceTopics[id as keyof typeof experienceTopics];
  return { kind: academic ? "Knowledge" : "Experience", label, title: label, detail } as const;
}
