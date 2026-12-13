import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const routes = [
  "/",
  "/projects",
  "/projects/pulse",
  "/projects/credit-risk",
  "/projects/heart-disease",
  "/projects/multi-agent-research",
  "/projects/entrepreneurship-ai",
  "/projects/sql-analysis",
  "/about",
  "/experience",
  "/skills",
  "/services",
  "/resume",
  "/contact",
];

const browser = await chromium.launch();
let total = 0;

for (const route of routes) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    colorScheme: "light",
  });
  const page = await context.newPage();
  await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  if (results.violations.length === 0) {
    console.log(`ok ${route}`);
  } else {
    total += results.violations.length;
    console.log(`FAIL ${route}: ${results.violations.length} issue(s)`);
    for (const violation of results.violations) {
      console.log(`  ${violation.impact} ${violation.id}: ${violation.help}`);
      for (const node of violation.nodes.slice(0, 4)) {
        console.log(`    ${node.target.join(" ")}`);
      }
    }
  }

  await context.close();
}

await browser.close();
console.log(`total violations: ${total}`);
if (total > 0) process.exitCode = 1;
