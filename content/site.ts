// Public copy. Claim boundaries live in profile/facts.json.

export const profile = {
  name: "Ci Zhu",
  role: "Data & AI Leader",
  location: "Greater Toronto Area, Canada",
  intro: "I lead data and AI teams across business and IT. We build self-service data platforms, forecast demand and automate software delivery.",
  about: "I’ve spent about a decade working in data and 5+ years leading teams. I started as a business intelligence developer at LG Electronics. Today I lead data strategy and analytics at Enercare.",
  links: {
    linkedin: "https://www.linkedin.com/in/ci-zhu/",
    github: "https://github.com/cz1993",
    website: "https://ci-zhu.com/"
  }
};

export const notesIndex = "/notes";
export const workSection = "#work";

export const navigation = [
  {
    label: "Overview",
    href: "#top"
  },
  {
    label: "Work",
    href: workSection
  },
  {
    label: "Experience",
    href: "#experience"
  },
  {
    label: "Projects",
    href: "#projects"
  },
  {
    label: "Field notes",
    href: notesIndex
  }
];

export const proof = [
  {
    id: "cost",
    value: "20–25%",
    label: "Average platform cost savings",
    context: "We optimized cloud workloads and retired legacy licences",
    href: "/work/fabric"
  },
  {
    id: "decision",
    value: "90%",
    label: "Less time from data to decision",
    context: "Estimated after automating reports for six product managers",
    href: "/work/integration#reporting"
  },
  {
    id: "deployment",
    value: "30%",
    label: "Shorter deployment cycles",
    context: "Reusable pipelines automate checks and cut manual steps",
    href: "/work/rag#release-controls"
  }
] as const;

export const scope = [
  {
    id: "team",
    value: "8×",
    label: "Platform adoption",
    context: "Minimum growth in users after we introduced self-service reporting",
    href: "/work/fabric#self-service"
  },
  {
    id: "systems",
    value: "70%",
    label: "Fewer conflicting or duplicate KPIs",
    context: "Teams reuse measures from a shared dashboard model",
    href: "/work/integration#shared-measures"
  },
  {
    id: "agents",
    value: "1,500+",
    label: "Pull requests delivered",
    context: "I coordinated a team of eight AI agents",
    href: "/work/agent-skills#agent-delivery"
  }
] as const;

export const audienceModes = [
  {
    label: "Leadership",
    headline: "Leading a data and AI team",
    description: "Following team changes in 2026, I now lead eight engineers across three functions. My team includes a mix of direct and dotted-line reports.",
    team: [
      { count: 3, role: "Data Engineers" },
      { count: 3, role: "Data Analytical Engineers" },
      { count: 2, role: "AI Engineers" },
    ],
    href: "#leadership",
    link: "How I lead"
  },
  {
    label: "Engineering",
    headline: "One definition across dashboards",
    description: "I use metadata to bring new sources into Azure Data Factory and Fabric. A shared model cut conflicting and duplicate dashboard measures by 70%.",
    href: "/work/integration#shared-measures",
    link: "How the model works",
    comparison: {
      caption: "Conflicting or duplicate dashboard measures",
      rows: [
        { label: "Before the shared model", percent: 100 },
        { label: "After the shared model", percent: 30 },
      ]
    }
  },
  {
    label: "Business",
    headline: "From raw data to a decision",
    description: "I automated recurring reports for six product managers. I estimate that the time from raw data to a decision fell by 90%.",
    href: "/work/integration#reporting",
    link: "Read the automation case",
    comparison: {
      caption: "Time from raw data to a decision",
      rows: [
        { label: "Before automation", percent: 100 },
        { label: "After automation (estimated)", percent: 10 },
      ]
    }
  }
];

export const caseStudies = [
  {
    id: "fabric",
    relevantTraining: ["fabric-analytics-engineer", "fabric-data-engineer"],
    title: "Moving reporting to Microsoft Fabric",
    tag: "Data platforms",
    summary: "I led my engineering team through the design, implementation and validation of a phased Fabric migration. Business teams gained the tools to build their own reports.",
    outcome: "At least 8× as many people used the shared platform after we introduced self-service analytics. Through 2026, I calculated average cost savings of 20–25% across Azure SQL, compute and Microsoft Fabric.",
    related: "integration",
    stack: [
      "Microsoft Fabric",
      "Power BI",
      "Azure SQL",
      "Fabric capacity metrics",
      "Apache Spark",
      "Lakehouse",
      "Parquet"
    ]
  },
  {
    id: "rag",
    relevantTraining: ["azure-ai-engineer"],
    title: "Checking AI answers and software releases",
    tag: "AI & engineering",
    summary: "I led a service assistant pilot and standardized software releases. In both workflows, I designed the checks around the decision a person had to make.",
    outcome: "We deployed the assistant as a pilot with human review. Representatives could check each answer against its sources. In the separate release workflow, reusable Azure DevOps pipelines shortened deployment cycles by 30%.",
    related: "agent-skills",
    stack: [
      "Azure AI Foundry",
      "Azure AI Search",
      "Retrieval-augmented generation",
      "Azure DevOps",
      "Automated testing"
    ]
  },
  {
    id: "integration",
    relevantTraining: ["fabric-data-engineer", "azure-data-engineer"],
    title: "One pipeline design for 20+ source systems",
    tag: "Data engineering",
    summary: "I built metadata-driven pipelines in Azure Data Factory and Microsoft Fabric so the team could add sources without building a new workflow for every feed.",
    outcome: "We integrated 20+ source systems. A conformed master model gave dashboards a common set of definitions and cut conflicting and redundant measures by 70%.",
    related: "fabric",
    stack: [
      "Azure Data Factory",
      "Microsoft Fabric",
      "Metadata-driven pipelines",
      "Medallion architecture",
      "Dimensional modelling",
      "Power BI"
    ]
  },
  {
    id: "commerce",
    relevantTraining: [],
    title: "Connecting Shopify and Magento data",
    tag: "Commerce analytics",
    summary: "I led business intelligence for a Shopify employee and partner store. I later worked with the commerce team to launch a Magento store for consumers.",
    outcome: "Teams could analyse orders, payments and customer activity alongside marketing data across the purchase journey.",
    related: "forecast",
    stack: [
      "Shopify",
      "Magento",
      "SQL Server",
      "Salesforce Marketing Cloud",
      "Google Analytics 4"
    ]
  },
  {
    id: "forecast",
    relevantTraining: ["smith-mlops"],
    title: "Choosing a demand model for each retailer",
    tag: "Decision science",
    summary: "I built and deployed a forecasting system that selects the best-performing model for each retail channel and product category as demand changes.",
    outcome: "Planners used the forecasts to weigh the risk of shortages against the cost of excess stock. The system had a reported MAPE of 10.8.",
    related: "map-intelligence",
    stack: [
      "Demand forecasting",
      "XGBoost",
      "LSTM",
      "Random forest",
      "Feature store",
      "MLOps"
    ]
  },
  {
    id: "map-intelligence",
    relevantTraining: ["smith-mlops"],
    title: "MAP intelligence for weekly reviews",
    tag: "Decision science",
    summary: "I analysed minimum advertised price (MAP) exceptions to answer a practical question. If reviewers can check only a fraction of retailer–product pairs, where should they start?",
    outcome: "In a four-week backtest, checking the highest-risk 10% of pairs would have caught 35% of new exceptions. That is 3.5× the share expected from reviewing the same number at random.",
    comparison: {
      caption: "Share of new exceptions found by checking 10% of pairs",
      rows: [
        { label: "Random selection (expected)", percent: 10 },
        { label: "Risk ranking (backtest)", percent: 35 }
      ]
    },
    related: "forecast",
    stack: [
      "Risk ranking",
      "Time series",
      "Event detection",
      "Backtesting",
      "Model evaluation"
    ]
  },
  {
    id: "agent-skills",
    relevantTraining: ["azure-ai-engineer", "smith-mlops"],
    title: "Coordinating a team of AI agents",
    tag: "Independent engineering",
    resultId: "agent-delivery",
    summary: "I designed a multi-agent workflow for my own engineering projects. Each change has a clear owner, a testable goal and a reviewer who did not write the code.",
    outcome: "I coordinated a team of eight AI agents that delivered over 1,500 pull requests. Reviewers could trace each change back to its original request and test results.",
    related: "rag",
    stack: [
      "Multi-agent systems",
      "Task planning",
      "Agent skills",
      "Git",
      "Independent review"
    ]
  }
] as const;

export const experience = [
  {
    id: "enercare",
    years: "2024–Present",
    company: "Enercare",
    role: "Senior Manager, Data Strategy and Analytics",
    detail: "I set the data roadmap with business and IT leaders. I lead a team of eight across data engineering, analytics and AI. We own the platform from architecture through rollout.",
    results: [
      {
        title: "Self-service analytics",
        text: "I led the move to Microsoft Fabric. We ran Power BI workspaces side by side, checked reports with their owners and trained teams to build their own. At least 8× as many people now use the shared platform.",
        href: "/work/fabric#self-service"
      },
      {
        title: "Consistent reporting",
        text: "We built metadata-driven pipelines in Azure Data Factory and Fabric for 20+ source systems. A conformed master model across our medallion architecture cut conflicting and duplicate dashboard measures by 70%.",
        href: "/work/integration#shared-measures"
      },
      {
        title: "Platform costs",
        text: "We traced Fabric consumption to individual jobs, tuned Spark pools and queries, and adjusted cloud sizing and reservations. I calculated average platform savings of 20–25% through 2026.",
        href: "/work/fabric#capacity"
      },
      {
        title: "Software delivery",
        text: "I standardized release requests and reviews. Reusable Azure DevOps pipelines automated recurring checks, reduced manual steps and shortened deployment cycles by 30%.",
        href: "/work/rag#release-controls"
      },
      {
        title: "Customer service",
        text: "I led a knowledge assistant pilot with human review. Service representatives could check a suggested answer against campaign terms and product documents before using it on a call.",
        href: "/work/rag"
      }
    ],
    roles: [],
    recognition: []
  },
  {
    id: "lg",
    years: "2017–2023",
    company: "LG Electronics",
    role: "From Business Intelligence Developer to Senior Manager",
    detail: "I started by building SQL reporting systems and went on to lead three developers and four department analysts across forecasting, commerce and business intelligence.",
    roles: [
      {
        years: "2022–2023",
        title: "Senior Manager, Digital Transformation and Data Science",
        summary: "Led demand forecasting and retail, marketing and financial analytics. Worked with the commerce team on the consumer store launch."
      },
      {
        years: "2021–2022",
        title: "Manager, Digital Transformation and Data Science",
        summary: "Prioritized analytics projects with business and IT leaders as supply disruptions changed inventory decisions."
      },
      {
        years: "2018–2021",
        title: "Business Intelligence Architect",
        summary: "Designed dimensional models, integrated business systems and led reporting for an employee and partner store."
      },
      {
        years: "2017–2018",
        title: "Business Intelligence Developer",
        summary: "Built SQL Server databases and monitored file imports that fed recurring product reports."
      }
    ],
    results: [
      {
        title: "Reporting automation",
        text: "Our workflows processed 100+ files daily. I automated recurring reports for six product managers and estimate that the time from raw data to a decision fell by 90%.",
        href: "/work/integration#reporting"
      },
      {
        title: "Inventory planning",
        text: "I deployed a forecasting system that compared XGBoost, LSTM and random forest models by retail channel and product category. The reported mean absolute percentage error (MAPE) was 10.8.",
        href: "/work/forecast"
      },
      {
        title: "Commerce analytics",
        text: "I connected orders and payments to marketing activity so teams could follow the customer journey from campaign to purchase.",
        href: "/work/commerce"
      }
    ],
    recognition: [
      "LG Excellence Award",
      "LG Ovation Award"
    ],
  }
];

export const leadership = [
  {
    title: "Lead through influence",
    body: "I ask the people affected by a change to help shape it, even when I have the authority to decide. Business and IT leaders helped choose which reports to move first and who would own each measure."
  },
  {
    title: "Make decisions transparent",
    body: "I explain what’s changing and why. I value the same openness from my team, especially when someone spots a risk. Before switching to Fabric, we compared the old and new reports with their owners and kept a fallback plan."
  },
  {
    title: "Give people a say in the work",
    body: "I find that people are more motivated when they can put their ideas into practice. I invite team members to identify what slows them down and help decide what to improve."
  },
  {
    title: "Share knowledge",
    body: "I enjoy sharing what I learn. My team taught business users to build their own reports and showed engineers how to trace a spike in capacity use to the job that caused it."
  }
];

export const skillGroups = [
  {
    title: "Enterprise data platforms",
    items: [
      "Microsoft Fabric",
      "Azure SQL / SQL Server",
      "Azure Data Factory",
      "Metadata-driven pipelines",
      "Medallion architecture",
      "Spark and Parquet",
      "Lakehouse and warehouse architecture",
      "ETL / ELT",
      "SSIS",
      "Data modeling",
      "Power BI",
      "SSAS",
      "Azure DevOps"
    ]
  },
  {
    title: "Analytics & business applications",
    items: [
      "Retail and e-commerce analytics",
      "Demand forecasting",
      "XGBoost, LSTM and random forests",
      "MLOps and feature stores",
      "Risk ranking and backtesting",
      "Customer segmentation",
      "Marketing intelligence",
      "Financial and supply-chain reporting",
      "Reporting automation"
    ]
  },
  {
    title: "Applied AI & engineering",
    items: [
      "Retrieval-augmented generation",
      "Azure AI Foundry",
      "Azure AI Search",
      "Agent skills",
      "AI-assisted development",
      "Multi-agent workflows",
      "Knowledge and KPI tools"
    ]
  },
  {
    title: "Leadership & delivery",
    items: [
      "Cross-functional team leadership",
      "Platform roadmaps",
      "Stakeholder communication",
      "Change management",
      "Training and adoption",
      "Cost management",
      "Delivery sequencing"
    ]
  }
];

export const aiEngineering = [
  {
    title: "Retrieval with human review",
    detail: "In the customer service pilot, Azure AI Search retrieved relevant material for customer-service questions. Representatives could review the evidence before using a suggested answer."
  },
  {
    title: "Multi-agent delivery",
    detail: "I coordinated eight AI agents that delivered over 1,500 pull requests. I isolate each task, limit its tools and reuse tested instructions for common jobs such as documenting data transformations."
  },
  {
    title: "Independent review",
    detail: "I separate research, implementation and review. A second reviewer checks the change against the original request and the test results. I document these practices in the Vibe Coding Repository Standard."
  },
  {
    title: "Traceable sources",
    detail: "In MirrorArc, I keep the original file alongside its derived knowledge. In MetricGraph, I show who owns a metric and which definition a report uses."
  }
];

export const projects = [
  {
    id: "mirrorarc",
    name: "MirrorArc",
    status: "Technical alpha",
    title: "Source tracking for knowledge work",
    summary: "MirrorArc connects original files to Markdown and derived notes. You can trace a summary back to its source and see when it needs a refresh.",
    problem: "Sources, summaries, and decisions lose context when their relationships disappear.",
    contribution: "Architecture, workflow design, and implementation with AI-assisted development.",
    approach: [
      "Keep original records authoritative.",
      "Expose source relationships and lifecycle state.",
      "Connect catalog, metadata, and document views."
    ],
    boundary: "The Ontario electricity demo is educational. It uses no live grid data and provides no forecasts or alerts. The project is independent of the energy sector.",
    links: [
      {
        label: "Explore the demo",
        href: "https://cz1993.github.io/MirrorArc/"
      },
      {
        label: "Read the repository",
        href: "https://github.com/cz1993/MirrorArc"
      },
      {
        label: "Project overview",
        href: "https://cz1993.github.io/MirrorArc/project/"
      }
    ],
    technology: [
      "Python",
      "Markdown",
      "Source mirroring",
      "Knowledge relationships"
    ]
  },
  {
    id: "metricgraph",
    name: "MetricGraph",
    status: "Working synthetic-data demo",
    title: "KPI governance for Microsoft Fabric and Power BI",
    summary: "MetricGraph links the business definition of a key performance indicator to its calculation, owner, versions and reports. You can explore which reports a change would affect.",
    problem: "Reports multiply faster than agreement on what the numbers mean.",
    contribution: "Domain modeling, architecture, interface design, and implementation.",
    approach: [
      "Separate business definitions from technical measures.",
      "Track versions, variants, ownership, and approvals.",
      "Show relationships and change impact."
    ],
    boundary: "The demo uses synthetic metadata in the browser. It has no live Fabric tenant connection and does not execute DAX.",
    links: [
      {
        label: "Explore the synthetic demo",
        href: "https://cz1993.github.io/MetricGraph/"
      },
      {
        label: "Read the repository",
        href: "https://github.com/cz1993/MetricGraph"
      }
    ],
    technology: [
      "Microsoft Fabric / Power BI metadata",
      "React",
      "TypeScript",
      "Relational registry",
      "Graph exploration"
    ]
  },
  {
    id: "vcrs",
    name: "Vibe Coding Repository Standard",
    status: "Public preview",
    title: "Repository practices for AI-assisted development",
    summary: "VCRS is an independent, open-source toolkit for writing focused agent instructions, keeping documentation current and separating implementation from review.",
    problem: "Fast code generation can outpace shared understanding.",
    contribution: "Workflow design, repository practices, and reference implementation.",
    approach: [
      "Inventory the repository before restructuring.",
      "Keep permanent instructions small.",
      "Separate implementation and review."
    ],
    boundary: "This community project is a public preview, with no vendor endorsement or official standards status.",
    links: [
      {
        label: "Explore the toolkit",
        href: "https://github.com/cz1993/vibe-coding-repository-standard"
      }
    ],
    technology: [
      "Repository standards",
      "Agent workflows",
      "Python validator",
      "Documentation practices"
    ]
  },
  {
    id: "viberoll",
    name: "VibeRoll",
    status: "Playable browser game",
    title: "Build an island one prompt at a time",
    summary: "Start with a campfire and a handful of tokens. Each prompt can uncover a tool, unlock a craft or leave a hallucination to fix. Spend your discoveries on more attempts or better checks.",
    problem: "How much of a good result comes from luck, and how much comes from the checks around it?",
    contribution: "I built the game engine, the island and a simulator that compares different ways to play.",
    approach: [
      "Give each fictional model a cost and a skill.",
      "Show which results the verifier catches and what slips through.",
      "Replay the same sequence of choices to test changes to the rules."
    ],
    boundary: "The models are fictional. Progress stays in this browser. A larger screen works best.",
    links: [
      {
        label: "Play VibeRoll",
        href: "/viberoll/"
      },
      {
        label: "Read the repository",
        href: "https://github.com/cz1993/viberoll"
      }
    ],
    technology: [
      "TypeScript",
      "React",
      "Canvas",
      "Three.js"
    ]
  }
];

export const education = [
  {
    id: "smith",
    years: "2020–2021",
    school: "Smith School of Business at Queen’s University",
    degree: "Master of Management in Artificial Intelligence",
    program: "Artificial intelligence and management",
    logo: "/smith-school-logo.webp",
    logoAlt: "Smith School of Business at Queen’s University"
  },
  {
    id: "waterloo",
    years: "2011–2015",
    school: "University of Waterloo",
    degree: "Honours Mathematics — Mathematical Optimization",
    program: "Operations Research Specialization and Joint Honours Statistics",
    logo: "/university-of-waterloo-logo.webp",
    logoAlt: "University of Waterloo"
  }
];

export const seo = {
  title: "Ci Zhu | Data & AI Leader in Greater Toronto",
  description: "Ci Zhu leads data and AI teams in Greater Toronto. Explore Microsoft Fabric migrations, self-service analytics, demand forecasting and multi-agent engineering.",
  notesTitle: "Field notes on data platforms and applied AI",
  notesDescription: "Ci Zhu writes about Microsoft Fabric migration, knowledge governance and the decisions behind deploying AI in enterprise workflows."
};

export const notes = [
  {
    slug: "governed-knowledge-over-another-chatbot",
    date: "2026-07",
    modified: "2026-12-14",
    title: "Governed knowledge beats another chatbot",
    caseId: "rag",
    excerpt: "A useful knowledge assistant lets people check the source, find out who owns it and see whether the answer still applies.",
    sections: [
      {
        heading: "What happens when two sources disagree?",
        paragraphs: [
          "Imagine a service representative asking whether a customer qualifies for a campaign. A current product page and an old campaign brief can both look relevant to a search engine. They can also give different answers.",
          "Before designing a chat interface, I want to know which record governs that decision. A source link is useful only if a reviewer can tell which version it points to and what happened after it was written."
        ]
      },
      {
        heading: "Keep the original within reach",
        paragraphs: [
          "In MirrorArc, I keep source files separate from the notes derived from them. A summary can change as someone learns more, while the original record stays available for comparison. That separation also makes it easier to see which summaries need another look when the source changes."
        ]
      },
      {
        heading: "Test the handoff",
        paragraphs: [
          "Give a reviewer two conflicting documents and the proposed answer. Can they find the governing document, identify the difference and decide whether to escalate? That exercise tells me more about the usefulness of a knowledge system than a smooth exchange with a chatbot."
        ]
      }
    ]
  },
  {
    slug: "fabric-migration-is-an-operating-model",
    date: "2026-07",
    modified: "2026-12-14",
    title: "A Fabric migration is an operating-model change",
    caseId: "fabric",
    excerpt: "A Microsoft Fabric migration changes who owns reports, how teams use capacity and when they can retire legacy licences.",
    sections: [
      {
        heading: "Start with a report people depend on",
        paragraphs: [
          "Pick a report that a team uses to make a recurring decision. Ask who checks the numbers, when the data has to be ready and what the team will do if a refresh fails. Those answers define a useful first migration test.",
          "We started with parallel Power BI workspaces. That gave us a way to move reporting in stages and protect reporting continuity while people learned the new environment."
        ]
      },
      {
        heading: "Check the cutover with the user",
        paragraphs: [
          "A report can refresh successfully while a user still lacks access or finds a different total. Before switching, I want the report owner to compare the same reporting period in both places and trace any difference back to its source.",
          "Keep a fallback plan until the business team knows where to find its reports and who can help. Then decide which workspaces and licences can be retired."
        ]
      },
      {
        heading: "Separate the cost questions",
        paragraphs: [
          "The count of retired licences answers one question. The combined cost of databases, compute and Fabric capacity answers another. Track them separately to see whether a lower bill in one place has moved cost into another."
        ]
      }
    ]
  },
  {
    slug: "from-ai-demo-to-enterprise-system",
    date: "2026-07",
    modified: "2026-12-14",
    title: "From AI demo to enterprise system",
    caseId: "agent-skills",
    excerpt: "An enterprise AI pilot needs a specific task, a person who can check the output and a way to learn from errors.",
    sections: [
      {
        heading: "Choose a decision before choosing a model",
        paragraphs: [
          "A request to build an assistant leaves too much open. A request to help a representative find the current terms of a campaign gives the team a user, a source to inspect and a consequence to consider if the answer is wrong.",
          "For that task, a useful response should make the relevant passage easy to check. If the available material is out of date, the representative needs a clear way to escalate the question."
        ]
      },
      {
        heading: "Make one failure useful",
        paragraphs: [
          "Take a wrong answer and work backwards. Was the correct source available? Did retrieval return it? Did the model change the meaning? Could the reviewer see the problem before acting? Each answer points to a different fix.",
          "A missing policy calls for a conversation with its owner. A relevant passage buried in a long list calls for a retrieval change. Rewriting the prompt can leave both problems untouched."
        ]
      },
      {
        heading: "Decide what earns a wider release",
        paragraphs: [
          "I would keep a set of reviewed questions with expected sources, including cases where no answer is justified. Recheck them after a change, look at the time a reviewer spends and agree on who can pause or reverse a rollout."
        ]
      }
    ]
  }
];
