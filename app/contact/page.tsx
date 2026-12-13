import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Muhammad Umair about AI/ML roles, AI training and evaluation work, or freelance machine-learning projects.",
  path: "/contact",
  image: "/og/contact.png",
});

export default function ContactPage() {
  return (
    <div className="container-page">
      <PageHeader
        kicker="Contact"
        title="Tell me what you are trying to make or measure."
        lede="A role, a dataset, a model that needs a service around it, or an evaluation you do not trust. A short note is enough to start."
      />

      <div className="contact-grid">
        <div className="contact-main">
          <h2>A short brief</h2>
          <p className="section-description" style={{ marginTop: "0.5rem" }}>
            Include the problem, the data or system involved, and what a useful
            result would look like. I will reply by email.
          </p>
          <ContactForm />
        </div>

        <aside className="contact-side">
          <div className="availability">
            <strong>Available for</strong>
            <p>{site.availability}</p>
          </div>

          <div className="contact-details">
            <div className="contact-detail">
              <span>Email</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className="contact-detail">
              <span>GitHub</span>
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                github.com/malikumair-ai
              </a>
            </div>
            <div className="contact-detail">
              <span>LinkedIn</span>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/muhammad-umair-90621b329
              </a>
            </div>
            <div className="contact-detail">
              <span>Location</span>
              <strong>{site.location}</strong>
            </div>
          </div>

          <p className="contact-aside-note">
            The form uses Formspree when an endpoint is configured. Otherwise it opens
            your email app with the message already filled in.
          </p>
        </aside>
      </div>
    </div>
  );
}
