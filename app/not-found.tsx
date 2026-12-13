import type { Metadata } from "next";
import { ActionLink } from "@/components/action-link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="container-page">
      <div className="not-found">
        <p className="section-kicker">404</p>
        <h1>That page is not here.</h1>
        <p>
          The link may be old, or the project may have moved. The case studies and the
          rest of the site are still one click away.
        </p>
        <div className="links-row">
          <ActionLink href="/projects">View projects</ActionLink>
          <ActionLink href="/" variant="secondary">
            Back home
          </ActionLink>
        </div>
      </div>
    </div>
  );
}
