import type { ProjectStatus } from "@/lib/projects";
import { statusLabel } from "@/lib/project-labels";
import { cn } from "@/lib/cn";

export function StatusBadge({
  status,
  className,
}: {
  status: ProjectStatus;
  className?: string;
}) {
  return (
    <span className={cn("status-badge", status === "live" && "is-live", className)}>
      <span className="status-dot" aria-hidden="true" />
      {statusLabel(status)}
    </span>
  );
}
