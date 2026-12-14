// Each section explains the work behind a result in caseStudies.
import type { caseStudies } from "./site";

type Section = { heading: string; paragraphs: string[] };

export const caseDetails: Record<typeof caseStudies[number]["id"], Section[]> = {
  fabric: [
    {
      heading: "Moving reports without losing access",
      paragraphs: [
        "Enercare needed to move reporting to Microsoft Fabric while departments continued to rely on Power BI. I led the assessment, architecture, rollout sequence and business adoption. The engineering team implemented and validated the workloads.",
        "We started with parallel Power BI workspaces. Teams could check their access and reports before switching. Training, communications and a fallback plan supported each transition.",
      ],
    },
    {
      heading: "What moved first",
      paragraphs: [
        "We added Azure SQL mirroring and Lakehouse shortcuts, moved reporting workloads and tuned performance. We looked at Azure SQL, compute and Fabric together when assessing platform costs.",
        "Moving reports and replacing the underlying ingestion process are different jobs. Orchestration and near-real-time ingestion remain a later phase of the transition and are still in progress.",
      ],
    },
  ],
  commerce: [
    {
      heading: "Two stores, two roles",
      paragraphs: [
        "In 2020, I led business intelligence for LG Electronics’ Shopify store for employees and partners. I connected commerce data to SQL Server reporting so the business could analyse orders and payments.",
        "In 2022, I worked jointly with Online Business Solutions on the Magento consumer launch. My work focused on the data behind the store.",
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
        "At LG Electronics, product managers spent time collecting and preparing data from separate applications. I designed SQL databases, integration workflows and analytical models across four business units and seven departments.",
        "SAP BusinessObjects exports flowed through SQL Server Integration Services (SSIS) into SQL Server. I built orchestration, monitoring and access rules around the file processing, then automated recurring reports for the product teams.",
      ],
    },
    {
      heading: "From databases to decisions",
      paragraphs: [
        "I built normalized and dimensional models and used SQL Server Analysis Services for customer clustering, segmentation and pricing analysis. Separate database tuning improved response time by a reported 30%.",
        "The 20+ systems figure covers LG Electronics. Across my career, I’ve integrated 25+ systems and external platforms, including ERP, CRM, payments, databases, APIs and SFTP feeds.",
      ],
    },
  ],
  forecast: [
    {
      heading: "The inventory decision",
      paragraphs: [
        "During the pandemic, LG Electronics had to plan inventory and logistics through sharp changes in supply and demand. Too little stock left customers waiting. Too much stock tied up inventory in the wrong products.",
        "I built and deployed the demand forecasting model as part of LG’s analytics roadmap. The forecasting work gave the team an estimate of demand to consider alongside the supply constraints it faced.",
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
      heading: "Standardizing deployment",
      paragraphs: [
        "At Enercare, I introduced a shared process for requesting, reviewing and fulfilling deployments. Azure DevOps pipelines gave the team a repeatable way to move changes through that process.",
        "The reported reduction measures the length of a deployment cycle. It belongs to the pipeline and release work, which came before the multi-agent workflow.",
      ],
    },
    {
      heading: "Making engineering knowledge reusable",
      paragraphs: [
        "A separate challenge was keeping data engineering practices consistent. Instructions for building catalogues, mapping relationships and documenting transformations were spread across notes and long prompts.",
        "I turned those instructions into versioned agent skills and added AI-assisted review. I separate exploration, implementation and independent review so a reviewer can check a change against the original task. The Vibe Coding Repository Standard shares that approach publicly.",
      ],
    },
  ],
};
