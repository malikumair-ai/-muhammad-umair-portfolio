import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Callout({
  title,
  children,
  tone = "note",
}: {
  title: string;
  children: ReactNode;
  tone?: "note" | "warning";
}) {
  return (
    <aside className={cn("callout", tone === "warning" && "callout-warning")}>
      <p className="callout-title">{title}</p>
      <div className="callout-body">{children}</div>
    </aside>
  );
}
