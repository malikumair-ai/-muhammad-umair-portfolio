import { chromium } from "@playwright/test";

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

const issues = [];
const browser = await chromium.launch();

for (const viewport of [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "mobile", width: 390, height: 844 },
]) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: "light",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  page.setDefaultNavigationTimeout(20000);
  const errors = [];

  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });

  for (const route of routes) {
    errors.length = 0;
    const response = await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });

    if (!response || response.status() >= 400) {
      issues.push(`${viewport.name} ${route}: HTTP ${response?.status() ?? "no response"}`);
      continue;
    }

    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let y = 0;
        const step = () => {
          window.scrollTo(0, y);
          y += Math.max(400, window.innerHeight * 0.8);
          if (y < document.documentElement.scrollHeight) {
            window.setTimeout(step, 25);
          } else {
            window.scrollTo(0, 0);
            resolve();
          }
        };
        step();
      });
    });
    await page.waitForTimeout(750);

    const result = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      const h1Count = document.querySelectorAll("h1").length;
      const brokenImages = Array.from(document.images)
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.currentSrc || image.src);
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute("content");
      return { overflow, h1Count, brokenImages, title, description };
    });

    if (result.overflow > 1) {
      issues.push(`${viewport.name} ${route}: horizontal overflow ${result.overflow}px`);
    }
    if (result.h1Count !== 1) {
      issues.push(`${viewport.name} ${route}: ${result.h1Count} h1 elements`);
    }
    if (result.brokenImages.length > 0) {
      issues.push(`${viewport.name} ${route}: broken images ${result.brokenImages.join(", ")}`);
    }
    if (!result.title) {
      issues.push(`${viewport.name} ${route}: missing title`);
    }
    if (!result.description) {
      issues.push(`${viewport.name} ${route}: missing meta description`);
    }
    if (errors.length > 0) {
      issues.push(`${viewport.name} ${route}: ${errors.join(" | ")}`);
    }

    console.log(`ok ${viewport.name} ${route}`);
  }

  await context.close();
}

await browser.close();

if (issues.length > 0) {
  console.error(`\n${issues.length} issue(s):`);
  for (const issue of issues) console.error(`- ${issue}`);
  process.exitCode = 1;
} else {
  console.log("\nNo runtime, layout or metadata issues found.");
}
