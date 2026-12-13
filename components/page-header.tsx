import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function PageHeader({
  kicker,
  title,
  lede,
  children,
  className,
}: {
  kicker?: string;
  title: string;
  lede?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("page-header", className)}>
      <div className="page-header-copy">
        {kicker ? <p className="section-kicker">{kicker}</p> : null}
        <h1 className="page-title">{title}</h1>
        {lede ? <p className="page-lede">{lede}</p> : null}
      </div>
      {children ? <div className="page-header-actions">{children}</div> : null}
    </header>
  );
}
