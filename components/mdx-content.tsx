import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Callout } from "@/components/callout";
import { MetricBars } from "@/components/metric-bars";
import { MetricTile } from "@/components/metric-tile";
import { ResultsTable } from "@/components/results-table";
import { ScreenshotFigure } from "@/components/screenshot-figure";
import { TechTags } from "@/components/tech-tags";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function MdxLink({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

function MdxHeading({
  as: Tag,
  children,
  ...props
}: {
  as: "h2" | "h3";
  children?: ReactNode;
} & ComponentPropsWithoutRef<"h2">) {
  const id = slugify(String(children ?? ""));
  return (
    <Tag id={id} {...props}>
      {children}
    </Tag>
  );
}

const components = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => <MdxHeading as="h2" {...props} />,
  h3: (props: ComponentPropsWithoutRef<"h3">) => <MdxHeading as="h3" {...props} />,
  a: MdxLink,
  Callout,
  ArchitectureDiagram,
  ResultsTable,
  ScreenshotFigure,
  MetricBars,
  MetricTile,
  TechTags,
};

export function MdxContent({ source }: { source: string }) {
  return (
    <div className="prose">
      <MDXRemote
        source={source}
        components={components}
        options={{ blockJS: false, blockDangerousJS: true }}
      />
    </div>
  );
}
