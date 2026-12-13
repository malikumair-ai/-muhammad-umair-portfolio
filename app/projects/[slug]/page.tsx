import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyHeader } from "@/components/case-study-header";
import { MdxContent } from "@/components/mdx-content";
import { getAdjacentProjects, getProject, getProjectSlugs } from "@/lib/projects";
import { buildMetadata, projectJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {};
  }

  return buildMetadata({
    title: project.title,
    description: project.tagline,
    path: `/projects/${project.slug}`,
    type: "article",
    image: `/og/${project.slug}.png`,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <article>
      <div className="container-page">
        <CaseStudyHeader project={project} />
        <div className="case-body">
          <MdxContent source={project.content} />
        </div>

        {previous || next ? (
          <nav className="case-adjacent" aria-label="Project navigation">
            {previous ? (
              <Link href={`/projects/${previous.slug}`}>
                <span>Previous project</span>
                <strong>{previous.title}</strong>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/projects/${next.slug}`} className="is-next">
                <span>Next project</span>
                <strong>{next.title}</strong>
              </Link>
            ) : null}
          </nav>
        ) : null}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(project)) }}
      />
    </article>
  );
}
