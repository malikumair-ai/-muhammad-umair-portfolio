import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProjectFilters } from "@/components/project-filters";
import { ActionLink } from "@/components/action-link";
import { getProjectSummaries } from "@/lib/projects";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Machine-learning, generative-AI and SQL case studies with verified results, real screenshots and honest limitations.",
  path: "/projects",
  image: "/og/projects.png",
});

export default function ProjectsPage() {
  const projects = getProjectSummaries();

  return (
    <div className="container-page">
      <PageHeader
        kicker="Selected work"
        title="Projects, with the evidence attached."
        lede="Six case studies across classical machine learning, generative AI and SQL. Each page states the problem, the method, the result and what is still missing."
      >
        <ActionLink href={site.github} variant="secondary">
          All repositories
        </ActionLink>
      </PageHeader>

      <div className="index-summary" aria-label="Index summary">
        <div>
          <strong>{String(projects.length).padStart(2, "0")}</strong>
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
          <strong>Documented</strong>
          <span>Every limitation</span>
        </div>
      </div>

      <section aria-labelledby="project-list-title">
        <h2 id="project-list-title" className="sr-only">
          Project list
        </h2>
        <ProjectFilters projects={projects} />
      </section>
    </div>
  );
}
