import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Container } from "@/components/container";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="wordmark">
              <span className="wordmark-mark" aria-hidden="true">
                {site.monogram}
              </span>
              <span className="wordmark-name">{site.name}</span>
            </Link>
            <p>{site.description}</p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <p className="footer-label">Pages</p>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact">
            <p className="footer-label">Contact</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="footer-base">
          <p>
            Ã‚Â© {new Date().getFullYear()} {site.name}. {site.location}.
          </p>
          <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}
