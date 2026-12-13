import type { ProjectMetric } from "@/lib/projects";
import { cn } from "@/lib/cn";

export function MetricBadge({
  metric,
  className,
}: {
  metric: ProjectMetric;
  className?: string;
}) {
  return (
    <span className={cn("metric-badge", className)}>
      <strong>{metric.value}</strong>
      <span>{metric.label}</span>
    </span>
  );
}
