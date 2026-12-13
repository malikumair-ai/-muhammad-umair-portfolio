import { ActionLink } from "@/components/action-link";
import { HeroPreview } from "@/components/hero-preview";
import { ProjectRow } from "@/components/project-row";
import { Section, SectionHead } from "@/components/section";
import { getFeaturedProjects } from "@/lib/projects";

const capabilities = [
  {
    title: "Start with a baseline",
    body: "A linear model or a simple query comes first, so the complex version has something to beat.",
  },
  {
    title: "Measure the decision",
    body: "Precision and recall at a chosen threshold, not accuracy on an imbalanced set.",
  },
  {
    title: "Ship the path",
    body: "A typed API, a usable form and a deployment note, not a notebook left on a shelf.",
  },
  {
    title: "State the limit",
    body: "Every case study names what is missing: external validation, a benchmark or production monitoring.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <section className="hero">
        <div className="container-page">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="section-kicker">AI/ML developer, Lahore</p>
              <h1 className="hero-title">
                Machine learning systems that hold up outside the notebook.
              </h1>
              <p className="hero-lede">
                I’m Muhammad Umair. I build end-to-end machine learning and generative
                AI systems, from data and evaluation to an API someone can use. Each
                case study shows the method, the result and the limit.
              </p>
              <div className="hero-actions">
                <ActionLink href="/projects">View case studies</ActionLink>
                <ActionLink href="/contact" variant="secondary">
                  Start a conversation
                </ActionLink>
              </div>
              <div className="hero-facts">
                <div>
                  <strong>06</strong>
                  <span>Case studies</span>
                </div>
                <div>
                  <strong>01</strong>
                  <span>Live deployment</span>
                </div>
                <div>
                  <strong>03</strong>
                  <span>Disciplines</span>
                </div>
                <div>
                  <strong>Open</strong>
                  <span>Roles and freelance</span>
                </div>
              </div>
            </div>

            <HeroPreview />
          </div>
        </div>
      </section>

      <Section>
        <SectionHead
          kicker="Selected work"
          title="Three projects, three different kinds of proof."
          description="A deployed regression service, a corrected risk evaluation and a multi-agent research pipeline. The rest of the work is in the project index."
          action={
            <ActionLink href="/projects" variant="text">
              All case studies
            </ActionLink>
          }
        />
        <div className="work-list">
          {featured.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          kicker="How I work"
          title="The result is only useful if you can check it."
          description="I care about the path from a question to a result: the baseline, the metric, the deployment and the honest limit."
        />
        <div className="split-section">
          <div>
            <p>
              A good notebook is not the same as a usable system. I try to make the
              evaluation reproducible, the service typed and the result readable by
              someone who did not write the code.
            </p>
            <p style={{ marginTop: "1rem" }}>
              That also means saying what did not work. Pulse’s tuned model did not
              beat the first forest on the held-out split. The credit-risk notebook
              had an evaluation bug, so I corrected it before publishing the numbers.
            </p>
            <ActionLink href="/about" variant="text" className="mt-6">
              More about how I work
            </ActionLink>
          </div>

          <div className="capability-grid">
            {capabilities.map((item) => (
              <div className="capability" key={item.title}>
                <span className="capability-mark" aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div className="container-page">
        <div className="contact-band">
          <div>
            <h2>Have a model, a dataset or a role in mind?</h2>
            <p>
              I’m open to AI/ML roles, AI training and evaluation work, and freelance
              projects. Tell me what you are trying to make or measure.
            </p>
          </div>
          <div className="links-row">
            <ActionLink href="/contact">Start a conversation</ActionLink>
            <ActionLink href="/resume" variant="secondary">
              View resume
            </ActionLink>
          </div>
        </div>
      </div>
    </>
  );
}
