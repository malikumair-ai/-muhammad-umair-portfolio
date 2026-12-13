import type { ProjectMetric } from "@/lib/projects";
import { cn } from "@/lib/cn";

export function MetricTile({
  metric,
  className,
}: {
  metric: ProjectMetric;
  className?: string;
}) {
  return (
    <div className={cn("metric-tile", className)}>
      <span className="metric-tile-value">{metric.value}</span>
      <span className="metric-tile-label">{metric.label}</span>
      {metric.note ? <span className="metric-tile-note">{metric.note}</span> : null}
    </div>
  );
}
