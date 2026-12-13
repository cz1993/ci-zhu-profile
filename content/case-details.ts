type CaseSection = { heading: string; paragraphs: string[] };

export const caseDetails: Record<string, CaseSection[]> = {
  "fabric": [
    {
      "heading": "The challenge",
      "paragraphs": [
        "Modernize the platform while preserving reporting continuity, expanding data access, and controlling cost."
      ]
    },
    {
      "heading": "My role",
      "paragraphs": [
        "Led assessment, architecture, sequencing, and business adoption. The team implemented and validated the workloads."
      ]
    },
    {
      "heading": "The approach",
      "paragraphs": [
        "Started with parallel Power BI workspaces and gradual cutover. Added Azure SQL mirroring and Lakehouse shortcuts, then moved reporting workloads and tuned performance.",
        "Later ingestion and near-real-time work remained a separate phase. Training, communications, and fallback plans supported each transition."
      ]
    },
    {
      "heading": "The result",
      "paragraphs": [
        "Reported 10–15% lower data-platform costs across Azure SQL, compute, and Microsoft Fabric. Approximately 600 legacy Power BI Pro licenses retired."
      ]
    }
  ],
  "commerce": [
    {
      "heading": "The challenge",
      "paragraphs": [
        "Connect orders, payments, customers, and marketing activity to the analytical estate."
      ]
    },
    {
      "heading": "My role",
      "paragraphs": [
        "Led BI for the 2020 Shopify employee and partner store. Worked jointly with Online Business Solutions on the 2022 Magento consumer launch."
      ]
    },
    {
      "heading": "The approach",
      "paragraphs": [
        "Integrated commerce data with SQL Server reporting. Extended the consumer-store foundation through PayPal, Adyen, Affirm, Salesforce Marketing Cloud, and Google Analytics 4."
      ]
    },
    {
      "heading": "The result",
      "paragraphs": [
        "Established connected reporting and customer-analysis foundations across the online-store journey."
      ]
    }
  ],
  "integration": [
    {
      "heading": "The challenge",
      "paragraphs": [
        "Fragmented applications and manual preparation slowed reporting and made consistent answers harder to produce."
      ]
    },
    {
      "heading": "My role",
      "paragraphs": [
        "Designed SQL databases, SSIS workflows, and analytical models across four business units and seven departments at LG."
      ]
    },
    {
      "heading": "The approach",
      "paragraphs": [
        "Built orchestration, monitoring, security rules, and normalized and dimensional models. SAP BusinessObjects exports flowed through SSIS into SQL Server.",
        "Used SSAS models for customer clustering, segmentation, and pricing analysis. Automated recurring product-team reports."
      ]
    },
    {
      "heading": "The result",
      "paragraphs": [
        "At LG: 20+ systems and platforms, 100+ files daily, and approximately 60 hours recovered weekly across six Product Managers. Separate database tuning improved response time by a reported 30%.",
        "Across my career: 25+ systems integrated, including ERP, CRM, payments, databases, APIs, and SFTP across batch and streaming."
      ]
    }
  ],
  "forecast": [
    {
      "heading": "The challenge",
      "paragraphs": [
        "COVID-era volatility made inventory and logistics decisions harder."
      ]
    },
    {
      "heading": "My role",
      "paragraphs": [
        "Built and deployed a demand-forecasting model within LG’s analytics roadmap."
      ]
    },
    {
      "heading": "The result",
      "paragraphs": [
        "Reported MAPE of 10.8. The model supported decisions balancing availability, shortages, and overstock."
      ]
    },
    {
      "heading": "The purpose",
      "paragraphs": [
        "Connect dependable data and machine learning to an operational decision."
      ]
    }
  ],
  "rag": [
    {
      "heading": "The challenge",
      "paragraphs": [
        "Customer-service teams needed relevant campaign, product, and process information during conversations."
      ]
    },
    {
      "heading": "My role",
      "paragraphs": [
        "Led development using Azure AI Foundry and AI Search."
      ]
    },
    {
      "heading": "The approach",
      "paragraphs": [
        "Used retrieval-augmented generation to bring source material into the answer process. Designed around the representative’s workflow."
      ]
    },
    {
      "heading": "The result",
      "paragraphs": [
        "Developed a source-grounded knowledge application for customer-service questions."
      ]
    }
  ],
  "agent-skills": [
    {
      "heading": "The challenge",
      "paragraphs": [
        "Repeated data tasks relied on scattered notes, long prompts, and individual expertise."
      ]
    },
    {
      "heading": "My work",
      "paragraphs": [
        "Built reusable, versioned skills for catalog generation, relationship mapping, and transformation logic."
      ]
    },
    {
      "heading": "Review and delivery",
      "paragraphs": [
        "Implemented AI-driven review to enforce best practices. Established a standard process for requesting, reviewing, and fulfilling deployments.",
        "Separated exploration, implementation, and review. VCRS makes these repository practices available as a public reference toolkit."
      ]
    },
    {
      "heading": "The result",
      "paragraphs": [
        "Azure DevOps pipelines reduced deployment cycles by a reported 30%. AI-driven review and the standard release process strengthened delivery quality; the 30% figure measures cycle time."
      ]
    }
  ]
};
