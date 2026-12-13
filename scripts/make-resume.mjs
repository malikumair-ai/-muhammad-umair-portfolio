import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const root = process.cwd();
const output = path.join(root, "public", "Muhammad_Umair_Resume.pdf");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Muhammad Umair - AI/ML Developer</title>
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: Arial, Helvetica, sans-serif;
    color: #0F1B2D;
    font-size: 9.15pt;
    line-height: 1.42;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  a { color: inherit; text-decoration: none; }
  .page { padding: 12mm 13mm 11mm; }
  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 10mm;
    padding-bottom: 4.5mm;
    border-bottom: 1.5px solid #0F1B2D;
    margin-bottom: 5mm;
  }
  h1 {
    margin: 0;
    font-size: 25pt;
    line-height: 1;
    letter-spacing: -0.8pt;
  }
  .role {
    margin-top: 2mm;
    color: #2A56E8;
    font-size: 10pt;
    font-weight: 700;
  }
  .contact {
    text-align: right;
    color: #53627A;
    font-size: 8.1pt;
    line-height: 1.55;
  }
  .contact a { color: #53627A; }
  .grid {
    display: grid;
    grid-template-columns: 52mm minmax(0, 1fr);
    gap: 9mm;
  }
  h2 {
    margin: 0 0 2.2mm;
    padding-bottom: 1.3mm;
    border-bottom: 1px solid #D9E0EA;
    color: #2A56E8;
    font-size: 8.6pt;
    font-weight: 700;
    letter-spacing: 0.01em;
  }
  .section + .section { margin-top: 5mm; }
  p { margin: 0; }
  .muted { color: #53627A; }
  .small { font-size: 8.1pt; }
  .job + .job { margin-top: 3.5mm; }
  .job-head {
    display: flex;
    justify-content: space-between;
    gap: 4mm;
    align-items: baseline;
  }
  .job-title { font-size: 10pt; font-weight: 700; }
  .job-meta { color: #53627A; font-size: 8.2pt; white-space: nowrap; }
  ul { margin: 1.4mm 0 0 4mm; padding: 0; }
  li { margin: 0 0 0.9mm; }
  li::marker { color: #7C8AA0; }
  .project { margin-top: 2.6mm; }
  .project:first-of-type { margin-top: 0; }
  .project-head {
    display: flex;
    justify-content: space-between;
    gap: 4mm;
    align-items: baseline;
  }
  .project-title { font-size: 9.4pt; font-weight: 700; }
  .project-links { color: #53627A; font-size: 7.8pt; white-space: nowrap; }
  .project-links a { color: #2A56E8; }
  .project p { margin-top: 0.4mm; color: #53627A; font-size: 8.5pt; }
  .stack { color: #53627A; font-size: 8.1pt; }
  .side-block + .side-block { margin-top: 5mm; }
  .side-line { margin-bottom: 1.3mm; color: #53627A; font-size: 8.4pt; }
  .side-line strong { color: #0F1B2D; font-weight: 600; }
  .skill-group { margin-bottom: 2.4mm; }
  .skill-group strong { display: block; font-size: 8.4pt; }
  .skill-group span { color: #53627A; font-size: 8.2pt; }
  .side-list { margin: 0; padding: 0; }
  .side-list li { list-style: none; margin: 0 0 1.7mm; }
  .side-list strong { display: block; font-size: 8.4pt; }
  .side-list span { display: block; color: #53627A; font-size: 8pt; }
  .cert { margin-bottom: 1.7mm; }
  .cert strong { display: block; font-size: 8.3pt; }
  .cert span { color: #53627A; font-size: 7.9pt; }
  .footnote {
    margin-top: 4mm;
    padding-top: 2mm;
    border-top: 1px solid #D9E0EA;
    color: #53627A;
    font-size: 7.5pt;
  }
</style>
</head>
<body>
  <div class="page">
    <header>
      <div>
        <h1>Muhammad Umair</h1>
        <p class="role">AI/ML Developer</p>
      </div>
      <div class="contact">
        Johar Town, Lahore, Pakistan<br />
        <a href="mailto:malik21131918@gmail.com">malik21131918@gmail.com</a><br />
        <a href="https://github.com/malikumair-ai">github.com/malikumair-ai</a><br />
        <a href="https://www.linkedin.com/in/muhammad-umair-90621b329">linkedin.com/in/muhammad-umair-90621b329</a>
      </div>
    </header>

    <div class="grid">
      <aside>
        <div class="side-block">
          <h2>Contact</h2>
          <p class="side-line"><strong>Email</strong><br />malik21131918@gmail.com</p>
          <p class="side-line"><strong>GitHub</strong><br />github.com/malikumair-ai</p>
          <p class="side-line"><strong>LinkedIn</strong><br />linkedin.com/in/muhammad-umair-90621b329</p>
          <p class="side-line"><strong>Location</strong><br />Lahore, Pakistan</p>
        </div>

        <div class="side-block">
          <h2>Skills</h2>
          <div class="skill-group"><strong>Languages and data</strong><span>Python, SQL, PostgreSQL, pandas, NumPy</span></div>
          <div class="skill-group"><strong>Machine learning</strong><span>scikit-learn, XGBoost, SHAP, cross-validation, feature engineering</span></div>
          <div class="skill-group"><strong>Generative AI</strong><span>LangChain, RAG, ChromaDB, HuggingFace embeddings, Groq, OpenAI API</span></div>
          <div class="skill-group"><strong>Backend and delivery</strong><span>FastAPI, Pydantic, SQLAlchemy, REST APIs, Docker, Git, Render, Vercel</span></div>
          <div class="skill-group"><strong>Visualisation</strong><span>Matplotlib, Seaborn, Plotly, Power BI, Tableau, Excel</span></div>
        </div>

        <div class="side-block">
          <h2>Education</h2>
          <p class="side-line"><strong>BS Computer Science</strong><br />University of Management and Technology (UMT), Lahore<br />Oct 2023 - Jul 2027 (expected)</p>
        </div>

        <div class="side-block">
          <h2>Certifications</h2>
          <div class="cert"><strong>Data Analytics Essentials</strong><span>Cisco Networking Academy · Dec 2026</span></div>
          <div class="cert"><strong>Data Science Essentials with Python</strong><span>Cisco Networking Academy · Sep 2026</span></div>
          <div class="cert"><strong>Python Essentials 1</strong><span>Cisco Networking Academy · Dec 2024</span></div>
          <div class="cert"><strong>Python Essentials 2</strong><span>Cisco Networking Academy · Dec 2026</span></div>
        </div>
      </aside>

      <main>
        <section>
          <h2>Profile</h2>
          <p>
            AI/ML developer building end-to-end machine-learning and generative-AI
            systems. I work from data audit and evaluation through to a typed API and a
            usable interface, and I document the limits of each result.
          </p>
        </section>

        <section class="section">
          <h2>Experience</h2>
          <div class="job">
            <div class="job-head">
              <span class="job-title">AI/ML Developer</span>
              <span class="job-meta">2026 - Present</span>
            </div>
            <p class="muted">Self-employed · Lahore, Pakistan</p>
            <ul>
              <li>Designed and shipped Pulse, a mental-health score and recommendation app with a FastAPI backend on Render.</li>
              <li>Built a LangChain multi-agent research pipeline that searches, reads, writes and critiques its own output.</li>
              <li>Built a retrieval-augmented assistant over five books with ChromaDB, MiniLM embeddings and six agents.</li>
              <li>Evaluated credit-risk and heart-disease classifiers with cross-validation, hold-out tests, threshold analysis and explainability.</li>
            </ul>
          </div>
        </section>

        <section class="section">
          <h2>Selected projects</h2>
          <div class="project">
            <div class="project-head">
              <span class="project-title">Pulse</span>
              <span class="project-links"><a href="https://mental-health-score-recomendation-system-mgcn.onrender.com/">Live</a> · <a href="https://github.com/malikumair-ai/Machine-Learning-Projects/tree/main/Mental%20Health%20Score">Code</a></span>
            </div>
            <p>Regression model served through FastAPI. Random forest R² 0.878, MAE 0.347 on the held-out split.</p>
            <p class="stack">Python · scikit-learn · FastAPI · Pydantic · Render</p>
          </div>

          <div class="project">
            <div class="project-head">
              <span class="project-title">Credit Risk Assessment</span>
              <span class="project-links"><a href="https://github.com/malikumair-ai/Machine-Learning-Projects/tree/main/Credit-Risk-Assesment-using-SHAP">Code</a></span>
            </div>
            <p>Corrected a broken F1 and threshold evaluation, then reran XGBoost with calibration and SHAP. Test ROC-AUC 0.953, precision 0.961, recall 0.742.</p>
            <p class="stack">Python · XGBoost · scikit-learn · SHAP · FastAPI</p>
          </div>

          <div class="project">
            <div class="project-head">
              <span class="project-title">Heart Disease Risk Intelligence</span>
              <span class="project-links"><a href="https://github.com/malikumair-ai/Machine-Learning-Projects/tree/main/Heart_Disease_Prediction_and_Risk_Intelligence_System">Code</a></span>
            </div>
            <p>Compared seven classifiers, validated a four-level risk engine and explained the drivers. 97.5% accuracy and 0.993 ROC-AUC on 200 held-out patients.</p>
            <p class="stack">Python · scikit-learn · pandas · Matplotlib · Seaborn</p>
          </div>

          <div class="project">
            <div class="project-head">
              <span class="project-title">Multi-Agent Research System</span>
              <span class="project-links"><a href="https://github.com/malikumair-ai/Genrative_AI-Projects/tree/main/Multi-agent-research-system">Code</a></span>
            </div>
            <p>Four-stage LangChain pipeline: search, scrape, write and critique. Uses Tavily, BeautifulSoup and OpenAI.</p>
            <p class="stack">Python · LangChain · OpenAI API · Tavily · BeautifulSoup</p>
          </div>

          <div class="project">
            <div class="project-head">
              <span class="project-title">SQL Business Analysis</span>
              <span class="project-links"><a href="https://github.com/malikumair-ai/SQL_Data_Analysis_Projects">Code</a></span>
            </div>
            <p>Four PostgreSQL analyses and 80 business queries across e-commerce, retail, food delivery and book sales.</p>
            <p class="stack">PostgreSQL · SQL · Python · pandas · Jupyter</p>
          </div>
        </section>

        <p class="footnote">
          Portfolio: six case studies with verified results, screenshots and documented limitations.
          No phone number is included by request.
        </p>
      </main>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
await page.pdf({
  path: output,
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
});
await browser.close();

const stats = await fs.stat(output);
console.log(`wrote ${path.relative(root, output)} (${stats.size} bytes)`);
