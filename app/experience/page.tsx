import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ActionLink } from "@/components/action-link";
import { buildMetadata } from "@/lib/seo";
import { certifications } from "@/lib/certifications";
import { education, experience } from "@/lib/experience";

export const metadata: Metadata = buildMetadata({
  title: "Experience",
  description:
    "Independent AI/ML development, selected projects, education and Cisco Networking Academy certifications.",
  path: "/experience",
  image: "/og/experience.png",
});

export default function ExperiencePage() {
  return (
    <div className="container-page">
      <PageHeader
        kicker="Experience"
        title="Independent work, documented like a lab notebook."
        lede="I build and evaluate the projects myself, then write down the result and the limitation. The work sits across ML, generative AI and the services around them."
      >
        <ActionLink href="/resume" variant="secondary">
          View resume
        </ActionLink>
      </PageHeader>

      <section className="experience-list" aria-label="Work experience">
        {experience.map((item) => (
          <article className="experience-item" key={`${item.role}-${item.organisation}`}>
            <div>
              <p className="section-kicker">{item.period}</p>
              <h2 className="experience-role">{item.role}</h2>
              <p className="experience-meta">
                {item.organisation} · {item.location}
              </p>
            </div>
            <div className="experience-body">
              <p>{item.summary}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point.text}>
                    {point.href ? (
                      <Link href={point.href}>{point.text}</Link>
                    ) : (
                      point.text
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="education-block" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        {education.map((item) => (
          <div className="education-item" key={item.qualification}>
            <div>
              <h3>{item.qualification}</h3>
              <p>
                {item.institution}, {item.location}
              </p>
            </div>
            <span>{item.period}</span>
          </div>
        ))}
      </section>

      <section className="cert-block" aria-labelledby="certifications-title">
        <h2 id="certifications-title">Certifications</h2>
        <div className="cert-list">
          {certifications.map((cert) => (
            <a
              className="cert-item"
              key={cert.name}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <h3>{cert.name}</h3>
                <p>{cert.issuer}</p>
              </div>
              <span className="cert-date">{cert.date}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
