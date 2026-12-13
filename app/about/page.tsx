import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ActionLink } from "@/components/action-link";
import { buildMetadata } from "@/lib/seo";
import { education } from "@/lib/experience";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Muhammad Umair is an AI/ML developer in Lahore building evaluated machine-learning and generative-AI systems with clear limits.",
  path: "/about",
  image: "/og/about.png",
});

export default function AboutPage() {
  return (
    <div className="container-page">
      <PageHeader
        kicker="About"
        title="I build the system around the model."
        lede="The model is one part of the work. The rest is the data audit, the evaluation, the API and the honesty about what the result can support."
      />

      <div className="about-grid">
        <aside className="about-side">
          <h2>At a glance</h2>
          <p>
            AI/ML developer in Lahore, working across classical machine learning,
            retrieval-augmented generation and the services that deliver them.
          </p>
          <dl className="about-facts">
            <div>
              <dt>Based in</dt>
              <dd>Lahore, Pakistan</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>ML, RAG, FastAPI</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>BS Computer Science, UMT</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>Roles and freelance work</dd>
            </div>
          </dl>
          <div className="links-row" style={{ marginTop: "1.5rem" }}>
            <ActionLink href="/projects" variant="text">
              See the work
            </ActionLink>
            <ActionLink href="/contact" variant="text">
              Get in touch
            </ActionLink>
          </div>
        </aside>

        <div className="about-main">
          <h2>Evidence first, not demo first.</h2>
          <p>
            I started building projects the usual way: a notebook, a model and a
            score. The more I did it, the more the gaps mattered. A score without a
            baseline is hard to read. A threshold chosen on the test set is not
            honest. A model with no service around it is hard for anyone else to use.
          </p>
          <p>
            So I now build the full path. <strong>Pulse</strong> turns a regression
            model into a form and a FastAPI endpoint. <strong>Credit Risk</strong>{" "}
            compares a baseline with XGBoost, uses SHAP and reports a corrected
            evaluation after finding a real bug. <strong>Heart Disease</strong>{" "}
            compares seven models, validates a risk engine and states that the
            dataset is small and clean.
          </p>
          <p>
            I am interested in the point where a model stops being a notebook and
            becomes a decision someone can inspect. That usually means thinking about
            the metric, the threshold, the explanation and the failure path at the
            same time.
          </p>

          <h2>What I am looking for</h2>
          <p>
            I’m open to AI/ML roles, AI training and evaluation work, and freelance
            projects. The best fit is a team that cares about evaluation and wants
            someone who can move between data, modeling and the backend.
          </p>

          <h2>Education</h2>
          <div className="timeline">
            {education.map((item) => (
              <div className="timeline-item" key={item.qualification}>
                <p className="timeline-date">{item.period}</p>
                <h3>{item.qualification}</h3>
                <p>
                  {item.institution}, {item.location}
                </p>
              </div>
            ))}
          </div>

          <h2>Contact</h2>
          <p>
            Email is the best way to reach me:{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. You can also find the
            code on <a href={site.github}>GitHub</a> and the professional profile on{" "}
            <a href={site.linkedin}>LinkedIn</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
