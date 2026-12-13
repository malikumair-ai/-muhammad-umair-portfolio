import { projectLinks } from "@/lib/links";

export type SkillProof = {
  label: string;
  href: string;
};

export type Skill = {
  name: string;
  proof?: SkillProof[];
  note?: string;
};

export type SkillGroup = {
  title: string;
  summary: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages and data",
    summary: "The working base: Python, SQL and the data tools around them.",
    skills: [
      {
        name: "Python",
        proof: [
          { label: "Pulse", href: projectLinks.pulse.caseStudy },
          { label: "Credit Risk", href: projectLinks.creditRisk.caseStudy },
        ],
      },
      {
        name: "SQL",
        proof: [{ label: "SQL analysis", href: projectLinks.sql.caseStudy }],
      },
      {
        name: "PostgreSQL",
        proof: [{ label: "SQL analysis", href: projectLinks.sql.caseStudy }],
      },
      {
        name: "pandas",
        proof: [{ label: "Pulse", href: projectLinks.pulse.caseStudy }],
      },
      {
        name: "NumPy",
        proof: [{ label: "Heart Disease", href: projectLinks.heartDisease.caseStudy }],
      },
    ],
  },
  {
    title: "Classical machine learning",
    summary: "Models, evaluation and the reasons behind a prediction.",
    skills: [
      {
        name: "scikit-learn",
        proof: [
          { label: "Pulse", href: projectLinks.pulse.caseStudy },
          { label: "Heart Disease", href: projectLinks.heartDisease.caseStudy },
        ],
      },
      {
        name: "XGBoost",
        proof: [{ label: "Credit Risk", href: projectLinks.creditRisk.caseStudy }],
      },
      {
        name: "Regression",
        proof: [{ label: "Pulse", href: projectLinks.pulse.caseStudy }],
      },
      {
        name: "Classification",
        proof: [{ label: "Heart Disease", href: projectLinks.heartDisease.caseStudy }],
      },
      {
        name: "Cross-validation",
        proof: [{ label: "Credit Risk", href: projectLinks.creditRisk.caseStudy }],
      },
      {
        name: "Feature engineering",
        proof: [{ label: "Heart Disease", href: projectLinks.heartDisease.caseStudy }],
      },
      {
        name: "SHAP",
        proof: [{ label: "Credit Risk", href: projectLinks.creditRisk.caseStudy }],
      },
      {
        name: "Permutation importance",
        proof: [{ label: "Heart Disease", href: projectLinks.heartDisease.caseStudy }],
      },
    ],
  },
  {
    title: "Generative AI and RAG",
    summary: "Retrieval, agents and grounded answers over real documents.",
    skills: [
      {
        name: "LangChain",
        proof: [{ label: "Multi-Agent", href: projectLinks.multiAgent.caseStudy }],
      },
      {
        name: "RAG",
        proof: [{ label: "Entrepreneurship AI", href: projectLinks.rag.caseStudy }],
      },
      {
        name: "ChromaDB",
        proof: [{ label: "Entrepreneurship AI", href: projectLinks.rag.caseStudy }],
      },
      {
        name: "HuggingFace embeddings",
        proof: [{ label: "Entrepreneurship AI", href: projectLinks.rag.caseStudy }],
      },
      {
        name: "Groq",
        proof: [{ label: "Entrepreneurship AI", href: projectLinks.rag.caseStudy }],
      },
      {
        name: "OpenAI API",
        proof: [{ label: "Multi-Agent", href: projectLinks.multiAgent.caseStudy }],
      },
      {
        name: "Prompt engineering",
        proof: [{ label: "Multi-Agent", href: projectLinks.multiAgent.caseStudy }],
      },
      {
        name: "Multi-agent systems",
        proof: [{ label: "Multi-Agent", href: projectLinks.multiAgent.caseStudy }],
      },
    ],
  },
  {
    title: "Backend",
    summary: "Typed services around models, not notebooks left on a shelf.",
    skills: [
      {
        name: "FastAPI",
        proof: [
          { label: "Pulse", href: projectLinks.pulse.caseStudy },
          { label: "Credit Risk", href: projectLinks.creditRisk.caseStudy },
        ],
      },
      {
        name: "Pydantic",
        proof: [{ label: "Pulse", href: projectLinks.pulse.caseStudy }],
      },
      {
        name: "SQLAlchemy",
        proof: [
          {
            label: "Repository",
            href: "https://github.com/malikumair-ai/Python-FastAPI-SQLAlchemy-Projects",
          },
        ],
      },
      {
        name: "REST APIs",
        proof: [{ label: "Pulse", href: projectLinks.pulse.caseStudy }],
      },
      {
        name: "Joblib",
        proof: [{ label: "Pulse", href: projectLinks.pulse.caseStudy }],
      },
    ],
  },
  {
    title: "Automation and delivery",
    summary: "Tools I use to move a project from notebook to something runnable.",
    skills: [
      {
        name: "n8n",
        note: "Working knowledge",
      },
      {
        name: "Docker",
        note: "Working knowledge",
      },
      {
        name: "Git",
        proof: [{ label: "GitHub", href: "https://github.com/malikumair-ai" }],
      },
      {
        name: "GitHub Actions",
        note: "Working knowledge",
      },
      {
        name: "Streamlit",
        proof: [{ label: "Multi-Agent", href: projectLinks.multiAgent.caseStudy }],
      },
      {
        name: "Render",
        proof: [{ label: "Pulse", href: projectLinks.pulse.caseStudy }],
      },
      {
        name: "Vercel",
        note: "This site",
      },
    ],
  },
  {
    title: "Visualisation",
    summary: "Charts and dashboards that make a result readable.",
    skills: [
      {
        name: "Matplotlib",
        proof: [{ label: "Heart Disease", href: projectLinks.heartDisease.caseStudy }],
      },
      {
        name: "Seaborn",
        proof: [{ label: "Credit Risk", href: projectLinks.creditRisk.caseStudy }],
      },
      {
        name: "Plotly",
        note: "Working knowledge",
      },
      {
        name: "Power BI",
        note: "Working knowledge",
      },
      {
        name: "Tableau",
        note: "Working knowledge",
      },
      {
        name: "Excel",
        note: "Working knowledge",
      },
      {
        name: "Streamlit dashboards",
        proof: [{ label: "Multi-Agent", href: projectLinks.multiAgent.caseStudy }],
      },
    ],
  },
];
