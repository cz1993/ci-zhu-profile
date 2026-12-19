// Stable public IDs also key visitor feedback. Keep a node's ID when its copy changes.
export const knowledge = {
  optimization: [
    "Optimization",
    "Mathematical optimization seeks a feasible choice of decision variables that minimizes or maximizes an objective function. Constraints define the feasible set. A global optimum is at least as good as every other feasible choice.",
  ],
  "graph-theory": [
    "Graph theory",
    "Graph theory studies adjacency, connectivity and other properties of discrete structures called graphs. In G = (V, E), V is the vertex set and E is the edge set. In a simple undirected graph each edge is an unordered pair of distinct vertices. A directed edge is an ordered pair.",
  ],
  "relational-algebra": [
    "Relational algebra",
    "Relational algebra is a formal language for querying relations. A relation is a set of tuples over named attributes. Every operation returns a relation, so its result can be an input to another operation.",
  ],
  probability: [
    "Probability",
    "Probability theory models uncertainty. A probability space consists of a sample space Ω, a σ-algebra of events and a measure P assigning each event a value in [0, 1]. P(Ω) = 1. For any countable family of pairwise disjoint events, the probability of their union equals the sum of their probabilities.",
  ],
  statistics: [
    "Statistics",
    "Statistics studies how to collect, summarize and analyse data. Statistical inference uses a sampling design or a probability model to estimate unknown quantities, test hypotheses and quantify uncertainty about a population or process.",
  ],
  "operations-research": [
    "Operations research",
    "Operations research uses mathematical models to evaluate decisions in complex systems. It represents the available actions, resource constraints and performance criteria, then uses methods such as optimization, queueing theory and simulation to compare policies.",
  ],
  "markov-chains": [
    "Markov chains",
    "A discrete-time Markov chain is a sequence of random variables for which the conditional distribution of the next state given the entire history depends only on the current state. This is the Markov property.",
  ],
  "game-theory": [
    "Game theory",
    "Game theory studies strategic interactions in which each player’s payoff can depend on other players’ choices. A normal-form game specifies the players, each player’s available strategies and a payoff for each player under every strategy profile.",
  ],
  "information-retrieval": [
    "Information retrieval",
    "Information retrieval studies how to represent, index and retrieve items from a collection to satisfy an information need. A query expresses that need. A retrieval model scores or selects items by their estimated relevance.",
  ],
  "human-factors": [
    "Human factors",
    "Human factors, or ergonomics, studies how people interact with tools, tasks, environments and organizations. It applies findings about human capabilities and limits to design systems for both human well-being and overall performance.",
  ],
  logic: [
    "Logic",
    "Logic studies valid inference. In classical logic, a conclusion follows semantically from a set of premises if every interpretation that makes all the premises true also makes the conclusion true.",
  ],
  systems: [
    "Systems thinking",
    "Systems thinking studies how relationships among parts of a system produce behaviour over time. It makes the boundary of the system explicit and examines how interactions, feedback and delays generate patterns at the level of the whole.",
  ],
} as const;

export const experienceTopics = {
  "ms-fabric": [
    "Microsoft Fabric",
    "I led my engineering team through the design, implementation and validation of Fabric workloads. We moved reporting in stages and taught teams to build their own reports.",
  ],
  "capacity-monitoring": [
    "Fabric capacity",
    "We built a layer over Fabric capacity metrics to show consumption by item, operation and time window. It helped us distinguish a costly job from overlapping pipeline runs.",
  ],
  "azure-data-factory": [
    "Azure Data Factory",
    "I used Azure Data Factory and Microsoft Fabric to integrate 20+ source systems. Shared load rules let us add feeds without copying entire pipelines.",
  ],
  "master-model": [
    "Conformed master model",
    "I brought common business definitions into one model. A report author can reuse a measure instead of rebuilding the calculation in every dashboard.",
  ],
  "risk-ranking": [
    "Risk ranking",
    "For minimum advertised price (MAP) reviews, I ranked retailer–product pairs using past exceptions and current promotion status. I checked the rankings on four unseen weeks.",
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
    "I used Fabric capacity data to guide Spark pool sizing and changes to the layout of Parquet files in a lakehouse.",
  ],
  medallion: [
    "Medallion architecture",
    "I use bronze, silver and gold layers to separate raw records, validated data and business-ready tables.",
  ],
  mlops: [
    "MLOps",
    "I built a feature store and an MLOps workflow for tuning model parameters, evaluating forecasts and retraining as data or model performance drifted.",
  ],
  forecasting: [
    "Forecasting",
    "I deployed a system that selects among XGBoost, LSTM and random forest models for each retailer and product category.",
  ],
  "model-evaluation": [
    "Model evaluation",
    "For demand forecasts I check the size and direction of errors. For risk rankings I measure what share of new exceptions the team could find with a fixed review budget.",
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
  section?: string;
  projectId?: string;
  links: readonly [Link, ...Link[]];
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
        "Cloud spend is the objective to minimize. The refresh deadlines and capacity needed to run concurrent workloads constrain the feasible choices.",
      ],
      [
        "power-bi",
        "graph-theory",
        "Represent models and reports as two sets of vertices. Edges record which reports query each model. The neighbours of a model are the reports to check before retiring it.",
      ],
      [
        "azure-sql",
        "relational-algebra",
        "A selective filter before an inner join can reduce intermediate rows when the predicate depends on just one input.",
      ],
    ],
  },
  {
    id: "reporting-time",
    label: "Faster decisions",
    title: "From raw data to a decision",
    caseId: "integration",
    section: "reporting",
    detail:
      "I automated reporting for six product managers. I estimate that the time from raw data to a decision fell by 90%, to about a tenth of the original duration.",
    links: [
      [
        "pipelines",
        "systems",
        "The workflows processed 100+ files daily. A slow import could delay every dependent report. Tracking both arrival and completion times helps isolate the bottleneck.",
      ],
      [
        "sql-server",
        "relational-algebra",
        "Joining two tables at different levels of detail can multiply rows. Check the join keys and reconcile totals before publishing the result.",
      ],
      [
        "metadata-pipelines",
        "graph-theory",
        "A directed acyclic graph can represent load dependencies. A topological ordering puts every prerequisite before the task that needs it.",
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
        "A stock allocation model can minimize expected shortage and holding costs subject to inventory and shipping constraints.",
      ],
      [
        "model-evaluation",
        "statistics",
        "Absolute error discards the sign. Mean signed error by channel can reveal systematic overforecasting or underforecasting.",
      ],
      [
        "mlops",
        "probability",
        "A forecast distribution gives the probability of demand exceeding stock. A point forecast alone cannot provide that probability.",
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
      [
        "azure-search",
        "information-retrieval",
        "Search ranks candidate passages. If the governing document is missing from the retrieved set, the representative cannot verify an answer against it.",
      ],
      [
        "retrieval",
        "logic",
        "If eligibility requires two conditions, evidence for only one cannot establish eligibility. A reviewer needs a source for each premise.",
      ],
      [
        "human-review",
        "human-factors",
        "Keeping the campaign terms in view while reading a suggestion reduces the working memory needed to compare them.",
      ],
    ],
  },
  {
    id: "release-time",
    label: "Automated releases",
    title: "Faster, repeatable releases",
    caseId: "rag",
    section: "release-controls",
    detail:
      "Reusable Azure DevOps pipelines shortened deployment cycles by 30%. Automated checks reduced manual work and helped prevent missed steps.",
    links: [
      [
        "azure-devops",
        "systems",
        "A failed check sends a change back for correction. The delay before that feedback arrives affects the amount of work waiting for review.",
      ],
      [
        "release-controls",
        "logic",
        "If approval requires passing tests, a failed test rules out approval. Passing tests alone cannot establish that every other requirement holds.",
      ],
      [
        "human-review",
        "human-factors",
        "Displaying failed checks next to the proposed change reduces the number of places a reviewer must search before deciding whether to release it.",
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
        "A first-order model of checkout assumes that two shoppers in the same state have the same next-step probabilities given the same time, regardless of how they arrived.",
      ],
      [
        "customer-analytics",
        "statistics",
        "Comparing checkout completion rates across channels requires consistent denominators. A difference in the mix of returning shoppers can also change the observed rates.",
      ],
      [
        "sql-server",
        "relational-algebra",
        "A single order can have several payments. Group payments by order ID before joining them to orders to avoid counting the same sale more than once.",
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
      [
        "source-tracing",
        "graph-theory",
        "In a knowledge graph, a directed path through ‘derived from’ links can connect a summary to its source document.",
      ],
      [
        "heuristics",
        "human-factors",
        "Showing the source date next to a summary reduces the need to remember it while switching between views.",
      ],
      [
        "human-review",
        "information-retrieval",
        "A retrieved document can be relevant to the topic and still fail to support a specific claim. Trace each claim to the passage that supplies the evidence.",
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
        "Reachability in a directed dependency graph identifies every report downstream of a measure, including reports connected through intermediate models.",
      ],
      [
        "metric-governance",
        "game-theory",
        "Two teams can each benefit from keeping a local definition even though a shared definition would reduce total reconciliation work. The payoff for adopting it depends on the other team’s choice.",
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
      [
        "solid",
        "logic",
        "A subtype must preserve the guarantees its callers rely on. A counterexample in which a valid input breaks a promised postcondition disproves substitutability.",
      ],
      [
        "validation",
        "graph-theory",
        "A depth-first search can detect a cycle in a directed dependency graph when it reaches a vertex still on the active search path.",
      ],
    ],
  },
  {
    id: "island-discoveries",
    label: "Island discoveries",
    title: "VibeRoll · Build an island one prompt at a time",
    projectId: "viberoll",
    detail:
      "In my browser game, fictional AI models make discoveries and mistakes. Players decide when to spend tokens on more attempts and when to improve their checks.",
    links: [
      [
        "validation",
        "probability",
        "The same starting seed and sequence of actions reproduce a game. Tests can then detect a change in the rules without a lucky draw masking it.",
      ],
      [
        "heuristics",
        "human-factors",
        "The game reveals controls as players need them. The first lesson asks them to collect a discovery before they manage a squad.",
      ],
    ],
  },
  {
    id: "fabric-transition",
    label: "Reports during migration",
    title: "Move reporting in stages",
    caseId: "fabric",
    detail:
      "I led my team through migration and validation. Running workspaces in parallel let users check access and compare totals before switching. Near-real-time ingestion is still in progress.",
    links: [
      ["ms-fabric", "systems", "People, reports, access and data movement had to change in a workable order."],
      [
        "capacity-monitoring",
        "graph-theory",
        "A conflict graph can join refreshes that must run at different times. A proper coloring assigns a different time slot to each pair of conflicting jobs.",
      ],
      [
        "spark",
        "optimization",
        "We used job-level consumption to decide when to adjust Spark pools or change the layout of lakehouse files.",
      ],
    ],
  },
  {
    id: "self-service",
    label: "Wider adoption",
    title: "Self-service analytics across teams",
    caseId: "fabric",
    section: "self-service",
    detail:
      "At least 8× as many people used the shared data platform once business teams could analyse data and build their own reports.",
    links: [
      ["ms-fabric", "systems", "We combined the technical migration with user training and a fallback plan."],
      [
        "power-bi",
        "graph-theory",
        "Breadth-first search from a shared model can identify its direct consumers first, followed by reports that depend on them indirectly.",
      ],
      [
        "master-model",
        "relational-algebra",
        "A common model gives report authors a consistent way to join records across sources.",
      ],
    ],
  },
  {
    id: "shared-measures",
    label: "Consistent KPIs",
    title: "Fewer conflicting measures across dashboards",
    caseId: "integration",
    section: "shared-measures",
    detail:
      "A conformed master model in a medallion architecture cut conflicting and redundant dashboard measures and KPIs by 70%.",
    links: [
      [
        "medallion",
        "relational-algebra",
        "Joining standardized customer keys lets several source tables refer to the same customer. A nonunique key in the master table could multiply rows and distort totals.",
      ],
      [
        "azure-data-factory",
        "systems",
        "Shared ingestion rules let us add feeds without creating a new process for each source.",
      ],
      [
        "master-model",
        "graph-theory",
        "Represent dashboards and measures as a bipartite graph. Shared neighbours reveal where several dashboards use the same definition.",
      ],
      [
        "metadata-pipelines",
        "graph-theory",
        "A directed edge from each input to its output lets a traversal identify tables that depend on a failed feed.",
      ],
    ],
  },
  {
    id: "map-risk",
    label: "Targeted MAP reviews",
    title: "Finding more exceptions with the same review budget",
    caseId: "map-intelligence",
    detail:
      "In a four-week backtest for minimum advertised price (MAP) reviews, the highest-risk 10% of pairs accounted for 35% of new exceptions. That is 3.5× the random baseline.",
    links: [
      [
        "risk-ranking",
        "probability",
        "Past exceptions and promotion status helped estimate which pairs were most likely to show a new exception.",
      ],
      [
        "model-evaluation",
        "statistics",
        "I compared the ranked list with random selection at the same review volume on four held-out weeks.",
      ],
      [
        "mlops",
        "operations-research",
        "With equal review costs, choosing the highest probabilities maximizes the expected number of exceptions found within the review limit.",
      ],
    ],
  },
  {
    id: "agent-delivery",
    label: "Multi-agent delivery",
    title: "Coordinating independent engineering tasks",
    caseId: "agent-skills",
    section: "agent-delivery",
    detail:
      "I coordinated eight AI agents that delivered over 1,500 pull requests. I isolated tasks in separate workspaces and required independent review against the original request.",
    links: [
      [
        "agent-workflows",
        "systems",
        "I let independent tasks run together and sequenced tasks that needed an earlier result.",
      ],
      [
        "validation",
        "logic",
        "A single failing example can disprove a claim about every input. Passing a finite test suite only verifies the cases it covers.",
      ],
      [
        "human-review",
        "human-factors",
        "A handoff that separates verified results from open questions helps the next reviewer direct attention to the changes that still need scrutiny.",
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
export const isKnowledge = (id: NodeId): id is keyof typeof knowledge => Object.hasOwn(knowledge, id);
export const outcomeLink = (s: Outcome) =>
  "caseId" in s ? "/work/" + s.caseId + ("section" in s ? "#" + s.section : "") : "#" + s.projectId;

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
  const academic = isKnowledge(id);
  const [label, detail] = academic ? knowledge[id] : experienceTopics[id as keyof typeof experienceTopics];
  return { kind: academic ? "Knowledge" : "Experience", label, title: label, detail } as const;
}

// Without JavaScript, take readers directly to the academic entry or supporting work.
export function topicLink(id: NodeId) {
  return isKnowledge(id) ? "#study-" + id : outcomeLink(connectionsFor(id)[0].outcome);
}
