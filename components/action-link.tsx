import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "text" | "quiet";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  showIcon?: boolean;
  download?: boolean;
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  className,
  showIcon = true,
  download,
}: ActionLinkProps) {
  const external = href.startsWith("http") || download;
  const classes = cn(
    variant === "text" || variant === "quiet" ? "text-link" : "btn",
    variant === "primary" && "btn-primary",
    variant === "secondary" && "btn-secondary",
    variant === "quiet" && "text-link-quiet",
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {showIcon &&
        (external ? (
          <ExternalLink size={15} aria-hidden="true" />
        ) : (
          <ArrowRight size={15} aria-hidden="true" />
        ))}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target={download ? undefined : "_blank"}
        rel={download ? undefined : "noopener noreferrer"}
        download={download}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
