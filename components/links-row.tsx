import { ActionLink } from "@/components/action-link";

export function LinksRow({
  live,
  code,
  writeup,
  compact = false,
}: {
  live?: string;
  code: string;
  writeup?: string;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "links-row links-row-compact" : "links-row"}>
      {live ? (
        <ActionLink href={live} variant="primary">
          Open live demo
        </ActionLink>
      ) : (
        <ActionLink href={code} variant="primary">
          View source code
        </ActionLink>
      )}
      {live ? (
        <ActionLink href={code} variant="secondary">
          Source code
        </ActionLink>
      ) : null}
      {writeup ? (
        <ActionLink href={writeup} variant="text">
          Write-up
        </ActionLink>
      ) : null}
    </div>
  );
}
