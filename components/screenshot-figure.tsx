import Image from "next/image";
import type { ProjectScreenshot } from "@/lib/projects";

export function ScreenshotFigure({
  screenshot,
  priority = false,
}: {
  screenshot: ProjectScreenshot;
  priority?: boolean;
}) {
  return (
    <figure className="screenshot">
      <div className="screenshot-frame">
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          sizes="(max-width: 768px) 100vw, 900px"
          priority={priority}
        />
      </div>
      {screenshot.caption ? <figcaption>{screenshot.caption}</figcaption> : null}
    </figure>
  );
}
