import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const liveUrl =
  "https://mental-health-score-recomendation-system-mgcn.onrender.com/";

export function HeroPreview() {
  return (
    <aside className="hero-preview" aria-label="Live deployment preview">
      <div className="hero-preview-bar">
        <span className="hero-preview-status">
          <span className="status-dot" aria-hidden="true" />
          Live on Render
        </span>
        <span>Pulse / 2026</span>
      </div>

      <a
        className="hero-preview-shot"
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open live app: Pulse"
      >
        <Image
          src="/images/pulse/app.png"
          alt="The Pulse input form running as a deployed web app."
          width={1280}
          height={3979}
          priority
          sizes="(max-width: 1024px) 100vw, 26rem"
          className="hero-preview-image"
        />
        <span className="hero-preview-open">
          Open live app
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </a>

      <div className="hero-preview-readout">
        <div>
          <span>Model</span>
          <strong>Random forest</strong>
        </div>
        <div>
          <span>Test R²</span>
          <strong>0.878</strong>
        </div>
        <div>
          <span>API</span>
          <strong>FastAPI</strong>
        </div>
      </div>

      <p className="hero-preview-note">
        A real deployed result, not a mockup. The case study shows the model,
        the API and the part that is still limited.
      </p>
    </aside>
  );
}
