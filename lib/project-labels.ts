import type { ProjectCategory, ProjectStatus } from "@/lib/projects";

export function categoryLabel(category: ProjectCategory): string {
  switch (category) {
    case "machine-learning":
      return "Machine learning";
    case "generative-ai":
      return "Generative AI";
    case "data-sql":
      return "Data and SQL";
  }
}

export function statusLabel(status: ProjectStatus): string {
  return status === "live" ? "Live demo" : "Source only";
}
