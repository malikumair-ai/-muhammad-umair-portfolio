import { Download } from "lucide-react";
import { site } from "@/lib/site";

export function ResumeViewer() {
  return (
    <div className="resume-viewer">
      <div className="resume-viewer-top">
        <div>
          <h2>Resume</h2>
          <p>
            One page, verified against the work on this site. No phone number, no
            invented claims.
          </p>
        </div>
        <a className="btn btn-primary" href={site.resume} download>
          <span>Download PDF</span>
          <Download size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="resume-frame">
        <object data={site.resume} type="application/pdf" aria-label="Muhammad Umair resume PDF">
          <p>
            Your browser cannot display the PDF.{" "}
            <a href={site.resume}>Download the resume instead</a>.
          </p>
        </object>
      </div>
    </div>
  );
}
