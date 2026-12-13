export type ArchitectureStep = {
  title: string;
  detail: string;
};

export function ArchitectureDiagram({
  label,
  steps,
  caption,
}: {
  label: string;
  steps: ArchitectureStep[];
  caption?: string;
}) {
  const safeSteps = steps.slice(0, 4);
  const id = `arch-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const count = safeSteps.length;
  const boxWidth = 200;
  const gap = count > 1 ? (920 - count * boxWidth) / (count - 1) : 0;

  return (
    <figure className="architecture">
      <div className="sr-only">
        <p>{label} pipeline</p>
        <ol>
          {steps.map((step) => (
            <li key={step.title}>
              {step.title}: {step.detail}
            </li>
          ))}
        </ol>
      </div>

      <div className="arch-desktop" aria-hidden="true">
        <svg viewBox="0 0 960 180" className="arch-svg">
          <defs>
            <marker
              id={`${id}-arrow`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" className="arch-arrow-head" />
            </marker>
          </defs>

          {safeSteps.map((step, index) => {
            const x = 20 + index * (boxWidth + gap);
            return (
              <g key={step.title}>
                <rect
                  x={x}
                  y={28}
                  width={boxWidth}
                  height={104}
                  rx={8}
                  className="arch-node"
                />
                <text x={x + 18} y={54} className="arch-step">
                  {String(index + 1).padStart(2, "0")}
                </text>
                <text x={x + 18} y={88} className="arch-title">
                  {step.title}
                </text>
                <text x={x + 18} y={110} className="arch-detail">
                  {step.detail}
                </text>
                {index < safeSteps.length - 1 ? (
                  <line
                    x1={x + boxWidth + 8}
                    y1={80}
                    x2={x + boxWidth + gap - 12}
                    y2={80}
                    className="arch-line"
                    markerEnd={`url(#${id}-arrow)`}
                  />
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>

      <ol className="arch-mobile" aria-hidden="true">
        {safeSteps.map((step, index) => (
          <li key={step.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{step.title}</strong>
            <small>{step.detail}</small>
          </li>
        ))}
      </ol>

      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
