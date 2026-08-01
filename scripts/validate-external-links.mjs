import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE_ORIGIN = "https://piyohiko12.github.io";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const timeoutMs = 12_000;
const concurrency = 6;

async function listHtml(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return listHtml(fullPath);
      return fullPath.endsWith(".html") ? [fullPath] : [];
    }),
  );
  return nested.flat();
}

function externalUrls(html) {
  const urls = new Set();
  const pattern = /\b(?:href|src|action|poster)\s*=\s*(["'])(https?:\/\/.*?)\1/giu;
  for (const match of html.matchAll(pattern)) {
    const value = match[2].replaceAll("&amp;", "&").replaceAll("&#38;", "&");
    try {
      const url = new URL(value);
      if (url.origin !== SITE_ORIGIN) {
        url.hash = "";
        urls.add(url.href);
      }
    } catch {
      // The blocking internal-link validator reports malformed URLs.
    }
  }
  return urls;
}

async function request(url, method) {
  return fetch(url, {
    method,
    redirect: "follow",
    signal: AbortSignal.timeout(timeoutMs),
    headers: method === "GET" ? { Range: "bytes=0-0" } : undefined,
  });
}

async function check(url) {
  try {
    let response = await request(url, "HEAD");
    if (response.status === 405 || response.status === 501) response = await request(url, "GET");
    if (response.ok || (response.status >= 300 && response.status < 400)) return undefined;
    return `HTTP ${response.status}`;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}

function warning(url, reason) {
  const message = `外部リンクを確認できませんでした（公開は停止しません）: ${url} — ${reason}`;
  if (process.env.GITHUB_ACTIONS === "true") {
    const escaped = message.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
    console.warn(`::warning title=External link check::${escaped}`);
  } else {
    console.warn(`警告: ${message}`);
  }
}

let htmlFiles;
try {
  htmlFiles = await listHtml(dist);
} catch {
  console.warn("警告: dist が見つからないため、外部リンク検証を省略しました。");
  process.exit(0);
}

const urls = new Set();
for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  for (const url of externalUrls(html)) urls.add(url);
}

const queue = [...urls];
const failures = [];
async function worker() {
  while (queue.length > 0) {
    const url = queue.shift();
    const reason = await check(url);
    if (reason) failures.push({ url, reason });
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, () => worker()));
failures.sort((a, b) => a.url.localeCompare(b.url, "ja"));
failures.forEach(({ url, reason }) => warning(url, reason));

console.log(`外部リンク ${urls.size} 件を確認しました（警告 ${failures.length} 件、非ブロッキング）。`);
