// Public copy. Claim boundaries live in profile/facts.json.

export const profile = {
  name: "Ci Zhu",
  role: "Data & AI Leader",
  location: "Greater Toronto Area, Canada",
  intro: "I lead data and AI teams across business and IT. We build reporting platforms, forecast demand and automate software delivery.",
  about: "I’ve spent about a decade working in data and 5+ years leading teams. I started as a business intelligence developer at LG Electronics. Today I lead a team of 8 at Enercare.",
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
    href: "/work/integration"
  },
  {
    id: "deployment",
    value: "30%",
    label: "Shorter deployment cycles",
    context: "Reusable pipelines automate checks and cut manual steps",
    href: "/work/agent-skills"
  }
] as const;

export const scope = [
  {
    id: "team",
    value: "8",
    label: "Departments on one data roadmap",
    context: "Business and IT teams set priorities for reporting and AI",
    href: "#experience"
  },
  {
    id: "systems",
    value: "5",
    label: "Types of systems integrated",
    context: "Accounting, ERP, CRM, commerce and payments",
    examples: "Salesforce CRM, Shopify and PayPal",
    href: "/work/integration#business-systems"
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
    headline: "Building a shared data team",
    description: "I bring business and IT leaders together to set data priorities across eight departments. My team builds and validates the reporting and AI tools they use.",
    team: [
      { count: 4, role: "Full-time engineers" },
      { count: 2, role: "Contractors" },
      { count: 2, role: "Dotted-line Power BI developers" },
    ],
    href: "#leadership",
    link: "How I lead"
  },
  {
    label: "Engineering",
    headline: "Connecting systems and making changes safer",
    description: "I connect accounting, ERP and CRM data with sales and payments. I use reusable Azure DevOps pipelines so teams can run the same checks on every release.",
    href: "#ai-engineering",
    link: "How I work with AI"
  },
  {
    label: "Business",
    headline: "From raw data to a decision",
    description: "I automated recurring reports for six product managers. I estimate that the time from raw data to a decision fell by 90%.",
    href: "/work/integration",
    link: "Read the automation case"
  }
];

export const caseStudies = [
  {
    id: "fabric",
    title: "Moving to Microsoft Fabric in stages",
    tag: "Data platforms",
    summary: "I led a phased move to Microsoft Fabric to protect reporting continuity while teams learned the new platform.",
    outcome: "My calculation through 2026 shows average savings of 20–25% across Azure SQL, compute and Microsoft Fabric. We tuned workloads, adjusted cloud capacity and retired legacy software licences.",
    related: "integration",
    stack: [
      "Microsoft Fabric",
      "Azure SQL",
      "Power BI",
      "Lakehouse",
      "Azure DevOps"
    ]
  },
  {
    id: "rag",
    title: "A knowledge assistant for customer service",
    tag: "Applied AI",
    status: "Pilot with human review",
    summary: "I led a pilot that used Azure AI Foundry and Azure AI Search to help service representatives check campaign, product and process information.",
    outcome: "We deployed the assistant as a pilot with human review. Representatives could check the source material behind a suggested answer.",
    related: "agent-skills",
    stack: [
      "Azure AI Foundry",
      "Azure AI Search",
      "Retrieval-augmented generation",
      "AI agents"
    ]
  },
  {
    id: "integration",
    title: "Automating reports for product managers",
    tag: "Data engineering",
    summary: "I automated the reporting workflow for six product managers, from collecting raw data to preparing the analysis they used to make decisions.",
    outcome: "I estimate that the time from raw data to a decision fell by 90%. Gathering the data, preparing the report and acting on the findings took about a tenth of the original time.",
    related: "commerce",
    stack: [
      "SQL Server",
      "SSIS",
      "SSAS",
      "SAP BusinessObjects",
      "Tableau"
    ]
  },
  {
    id: "commerce",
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
    title: "Forecasting demand during supply disruptions",
    tag: "Machine learning",
    summary: "I built and deployed a demand forecasting model to help teams plan inventory and logistics during the COVID-19 pandemic.",
    outcome: "The model had a reported MAPE of 10.8. It helped teams weigh the risks of shortages and excess stock.",
    related: "integration",
    stack: [
      "Demand forecasting",
      "Machine learning",
      "Supply-chain analytics",
      "Business intelligence"
    ]
  },
  {
    id: "agent-skills",
    title: "Release pipelines and reusable agent skills",
    tag: "Engineering delivery",
    summary: "I automated release checks with Azure DevOps and made the pipelines reusable. In a separate effort, I coordinated a team of eight AI agents.",
    outcome: "Reusable Azure DevOps pipelines shortened deployment cycles by 30%. Automating the same checks on each release reduced manual work and made it harder to skip a step.",
    related: "rag",
    stack: [
      "Agent skills",
      "Data catalogs",
      "Relationship mapping",
      "Azure DevOps",
      "Git"
    ]
  }
] as const;

export const experience = [
  {
    id: "enercare",
    years: "2024–Present",
    company: "Enercare",
    role: "Senior Manager, Data Strategy and Analytics",
    detail: "I align business and IT priorities across eight departments. My team is moving reporting workloads to Microsoft Fabric and testing how AI can help service representatives.",
    paragraphs: [
      "We started the Fabric transition with parallel Power BI workspaces, staff training and fallback plans. Orchestration and near-real-time ingestion are still in progress.",
      "I also led a knowledge assistant pilot with human review. Separately, our Azure DevOps pipelines and standard release process shortened deployment cycles by a reported 30%."
    ],
    roles: [],
    recognition: []
  },
  {
    id: "lg",
    years: "2017–2023",
    company: "LG Electronics",
    role: "From Business Intelligence Developer to Senior Manager",
    detail: "I moved from building SQL and reporting systems to leading a team of 7 across analytics, commerce and demand forecasting.",
    roles: [
      {
        years: "2022–2023",
        title: "Senior Manager, Digital Transformation and Data Science",
        summary: "Led forecasting, commerce, marketing, retail-channel, and financial analytics."
      },
      {
        years: "2021–2022",
        title: "Manager, Digital Transformation and Data Science",
        summary: "Led the analytics team and aligned the roadmap with business and IT leaders."
      },
      {
        years: "2018–2021",
        title: "Business Intelligence Architect",
        summary: "Designed data models and integrations. Led BI for the employee and partner store."
      },
      {
        years: "2017–2018",
        title: "Business Intelligence Developer",
        summary: "Built SQL, ETL, and reporting foundations."
      }
    ],
    paragraphs: [
      "Three developers reported directly to me. Four department analysts worked with me through a dotted-line arrangement.",
      "Our workflows processed 100+ files daily and automated recurring reports for product managers."
    ],
    recognition: [
      "LG Excellence Award",
      "LG Ovation Award"
    ],
  }
];

export const leadership = [
  {
    title: "Set priorities with the people using the data",
    body: "I worked with business and IT leaders to decide which analytics problems to solve first. Demand forecasting gave inventory teams a way to weigh shortages against overstock."
  },
  {
    title: "Give the team clear ownership",
    body: "I led the architecture and rollout plan for Microsoft Fabric. Engineers owned implementation and workload validation, while I worked with business teams on adoption."
  },
  {
    title: "Plan for the day after a change",
    body: "For the Fabric transition, we ran workspaces in parallel, trained report users and kept a fallback plan in place. Those steps gave teams time to check their reports before switching."
  }
];

export const skillGroups = [
  {
    title: "Enterprise data platforms",
    items: [
      "Microsoft Fabric",
      "Azure SQL / SQL Server",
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
    title: "Reusable agent skills",
    detail: "I coordinated eight AI agents that delivered over 1,500 pull requests. I give each agent a defined task, the inputs it can use and a way to check its work."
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
  description: "Ci Zhu leads data and AI teams in Greater Toronto. Explore work in data architecture, reporting automation, demand forecasting and AI agents.",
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
