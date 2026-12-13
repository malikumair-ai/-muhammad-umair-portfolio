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
  "/sitemap.xml",
  "/robots.txt",
];

const browser = await chromium.launch();
const page = await browser.newPage();
const internal = new Set();
const external = new Set();

for (const route of routes) {
  const response = await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
  if (!response || response.status() >= 400) {
    console.error(`FAIL ${route} -> ${response?.status() ?? "no response"}`);
  }

  const hrefs = await page.locator("a[href]").evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("href")),
  );

  for (const href of hrefs) {
    if (!href) continue;
    if (href.startsWith("mailto:") || href.startsWith("tel:")) continue;

    const url = new URL(href, base);
    if (url.origin === new URL(base).origin) {
      internal.add(`${url.pathname}${url.search}`);
    } else if (url.protocol === "http:" || url.protocol === "https:") {
      external.add(url.toString());
    }
  }
}

for (const route of internal) {
  if (/\.(pdf|png|jpe?g|webp|avif|svg|ico)$/i.test(route)) {
    try {
      const response = await fetch(`${base}${route}`, {
        method: "HEAD",
        redirect: "follow",
        signal: AbortSignal.timeout(10000),
      });
      console.log(`${response.ok ? "ok" : "FAIL"} internal ${response.status} ${route}`);
      if (!response.ok) process.exitCode = 1;
    } catch (error) {
      console.error(`FAIL internal error ${route} (${error.message})`);
      process.exitCode = 1;
    }
    continue;
  }

  const response = await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
  if (!response || response.status() >= 400) {
    console.error(`FAIL internal ${route} -> ${response?.status() ?? "no response"}`);
    process.exitCode = 1;
  } else {
    console.log(`ok internal ${route}`);
  }
}

for (const url of external) {
  try {
    let response = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    if (response.status === 405 || response.status === 403) {
      response = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(10000),
      });
    }
    console.log(`${response.ok ? "ok" : "check"} external ${response.status} ${url}`);
  } catch (error) {
    console.log(`check external error ${url} (${error.message})`);
  }
}

await browser.close();
