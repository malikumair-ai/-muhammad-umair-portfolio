import fs from "node:fs/promises";
import path from "node:path";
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
  "/does-not-exist",
];

const outDir = path.join(process.cwd(), "docs", "screenshots");
await fs.mkdir(outDir, { recursive: true });

function slugFor(route) {
  return route === "/" ? "home" : route.replace(/^\//, "").replaceAll("/", "-");
}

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

  for (const route of routes) {
    await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
    await page.screenshot({
      path: path.join(outDir, `${viewport.name}-${slugFor(route)}.png`),
      fullPage: true,
    });
    console.log(`captured ${viewport.name} ${route}`);
  }

  await context.close();
}

for (const route of ["/", "/projects", "/contact"]) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
  await page.screenshot({
    path: path.join(outDir, `dark-${slugFor(route)}.png`),
    fullPage: true,
  });
  console.log(`captured dark ${route}`);
  await context.close();
}

await browser.close();
