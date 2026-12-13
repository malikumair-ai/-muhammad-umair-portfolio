# Implementation plan

Approved decisions:
- Pulse: notebook numbers only.
- Credit Risk: fix the threshold selection and rerun before publishing results.
- SQL: repository facts, four analyses, 80 queries.
- Resume: generate a verified one-page PDF.
- Contact: Formspree with mailto fallback.

## 1. Stack

- Next.js App Router, TypeScript, Tailwind CSS 4.
- `next-themes` with system default.
- `lucide-react`.
- `next-mdx-remote` and `gray-matter` for project case studies.
- `zod` for frontmatter validation.
- Framer Motion only for the hero evidence bars.
- `next/font`, `next/image`, `next/og`.
- npm, Node 20 or newer.
- Playwright for screenshots and axe checks.
- GitHub Actions for lint, typecheck, and build.
- Vercel for deployment.

Local PowerShell note: `npm.ps1` is blocked by execution policy. Use `npm.cmd` and `npx.cmd` locally. CI uses `npm` on Linux.

## 2. Routes

- `/` home
- `/projects` index with category and technology filters
- `/projects/[slug]` case studies
- `/about`
- `/experience`
- `/skills`
- `/services`
- `/resume`
- `/contact`
- `not-found.tsx`
- `sitemap.ts`
- `robots.ts`

## 3. Home page

1. Sticky header.
2. Hero: 7/5 split. Left: title, one-sentence positioning, primary and secondary CTAs, availability line. Right: Pulse evidence panel with RF and LR bars, metrics, and a live-demo link.
3. Selected work: three editorial rows for Pulse, Credit Risk, and Multi-Agent. Each row has a metric badge, title, one-line problem, tech tags, and case study/live/code links.
4. Skills summary: four groups with evidence links.
5. Services summary: five outcome rows.
6. Contact CTA: email, form, GitHub, LinkedIn.
7. Footer.

## 4. Projects index

- Page intro and project count.
- Category filters: All, Machine learning, Generative AI, Data and SQL.
- Technology filters.
- Project rows with status, metric badge, title, problem, stack, and links.
- More repositories section with six links.

## 5. Case-study template

Shared components:
- `CaseStudyHeader`: eyebrow category, title, tagline, status, role, timeframe, stack.
- `MetricTile`: value, label, optional note.
- `TechTags`: sentence-case tags.
- `ArchitectureDiagram`: inline SVG with a mobile vertical layout and a visually hidden ordered list.
- `ResultsTable`: responsive table with a scroll container.
- `ScreenshotFigure`: `next/image`, caption, and alt text.
- `LinksRow`: live demo, GitHub, optional write-up.

Body order:
1. Problem
2. Approach
3. Architecture
4. Results
5. Screenshots or terminal evidence
6. What I would improve next
7. Links

## 6. Content model

```ts
export type Category = "machine-learning" | "generative-ai" | "data-sql";
export type Status = "live" | "source";

export type Metric = {
  label: string;
  value: string;
  note?: string;
};

export type ProjectLink = {
  live?: string;
  code: string;
  writeup?: string;
};

export type Screenshot = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  role: string;
  timeframe: string;
  status: Status;
  category: Category;
  tech: string[];
  metrics: Metric[];
  links: ProjectLink;
  featured?: boolean;
  order: number;
  screenshots?: Screenshot[];
  content: string;
};
```

Each project is one `content/projects/*.mdx` file. Frontmatter is parsed with `gray-matter` and validated with `zod` at build time. Adding a project requires one MDX file and optional local images.

## 7. Project content

### Pulse: AI Mental Health Insight and Recommendation System

- Live URL: `https://mental-health-score-recomendation-system-mgcn.onrender.com/`
- Code: `https://github.com/malikumair-ai/Machine-Learning-Projects/tree/main/Mental%20Health%20Score`
- Dataset: 5,000 rows, 13 columns.
- Models: Linear Regression baseline and Random Forest.
- Verified metrics: RF R-squared 0.878, LR R-squared 0.740, RF MAE 0.347, tuned R-squared 0.865.
- No RMSE is shown.
- The live `/analyze` API returns score, risk level, top factors, recommendations, and summary.
- Assets: real screenshots of the live app.
- Improvements: API tests, score-band calibration, drift monitoring, CORS restriction, environment-based API URL, per-feature attribution, repository sync with the deployed code.

### Credit Risk Assessment with SHAP

- Code: `https://github.com/malikumair-ai/Machine-Learning-Projects/tree/main/Credit%20Risk%20Assessment`
- Dataset: 32,581 rows, 12 columns.
- Models: Logistic Regression baseline and XGBoost.
- Workflow: stratified 80/20 split, 5-fold CV, random search, threshold selection, SHAP analysis, FastAPI, static frontend.
- Known issue: a later threshold sweep saved a threshold of 1.00 and produced zero predictions.
- Required before content: fix the threshold formula, save model and threshold together, rerun CV and hold-out evaluation, regenerate SHAP plots, record the new metrics.
- Do not claim API-level SHAP unless it is actually added.

### Heart Disease Risk Intelligence

- Code: `https://github.com/malikumair-ai/Machine-Learning-Projects/tree/main/Heart%20Disease%20Prediction`
- Dataset: 1,000 patients, 14 columns.
- Models: seven classifiers, 5-fold CV, GridSearch, Gradient Boosting.
- Verified metrics: 97.5% hold-out accuracy, 97.0% precision, 98.0% recall, 97.5% F1, ROC-AUC 0.993.
- Assets: repository charts for risk factors, model comparison, confusion/ROC, and feature importance.
- Improvements: external validation, calibration, FastAPI service, synthetic-data caveat, clinical disclaimer.

### Multi-Agent Research System

- Code: `https://github.com/malikumair-ai/Genrative_AI-Projects/tree/main/Multi-Agent-Research`
- Pipeline: search (Tavily, 5 results), reader (BeautifulSoup, 3,000 characters), writer, critic.
- Stack: LangChain, OpenAI `gpt-4o-mini` through `ChatOpenAI`, Streamlit.
- No published benchmark. Evidence is the working four-stage pipeline and code.
- Improvements: citation validation, evaluation checks, cost/latency tracking, retries/timeouts, tests, rate-limited demo.

### Entrepreneurship AI: RAG Assistant

- Code: `https://github.com/malikumair-ai/Genrative_AI-Projects/tree/main/Entrepreneurship-AI`
- Data: five books, approximately 2,900 embeddings.
- Stack: ChromaDB, HuggingFace MiniLM 384-dimensional embeddings, Groq, six agents, CLI.
- Languages: English, Urdu, Roman Urdu.
- No retrieval benchmark yet.
- Improvements: retrieval evaluation, chapter-level citations, conversation memory, web UI, guardrails, tests.

### SQL Data Analysis Projects

- Code: `https://github.com/malikumair-ai/SQL_Data_Analysis_Projects`
- Analyses: Amazon e-commerce, SuperStore, Zomato, Online Bookstore.
- Evidence: 80 business queries, PostgreSQL, CTEs, joins, window functions, Python cleaning for SuperStore.
- Improvements: dbt models, tests, dashboards, city-name standardisation, reproducible Docker Postgres setup.

## 8. Skills and services

Skills groups:
- Languages and data: Python, SQL, PostgreSQL, pandas, NumPy.
- Classical ML: scikit-learn, XGBoost, regression, classification, cross-validation, feature engineering, SHAP, permutation importance.
- Generative AI: LangChain, RAG, ChromaDB, HuggingFace embeddings, Groq, OpenAI API, prompt engineering, multi-agent systems.
- Backend: FastAPI, Pydantic, SQLAlchemy, REST APIs, joblib.
- Automation and DevOps: n8n, Docker, Git, GitHub Actions, Streamlit, Render, Vercel.
- Visualisation: Matplotlib, Seaborn, Plotly, Power BI, Tableau, Excel, Streamlit dashboards.

Every skill links to a case study or repository where possible. Working-knowledge items are labelled.

Services:
- Data cleaning and dashboards.
- ML models with explanations.
- RAG assistants over client documents.
- FastAPI and PostgreSQL backends.
- n8n workflows connected to an LLM.

No prices. Scope and timeline are agreed per project.

## 9. SEO and structured data

- `metadataBase` from `NEXT_PUBLIC_SITE_URL`, then Vercel production URL, then localhost.
- Per-page title, description, and canonical.
- Title template: `%s - Muhammad Umair`.
- Per-page Open Graph images with `next/og`, 1200x630.
- Twitter card `summary_large_image`.
- `Person` JSON-LD on home.
- `CreativeWork` JSON-LD on case studies.
- Sitemap includes static routes and project slugs.
- Robots points to the sitemap.
- 404 is noindex.

## 10. Accessibility and performance

- Semantic landmarks, skip link, correct headings.
- Visible focus and keyboard access for all controls.
- Mobile menu as a native dialog with focus return.
- Form labels, inline errors, live status, honeypot.
- Accessible diagrams and alt text.
- Reduced motion.
- AA contrast in both themes.
- Server-first rendering.
- No chart library, analytics, or third-party embeds.
- Local images with dimensions.
- Lighthouse target 95+ on mobile.

## 11. QA

Commands:

```text
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run dev
npm.cmd run shots
npm.cmd run lighthouse
npm.cmd run check:links
```

Checks:
1. Lint, typecheck, production build.
2. Playwright screenshots at 360, 768, and 1280px in light and dark.
3. Review hierarchy, spacing, wrapping, overflow, focus, and contrast.
4. Lighthouse mobile on home and Pulse.
5. axe-core with no serious or critical violations.
6. Keyboard walkthrough.
7. Link check for internal routes, GitHub, live demo, certificates, LinkedIn, and resume.
8. No horizontal scroll at 360px.
9. No phone number, lorem ipsum, fake testimonials, or invented metrics.
10. Consistent "Muhammad Umair" naming.

## 12. CI and deployment

GitHub Actions:
- Node 20.
- `npm ci`.
- Lint, typecheck, build.
- `NEXT_TELEMETRY_DISABLED=1`.

Vercel:
- Import the GitHub repository.
- Framework preset: Next.js.
- Install: `npm ci`.
- Build: `npm run build`.
- Env: `NEXT_PUBLIC_SITE_URL`, optional `NEXT_PUBLIC_FORMSPREE_ENDPOINT`.
- Add the custom domain after the first deployment.

## 13. Execution order

1. Write docs and commit.
2. Scaffold and commit.
3. Build design system and shell, then routes.
4. Add MDX content and assets.
5. Fix and rerun Credit Risk, then finalize that case study.
6. Generate and review the resume PDF.
7. QA and fix.
8. Add CI, README, and deployment instructions.
9. Final verification.
