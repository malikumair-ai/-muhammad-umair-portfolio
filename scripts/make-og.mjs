import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const outDir = path.join(root, "public", "og");

const pages = [
  {
    slug: "home",
    kicker: "AI/ML developer, Lahore",
    title: "Machine learning systems that hold up outside the notebook.",
    meta: "Six case studies · One live demo",
  },
  {
    slug: "projects",
    kicker: "Selected work",
    title: "Projects, with the evidence attached.",
    meta: "Machine learning · Generative AI · SQL",
  },
  {
    slug: "about",
    kicker: "About",
    title: "I build the system around the model.",
    meta: "Data · Evaluation · APIs",
  },
  {
    slug: "experience",
    kicker: "Experience",
    title: "Independent work, documented like a lab notebook.",
    meta: "AI/ML Developer · 2026 to present",
  },
  {
    slug: "skills",
    kicker: "Skills",
    title: "Tools I have used to finish the work.",
    meta: "Python · SQL · scikit-learn · FastAPI · RAG",
  },
  {
    slug: "services",
    kicker: "Services",
    title: "A working system, not a model in a folder.",
    meta: "Data · Models · RAG · Backends",
  },
  {
    slug: "resume",
    kicker: "Resume",
    title: "One page. Every line can be checked.",
    meta: "Experience · Projects · Skills · Certifications",
  },
  {
    slug: "contact",
    kicker: "Contact",
    title: "Tell me what you are trying to make or measure.",
    meta: "Roles · AI evaluation · Freelance projects",
  },
  {
    slug: "pulse",
    kicker: "Case study · Machine learning",
    title: "Pulse",
    meta: "R² 0.878 · MAE 0.347 · Live FastAPI app",
  },
  {
    slug: "credit-risk",
    kicker: "Case study · Machine learning",
    title: "Credit Risk Assessment",
    meta: "ROC-AUC 0.953 · Precision 0.961 · SHAP",
  },
  {
    slug: "heart-disease",
    kicker: "Case study · Machine learning",
    title: "Heart Disease Risk Intelligence",
    meta: "97.5% accuracy · 0.993 ROC-AUC · 7 models",
  },
  {
    slug: "multi-agent-research",
    kicker: "Case study · Generative AI",
    title: "Multi-Agent Research System",
    meta: "Search · Read · Write · Critique",
  },
  {
    slug: "entrepreneurship-ai",
    kicker: "Case study · Generative AI",
    title: "Entrepreneurship AI Assistant",
    meta: "Five books · ~2,900 embeddings · Six agents",
  },
  {
    slug: "sql-analysis",
    kicker: "Case study · Data and SQL",
    title: "SQL Business Analysis",
    meta: "Four PostgreSQL analyses · 80 business queries",
  },
];

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wrap(value, maxChars) {
  const words = value.split(/\s+/);
  const lines = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) lines.push(current);
  return lines;
}

function makeSvg(page) {
  const lines = wrap(page.title, page.title.length > 34 ? 28 : 32);
  const lineHeight = 72;
  const startY = 268;
  const title = lines
    .slice(0, 3)
    .map(
      (line, index) =>
        `<tspan x="80" dy="${index === 0 ? 0 : lineHeight}">${escapeXml(line)}</tspan>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0B1220"/>
  <path d="M0 80H1200M0 550H1200" stroke="#22304A" stroke-width="1"/>
  <path d="M80 120V510M1120 120V510" stroke="#22304A" stroke-width="1" opacity="0.55"/>
  <rect x="80" y="48" width="30" height="30" fill="none" stroke="#5B8CFF" stroke-width="1.5"/>
  <text x="95" y="69" text-anchor="middle" fill="#E6ECF5" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700">MU</text>
  <text x="124" y="70" fill="#E6ECF5" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="600">Muhammad Umair</text>
  <text x="1120" y="69" text-anchor="end" fill="#93A4BF" font-family="Arial, Helvetica, sans-serif" font-size="14">AI/ML Developer</text>

  <text x="80" y="180" fill="#93A4BF" font-family="Arial, Helvetica, sans-serif" font-size="18">${escapeXml(page.kicker)}</text>
  <rect x="80" y="200" width="42" height="2" fill="#5B8CFF"/>
  <text x="80" y="${startY}" fill="#E6ECF5" font-family="Arial, Helvetica, sans-serif" font-size="60" font-weight="700" letter-spacing="-1.5">${title}</text>

  <text x="80" y="588" fill="#93A4BF" font-family="Arial, Helvetica, sans-serif" font-size="16">${escapeXml(page.meta)}</text>
  <text x="1120" y="588" text-anchor="end" fill="#5B8CFF" font-family="Arial, Helvetica, sans-serif" font-size="16">Portfolio</text>
</svg>`;
}

await fs.mkdir(outDir, { recursive: true });

for (const page of pages) {
  const svg = makeSvg(page);
  const output = path.join(outDir, `${page.slug}.png`);
  await sharp(Buffer.from(svg)).png().toFile(output);
  console.log(`wrote ${path.relative(root, output)}`);
}
