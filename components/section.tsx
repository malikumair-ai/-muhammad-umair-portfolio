import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/container";

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("section", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHead({
  kicker,
  title,
  description,
  action,
  className,
  titleId,
}: {
  kicker?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  titleId?: string;
}) {
  return (
    <div className={cn("section-head", className)}>
      <div className="section-head-copy">
        {kicker ? <p className="section-kicker">{kicker}</p> : null}
        <h2 id={titleId} className="section-title">
          {title}
        </h2>
      </div>
      <div className="section-head-side">
        {description ? <p className="section-description">{description}</p> : null}
        {action ? <div className="section-action">{action}</div> : null}
      </div>
    </div>
  );
}
