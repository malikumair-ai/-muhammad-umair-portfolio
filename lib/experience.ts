import { projectLinks } from "@/lib/links";

export type ExperienceItem = {
  period: string;
  role: string;
  organisation: string;
  location: string;
  summary: string;
  points: { text: string; href?: string }[];
};

export const experience: ExperienceItem[] = [
  {
    period: "2026 - Present",
    role: "AI/ML Developer",
    organisation: "Self-employed",
    location: "Lahore, Pakistan",
    summary:
      "Independent work across classical machine learning, generative AI and the services that deliver them.",
    points: [
      {
        text: "Designed and shipped Pulse, a mental-health score and recommendation app with a FastAPI backend on Render.",
        href: projectLinks.pulse.caseStudy,
      },
      {
        text: "Built a LangChain multi-agent research pipeline that searches, reads, writes and critiques its own output.",
        href: projectLinks.multiAgent.caseStudy,
      },
      {
        text: "Built a retrieval-augmented assistant over five books with ChromaDB, MiniLM embeddings and six specialised agents.",
        href: projectLinks.rag.caseStudy,
      },
      {
        text: "Evaluated credit-risk and heart-disease classifiers with cross-validation, hold-out tests, threshold analysis and explainability.",
        href: projectLinks.creditRisk.caseStudy,
      },
    ],
  },
];

export type EducationItem = {
  period: string;
  qualification: string;
  institution: string;
  location: string;
  note?: string;
};

export const education: EducationItem[] = [
  {
    period: "Oct 2023 - Jul 2027 (expected)",
    qualification: "BS Computer Science",
    institution: "University of Management and Technology (UMT)",
    location: "Lahore, Pakistan",
  },
];
