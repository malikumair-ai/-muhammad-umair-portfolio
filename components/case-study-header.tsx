import type { Project } from "@/lib/projects";
import { categoryLabel } from "@/lib/project-labels";
import { MetricTile } from "@/components/metric-tile";
import { StatusBadge } from "@/components/status-badge";
import { TechTags } from "@/components/tech-tags";
import { LinksRow } from "@/components/links-row";

export function CaseStudyHeader({ project }: { project: Project }) {
  return (
    <header className="case-header">
      <div className="case-meta">
        <StatusBadge status={project.status} />
        <span>{categoryLabel(project.category)}</span>
      </div>

      <h1 className="case-title">{project.title}</h1>
      <p className="case-tagline">{project.tagline}</p>

      <dl className="case-facts">
        <div>
          <dt>Role</dt>
          <dd>{project.role}</dd>
        </div>
        <div>
          <dt>Timeframe</dt>
          <dd>{project.timeframe}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{project.status === "live" ? "Deployed and usable" : "Source available"}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>{project.tech.join(", ")}</dd>
        </div>
      </dl>

      <div className="case-metrics" aria-label="Headline results">
        {project.metrics.map((metric) => (
          <MetricTile key={`${metric.label}-${metric.value}`} metric={metric} />
        ))}
      </div>

      <div className="case-header-foot">
        <LinksRow live={project.links.live} code={project.links.code} />
        <TechTags items={project.tech} />
      </div>
    </header>
  );
}
