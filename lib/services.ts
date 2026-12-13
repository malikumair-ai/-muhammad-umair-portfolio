import { projectLinks } from "@/lib/links";

export type Service = {
  title: string;
  summary: string;
  scope: string[];
  proof?: { label: string; href: string };
};

export const services: Service[] = [
  {
    title: "Data cleaning and dashboards",
    summary:
      "Turn messy exports into a clean table and a view someone can actually use.",
    scope: [
      "Missing values, duplicates, types and outliers handled explicitly",
      "Exploratory analysis with the questions documented",
      "A dashboard or report built around the decision, not the dataset",
    ],
    proof: { label: "SuperStore cleaning and SQL", href: projectLinks.sql.caseStudy },
  },
  {
    title: "ML models with explanations",
    summary:
      "A model with a baseline, a measured result and a reason behind each prediction.",
    scope: [
      "Problem framing and a baseline before a complex model",
      "Cross-validation, hold-out evaluation and the right metric",
      "SHAP or permutation importance where the decision needs a reason",
      "A typed API that returns the prediction and its inputs",
    ],
    proof: { label: "Credit Risk", href: projectLinks.creditRisk.caseStudy },
  },
  {
    title: "RAG assistants over your documents",
    summary:
      "A grounded assistant that retrieves from your material and shows where an answer came from.",
    scope: [
      "Ingestion, chunking and embedding strategy",
      "Retrieval with page or chapter metadata",
      "Grounded prompts, citations and a refusal path",
      "Evaluation of retrieval quality before adding more features",
    ],
    proof: { label: "Entrepreneurship AI", href: projectLinks.rag.caseStudy },
  },
  {
    title: "FastAPI and PostgreSQL backends",
    summary:
      "A small, documented service around your model or business logic.",
    scope: [
      "Pydantic request and response schemas",
      "SQLAlchemy models, migrations and queries",
      "Validation, error handling and CORS",
      "Tests, local setup and deployment notes",
    ],
    proof: { label: "Pulse API", href: projectLinks.pulse.caseStudy },
  },
  {
    title: "n8n workflows with an LLM",
    summary:
      "Automation that connects a trigger, your data and a model without a fragile pile of scripts.",
    scope: [
      "Trigger and step design",
      "Prompt and structured output handling",
      "Retries, failure paths and a human handover",
      "Runbook and ownership notes",
    ],
  },
];
