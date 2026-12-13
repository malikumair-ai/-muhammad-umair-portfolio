import Image from "next/image";
import Link from "next/link";
import type { ProjectSummary } from "@/lib/projects";
import { categoryLabel } from "@/lib/project-labels";
import { ActionLink } from "@/components/action-link";
import { MetricBadge } from "@/components/metric-badge";
import { StatusBadge } from "@/components/status-badge";
import { TechTags } from "@/components/tech-tags";
import { cn } from "@/lib/cn";

export function ProjectRow({ project }: { project: ProjectSummary }) {
  const preview = project.screenshots?.[0];

  return (
    <article className={cn("project-row", !preview && "project-row-no-media")}>
      {preview ? (
        <Link href={`/projects/${project.slug}`} className="project-row-media">
          <Image
            src={preview.src}
            alt={preview.alt}
            width={preview.width}
            height={preview.height}
            sizes="(max-width: 768px) 100vw, (max-width: 960px) 14rem, 20rem"
            className="project-row-image"
          />
          <span className="project-row-media-label" aria-hidden="true">
            {preview.caption}
          </span>
        </Link>
      ) : null}

      <div className="project-row-main">
        <div className="project-row-meta">
          <StatusBadge status={project.status} />
          <span className="project-category">{categoryLabel(project.category)}</span>
        </div>
        <h3 className="project-row-title">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="project-row-problem">{project.problem}</p>

        <div className="project-row-proof">
          {project.metrics.slice(0, 2).map((metric) => (
            <MetricBadge key={`${metric.label}-${metric.value}`} metric={metric} />
          ))}
        </div>

        <TechTags items={project.tech} limit={5} />
      </div>

      <div className="project-row-links" aria-label={`${project.title} links`}>
        <ActionLink href={`/projects/${project.slug}`} variant="text">
          Case study
        </ActionLink>
        {project.links.live ? (
          <ActionLink href={project.links.live} variant="text">
            Live demo
          </ActionLink>
        ) : null}
        <ActionLink href={project.links.code} variant="text">
          GitHub
        </ActionLink>
      </div>
    </article>
  );
}
