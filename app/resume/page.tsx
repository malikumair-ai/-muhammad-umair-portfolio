import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ActionLink } from "@/components/action-link";
import { ResumeViewer } from "@/components/resume-viewer";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Resume",
  description:
    "Muhammad Umair's one-page AI/ML developer resume: experience, selected projects, skills and certifications.",
  path: "/resume",
  image: "/og/resume.png",
});

export default function ResumePage() {
  return (
    <div className="container-page">
      <PageHeader
        kicker="Resume"
        title="One page. Every line can be checked."
        lede="Experience, selected projects, skills and certifications. The PDF is generated from the same verified content as this site."
      >
        <ActionLink href={site.resume} download variant="primary">
          Download PDF
        </ActionLink>
      </PageHeader>

      <div className="case-body" style={{ maxWidth: "none" }}>
        <ResumeViewer />
        <p className="section-description" style={{ marginTop: "1.25rem" }}>
          If the embedded PDF does not render in your browser, use the download
          button. The resume does not include a phone number.
        </p>
      </div>
    </div>
  );
}
