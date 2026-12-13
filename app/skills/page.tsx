import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { TechTags } from "@/components/tech-tags";
import { buildMetadata } from "@/lib/seo";
import { skillGroups } from "@/lib/skills";
import { projectLinks } from "@/lib/links";

export const metadata: Metadata = buildMetadata({
  title: "Skills",
  description:
    "Python, SQL, scikit-learn, XGBoost, SHAP, FastAPI, LangChain, RAG and the tools used to ship evaluated machine-learning systems.",
  path: "/skills",
  image: "/og/skills.png",
});

const evidence = [
  { label: "Pulse", href: projectLinks.pulse.caseStudy, note: "Regression service" },
  { label: "Credit Risk", href: projectLinks.creditRisk.caseStudy, note: "XGBoost and SHAP" },
  { label: "Heart Disease", href: projectLinks.heartDisease.caseStudy, note: "Model comparison" },
  { label: "Multi-Agent", href: projectLinks.multiAgent.caseStudy, note: "LangChain pipeline" },
  { label: "Entrepreneurship AI", href: projectLinks.rag.caseStudy, note: "RAG and ChromaDB" },
  { label: "SQL Analysis", href: projectLinks.sql.caseStudy, note: "PostgreSQL" },
];

const toolkit = Array.from(new Set(skillGroups.flatMap((group) => group.skills.map((skill) => skill.name))));

export default function SkillsPage() {
  return (
    <div className="container-page">
      <PageHeader
        kicker="Skills"
        title="Tools I have used to finish the work."
        lede="No percentage bars. Each skill is linked to a project where it was used, and the limits of that project are documented on its page."
      />

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <section className="skill-group" key={group.title}>
            <h2>{group.title}</h2>
            <p className="section-description">{group.summary}</p>
            <div className="skill-list">
              {group.skills.map((skill) => (
                <div className="skill-item" key={skill.name}>
                  <span>{skill.name}</span>
                  <span className="skill-level">
                    {skill.proof
                      ? skill.proof.map((proof, index) => (
                          <span key={proof.href}>
                            {index > 0 ? ", " : ""}
                            {proof.href.startsWith("http") ? (
                              <a href={proof.href} target="_blank" rel="noopener noreferrer">
                                {proof.label}
                              </a>
                            ) : (
                              <Link href={proof.href}>{proof.label}</Link>
                            )}
                          </span>
                        ))
                      : skill.note}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="toolkit" aria-labelledby="toolkit-title">
        <h2 id="toolkit-title">Toolkit</h2>
        <p className="section-description">
          The full list, including tools used at a working level rather than as a
          primary claim.
        </p>
        <TechTags items={toolkit} />
      </section>

      <section className="evidence-list" aria-label="Project evidence">
        {evidence.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label}
            <span>{item.note}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
