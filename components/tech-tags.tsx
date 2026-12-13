import { cn } from "@/lib/cn";

export function TechTags({
  items,
  limit,
  className,
}: {
  items: string[];
  limit?: number;
  className?: string;
}) {
  const visible = typeof limit === "number" ? items.slice(0, limit) : items;

  return (
    <ul className={cn("tech-tags", className)} aria-label="Technologies">
      {visible.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
