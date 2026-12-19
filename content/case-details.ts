// Each section explains the work behind a result in caseStudies.
import type { caseStudies } from "./site";

type Section = { id?: string; heading: string; paragraphs: string[] };

export const caseDetails: Record<typeof caseStudies[number]["id"], Section[]> = {
  fabric: [
    {
      heading: "Moving reports without losing access",
      paragraphs: [
        "Several departments depended on Power BI reports during the move to Microsoft Fabric. I led the assessment, architecture, rollout sequence and business adoption. The engineering team implemented and validated the workloads.",
        "We started with parallel Power BI workspaces. Teams could check their access and reports before switching. Training, communications and a fallback plan supported each transition.",
      ],
    },
    {
      heading: "What moved first",
      paragraphs: [
        "We added Azure SQL mirroring and Lakehouse shortcuts, moved reporting workloads and tuned performance. We looked at Azure SQL, compute and Fabric together when assessing platform costs.",
        "The move to near-real-time ingestion is still in progress.",
      ],
    },
    {
      heading: "Where the savings came from",
      paragraphs: [
        "We changed how pipelines scheduled and coordinated work, then tuned database objects and SQL queries to use less compute. We also matched cloud resources to actual demand and adjusted reservation plans for workloads with predictable usage.",
        "We retired legacy software licences as teams moved over. I calculated the average savings across the platform through 2026, including both the workload changes and the cost of provisioned resources.",
      ],
    },
  ],
  commerce: [
    {
      heading: "Two stores, two roles",
      paragraphs: [
        "In 2020, I led business intelligence for a Shopify store for employees and partners. I connected commerce data to SQL Server reporting so the business could analyse orders and payments.",
        "In 2022, I worked with the commerce team on the Magento consumer launch. My work focused on the data behind the store.",
      ],
    },
    {
      heading: "From marketing to payment",
      paragraphs: [
        "The consumer store added more ways to pay and more customer activity to understand. The integration work spanned PayPal, Adyen and Affirm for payments, plus Salesforce Marketing Cloud and Google Analytics 4 for marketing and customer analysis.",
        "The useful part of connecting these sources was the ability to follow a purchase across systems. Each system captured a different part of the customer journey.",
      ],
    },
  ],
  integration: [
    {
      heading: "Replacing recurring manual work",
      paragraphs: [
        "Product managers spent time collecting and preparing data from separate applications. I designed SQL databases, integration workflows and analytical models across four business units and seven departments.",
        "SAP BusinessObjects exports flowed through SQL Server Integration Services (SSIS) into SQL Server. I built orchestration, monitoring and access rules around the file processing, then automated recurring reports for the product teams.",
      ],
    },
    {
      heading: "From databases to decisions",
      paragraphs: [
        "I built normalized and dimensional models and used SQL Server Analysis Services for customer clustering, segmentation and pricing analysis. Separate database tuning improved response time by a reported 30%.",
      ],
    },
    {
      id: "business-systems",
      heading: "Five types of business systems",
      paragraphs: [
        "Across my projects, I’ve integrated accounting and enterprise resource planning (ERP) systems, customer relationship management (CRM) tools, commerce platforms and payment services.",
        "Examples include Salesforce CRM for customer records, Shopify and Magento for orders, and PayPal, Adyen and Affirm for payments.",
      ],
    },
  ],
  forecast: [
    {
      heading: "The inventory decision",
      paragraphs: [
        "During the pandemic, supply and demand changed sharply. Inventory and logistics teams had to decide where to send limited stock. Too little stock left customers waiting. Too much stock tied up inventory in the wrong products.",
        "I built and deployed the demand forecasting model as part of our analytics roadmap. The forecasting work gave the team an estimate of demand to consider alongside the supply constraints it faced.",
      ],
    },
    {
      heading: "What the error measure tells you",
      paragraphs: [
        "Mean absolute percentage error compares the size of forecast errors with actual demand. It treats an overestimate and an underestimate of the same size equally.",
        "Those two errors have different consequences for inventory. When reviewing a forecast, I also want to know which way the estimate missed and what that means for availability.",
      ],
    },
  ],
  rag: [
    {
      heading: "Finding the right information during a call",
      paragraphs: [
        "A customer-service representative may need product details, the terms of a campaign or the steps in a process while a conversation is still underway. The representative needs a way to check that the information applies to the customer.",
        "I led development of a knowledge assistant using Azure AI Foundry and Azure AI Search. We used retrieval-augmented generation (RAG), which retrieves relevant source material and supplies it to the model as context for an answer.",
      ],
    },
    {
      heading: "Where human judgment came in",
      paragraphs: [
        "We designed the pilot around the representative’s workflow. A person reviewed the suggested answer against the available information before using it. That kept the decision about what to tell the customer with the representative.",
        "The pilot tested this workflow. It did not establish a measured improvement in service time or answer quality at enterprise scale.",
      ],
    },
  ],
  "agent-skills": [
    {
      heading: "Automating release checks",
      paragraphs: [
        "I standardized how teams requested, reviewed and deployed changes. We put recurring steps and checks into versioned Azure DevOps pipelines so engineers could reuse them across releases.",
        "The team could update a shared pipeline once and carry the change into future releases. Deployment cycles took 30% less time. We measured that change before introducing AI agents.",
      ],
    },
    {
      id: "agent-delivery",
      heading: "Coordinating eight AI agents",
      paragraphs: [
        "I coordinated a team of eight AI agents that delivered over 1,500 pull requests. I separated research, implementation and independent review so each change could be checked against the original task and its tests.",
        "For recurring tasks such as building data catalogues and documenting transformations, I turned scattered instructions into reusable, versioned skills. The Vibe Coding Repository Standard shares my approach to review publicly.",
      ],
    },
  ],
};
