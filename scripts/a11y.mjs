import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright";

const OUT_DIR = resolve("out");
const PAGES = ["/", "/404.html"];
const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];
const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
// 直すと見た目が変わるため、点検は続けつつ失敗にはしない既知の違反。直したら行を消す。
const KNOWN_ISSUES = [
  {
    path: "/404.html",
    rule: "color-contrast",
    reason: "Next.js 既定の 404 画面。OS がライト表示のとき白背景に淡色の文字が載る",
  },
];
const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

async function resolveFile(urlPath) {
  const filePath = normalize(join(OUT_DIR, decodeURIComponent(urlPath)));
  if (filePath !== OUT_DIR && !filePath.startsWith(OUT_DIR + sep)) return null;
  const info = await stat(filePath).catch(() => null);
  if (info?.isDirectory()) return join(filePath, "index.html");
  return info ? filePath : null;
}

function startServer() {
  const server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url ?? "/", "http://localhost");
    const filePath = await resolveFile(pathname);
    if (!filePath) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, {
      "Content-Type": CONTENT_TYPES[extname(filePath)] ?? "application/octet-stream",
    });
    response.end(await readFile(filePath));
  });
  return new Promise((done) => {
    server.listen(0, "127.0.0.1", () => done(server));
  });
}

function findKnownIssue(path, violation) {
  return KNOWN_ISSUES.find((issue) => issue.path === path && issue.rule === violation.id);
}

function printViolation(violation, knownIssue) {
  const label = knownIssue ? `既知: ${knownIssue.reason}` : violation.impact;
  console.log(`  [${label}] ${violation.id}: ${violation.help}`);
  console.log(`    ${violation.helpUrl}`);
  for (const node of violation.nodes) {
    console.log(`    - ${node.target.join(" ")}`);
    console.log(`      ${node.html.slice(0, 160)}`);
  }
}

if (!(await stat(join(OUT_DIR, "index.html")).catch(() => null))) {
  console.error("out/index.html がありません。先に npm run build を実行してください。");
  process.exit(1);
}

const server = await startServer();
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
let violationCount = 0;

try {
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      // スクロール連動の出現アニメーションの途中ではなく、表示し終えた状態を測る
      reducedMotion: "reduce",
    });
    await context.route(
      (url) => url.origin !== origin,
      (route) => route.abort(),
    );
    for (const path of PAGES) {
      const page = await context.newPage();
      await page.goto(origin + path, { waitUntil: "load" });
      const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      const unknown = violations.filter((violation) => !findKnownIssue(path, violation));
      console.log(
        `${path} (${viewport.name}): 違反 ${unknown.length} 件、既知 ${violations.length - unknown.length} 件`,
      );
      for (const violation of violations) {
        printViolation(violation, findKnownIssue(path, violation));
      }
      violationCount += unknown.length;
      await page.close();
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

if (violationCount > 0) {
  console.error(`\nWCAG 2.x A/AA の違反が合計 ${violationCount} 件あります。`);
  process.exit(1);
}
console.log("\n既知のものを除き、WCAG 2.x A/AA の違反はありません。");
