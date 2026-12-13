import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ActionLink } from "@/components/action-link";
import { buildMetadata } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Data cleaning, evaluated machine-learning models, RAG assistants, FastAPI backends and n8n workflows with an LLM.",
  path: "/services",
  image: "/og/services.png",
});

export default function ServicesPage() {
  return (
    <div className="container-page">
      <PageHeader
        kicker="Services"
        title="A working system, not a model in a folder."
        lede="I take on small, well-scoped projects where the output needs to be usable and the result needs to be explainable. Each service ends with a documented limit."
      >
        <ActionLink href="/contact" variant="secondary">
          Discuss a project
        </ActionLink>
      </PageHeader>

      <div className="service-list">
        {services.map((service) => (
          <details className="service-item" key={service.title}>
            <summary>
              <div className="service-summary-copy">
                <h2>{service.title}</h2>
                <p>{service.summary}</p>
              </div>
            </summary>
            <div className="service-body">
              <p>Typical scope:</p>
              <ul className="service-deliverables">
                {service.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {service.proof ? (
                <ActionLink href={service.proof.href} variant="text" className="mt-4">
                  See {service.proof.label}
                </ActionLink>
              ) : null}
            </div>
          </details>
        ))}
      </div>

      <section className="evidence-list" aria-label="How to start">
        <ActionLink href="/contact" variant="text">
          Tell me about the problem
        </ActionLink>
        <ActionLink href="/projects" variant="text">
          Check the case studies first
        </ActionLink>
      </section>
    </div>
  );
}
