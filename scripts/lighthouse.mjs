import fs from "node:fs/promises";
import path from "node:path";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const routes = ["/", "/projects", "/projects/pulse", "/contact"];
const outDir = path.join(process.cwd(), "docs", "lighthouse");

await fs.mkdir(outDir, { recursive: true });

const chrome = await chromeLauncher.launch({
  chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
});

try {
  for (const route of routes) {
    const result = await lighthouse(`${base}${route}`, {
      port: chrome.port,
      output: "json",
      logLevel: "error",
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    });

    if (!result) {
      console.error(`no lighthouse result for ${route}`);
      continue;
    }

    const name = route === "/" ? "home" : route.replace(/^\//, "").replaceAll("/", "-");
    await fs.writeFile(path.join(outDir, `${name}.json`), result.report);
    const categories = result.lhr.categories;
    console.log(
      [
        route,
        `performance ${Math.round((categories.performance?.score ?? 0) * 100)}`,
        `accessibility ${Math.round((categories.accessibility?.score ?? 0) * 100)}`,
        `best-practices ${Math.round((categories["best-practices"]?.score ?? 0) * 100)}`,
        `seo ${Math.round((categories.seo?.score ?? 0) * 100)}`,
      ].join(" | "),
    );
  }
} finally {
  await chrome.kill();
}
