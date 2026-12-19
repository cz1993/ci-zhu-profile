// Each section explains the work behind a result in caseStudies.
import type { caseStudies } from "./site";

type Section = { id?: string; heading: string; paragraphs: string[] };

export const caseDetails: Record<typeof caseStudies[number]["id"], Section[]> = {
  fabric: [
    {
      id: "self-service",
      heading: "Opening reporting to business teams",
      paragraphs: [
        "Reporting used to depend on a small group of data specialists. I led my engineering team through the design, implementation, validation and rollout of Microsoft Fabric. We used Azure SQL mirroring and lakehouse shortcuts to make the data available to report authors.",
        "We ran Power BI workspaces in parallel so people could compare totals and check access before switching. We trained teams to build their own reports and kept a fallback plan for each move. The platform reached at least 8× its original user base.",
        "Work on orchestration and near-real-time ingestion continues.",
      ],
    },
    {
      id: "capacity",
      heading: "Tracing a capacity spike to a job",
      paragraphs: [
        "A spike in capacity use could mean one expensive job or several refreshes running at once. We built a layer over Fabric capacity metrics that broke usage down by item, operation and time window. We separated billable from nonbillable compute and checked for overlapping runs.",
        "That distinction changed what we did next. For overlapping loads, we could stagger pipeline schedules. For a costly job, we could adjust the Spark pool, select a different Fabric artifact or change how we organized Parquet files in the lakehouse.",
      ],
    },
    {
      heading: "Where the savings came from",
      paragraphs: [
        "We tuned orchestration, database objects and SQL queries, sized cloud resources to match demand and adjusted reservation plans for predictable workloads. We also retired legacy software licences.",
        "I calculated savings across Azure SQL, compute and Fabric together so a lower bill for one service would not hide a higher bill elsewhere.",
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
      id: "business-systems",
      heading: "Adding a source without copying a pipeline",
      paragraphs: [
        "I defined the source, destination and load rules for each feed in metadata. Azure Data Factory and Fabric pipelines read those definitions to run the same steps for many feeds. We could monitor individual loads and change a shared rule in one place.",
        "Across my work, I’ve connected accounting and enterprise resource planning (ERP) systems, Salesforce CRM, commerce platforms such as Shopify and Magento, and payment services such as PayPal.",
      ],
    },
    {
      id: "shared-measures",
      heading: "How we cut conflicting and duplicate measures by 70%",
      paragraphs: [
        "Two teams could start with the same data and still report different totals. We used a medallion architecture to keep the original records in bronze, standardize and validate them in silver, and publish reporting tables in gold.",
        "A conformed master model gave those tables common business definitions. We brought equivalent calculations together and resolved competing definitions so dashboard authors could reuse a measure. That reduced conflicting and redundant dashboard measures and KPIs by 70%.",
      ],
    },
    {
      id: "reporting",
      heading: "An earlier reporting workflow for six product managers",
      paragraphs: [
        "In an earlier SQL Server project, I used SQL Server Integration Services (SSIS) to process SAP BusinessObjects exports. Our workflows handled 100+ files daily. I automated recurring reports so product managers could start with the analysis instead of gathering the files.",
        "I estimate that the time from raw data to a decision fell by 90%. That estimate covers elapsed time from collection through reporting to the decision in this earlier workflow.",
      ],
    },
  ],
  forecast: [
    {
      heading: "When demand shifts differently by retailer",
      paragraphs: [
        "During supply disruptions, planners had to decide where limited stock would do the most good. A model that tracked one retailer well could miss a change in another channel or product category.",
        "I built a system that evaluates XGBoost, random forest and long short-term memory (LSTM) models. For each retailer and category, the system selects the model with the best measured performance. The choice can change as new results come in.",
      ],
    },
    {
      heading: "Keeping forecasts useful as demand changes",
      paragraphs: [
        "I built an MLOps workflow for feature engineering, hyperparameter tuning and model evaluation. A shared feature store kept input definitions consistent across models. I monitored changes in the inputs and in forecast errors to detect data and model drift and retrain when needed.",
        "Mean absolute percentage error (MAPE) measures the size of the misses. I also checked the direction. Underestimating demand can leave a shelf empty, while overestimating can tie up stock that another retailer needs.",
      ],
    },
  ],
  "map-intelligence": [
    {
      heading: "Distinguishing a new exception from a repeat",
      paragraphs: [
        "An advertised price can stay out of line with policy for several days. Counting every observation as a new exception would give a persistent issue more weight simply because it lasted longer.",
        "I matched each observation to the policy in force that day and grouped consecutive exceptions into episodes. I compared activity before, during and after promotions and reconciled the results with daily source totals.",
      ],
    },
    {
      heading: "Choosing what to review first",
      paragraphs: [
        "I ranked retailer–product pairs each week using signals such as the number of prior weeks with a new exception and whether a promotion was active. Each ranking used only information available at the start of that week.",
        "I held out four weeks to test the rankings against what happened next. Random selection would be expected to find 10% of new exceptions with a 10% review budget. The ranked list would have found 35%.",
      ],
    },
    {
      heading: "Where the ranking could miss",
      paragraphs: [
        "Some pairs lacked a recent observation or an applicable policy. They accounted for 2% of new exceptions and could not receive a score. I kept that gap visible when assessing coverage.",
        "The backtest estimates how many new exceptions a reviewer could find with a fixed workload. It did not measure a change in compliance after review.",
      ],
    },
  ],
  rag: [
    {
      heading: "What can a representative verify during a call?",
      paragraphs: [
        "I led a knowledge assistant pilot using Azure AI Foundry and Azure AI Search. Retrieval-augmented generation (RAG) brought the relevant product information, campaign terms and process documents into the answer.",
        "The representative could compare the suggestion with those sources and decide what applied to the customer. We tested the review workflow in a pilot. We did not measure a change in service time or answer quality at enterprise scale.",
      ],
    },
    {
      id: "release-controls",
      heading: "Which release checks can run automatically?",
      paragraphs: [
        "For engineering changes, I standardized release requests, reviews and deployment. I moved recurring steps into versioned Azure DevOps pipelines so engineers could update a check once and reuse it across releases.",
        "Automated checks reduced manual work and made it harder to miss a step. Deployment cycles took 30% less time. We measured that improvement in the release process before introducing AI agents.",
      ],
    },
    {
      heading: "Making checks reusable",
      paragraphs: [
        "I took the same approach to recurring agent tasks such as documenting data transformations. I turned the instructions into versioned skills that specify the source material, the expected output and what a reviewer needs to check.",
      ],
    },
  ],
  "agent-skills": [
    {
      heading: "One owner for each change",
      paragraphs: [
        "I split planning, implementation and review across roles. Each task starts with the intended result, the files and tools the agent can use, the checks it must pass and the conditions that require it to stop.",
        "I give independent tasks separate workspaces and limit how many can run at once. When one task depends on another, the next agent waits for the input it needs.",
      ],
    },
    {
      heading: "What the reviewer receives",
      paragraphs: [
        "Each handoff identifies the exact code revision, the tests that ran and any remaining uncertainty. A reviewer who did not write the change reads the original request, examines the code and checks the evidence. The author cannot approve its own work.",
        "For example, an agent updating a data catalogue can describe a transformation. The reviewer can then compare that description with the source code and flag any unsupported claim.",
      ],
    },
    {
      heading: "What carries into the next task",
      paragraphs: [
        "I keep project context separate. When a lesson applies elsewhere, I strip out private details and have the reusable instructions reviewed before other agents use them.",
        "The pull request count describes the volume of work submitted for review. It does not measure merges, releases or defect rates.",
      ],
    },
  ],
};
