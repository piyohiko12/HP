import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT_BASE = "/HP";
const SITE_ORIGIN = "https://piyohiko12.github.io";
const OFFICIAL_OPEN_SCHOOL = "https://osaka-nougei.ed.jp/openschool/";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const errors = [];

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const fullPath = path.join(directory, entry.name);
      return entry.isDirectory() ? listFiles(fullPath) : [fullPath];
    }),
  );
  return nested.flat();
}

function publicPathForHtml(file) {
  const relative = path.relative(dist, file).split(path.sep).join("/");
  if (relative === "index.html") return `${PROJECT_BASE}/`;
  if (relative.endsWith("/index.html")) {
    return `${PROJECT_BASE}/${relative.slice(0, -"index.html".length)}`;
  }
  return `${PROJECT_BASE}/${relative}`;
}

function decodeHtml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&#38;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function referencesFromHtml(html) {
  const references = [];
  const attributePattern = /\b(href|src|action|poster)\s*=\s*(["'])(.*?)\2/giu;
  for (const match of html.matchAll(attributePattern)) {
    references.push({ attribute: match[1].toLowerCase(), value: decodeHtml(match[3].trim()) });
  }

  const srcsetPattern = /\bsrcset\s*=\s*(["'])(.*?)\1/giu;
  for (const match of html.matchAll(srcsetPattern)) {
    for (const candidate of decodeHtml(match[2]).split(",")) {
      const value = candidate.trim().split(/\s+/u)[0];
      if (value) references.push({ attribute: "srcset", value });
    }
  }
  return references;
}

function idSet(html) {
  const ids = new Set();
  for (const match of html.matchAll(/\b(?:id|name)\s*=\s*(["'])(.*?)\1/giu)) {
    ids.add(decodeHtml(match[2]));
  }
  return ids;
}

function shouldIgnore(value) {
  return (
    value === "" ||
    value.startsWith("data:") ||
    value.startsWith("blob:") ||
    value.startsWith("mailto:") ||
    value.startsWith("tel:") ||
    value.startsWith("javascript:")
  );
}

async function firstExisting(candidates) {
  for (const candidate of candidates) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // Try the next valid static-output form.
    }
  }
  return undefined;
}

async function outputFileForUrl(url) {
  const relativeUrl = decodeURIComponent(url.pathname.slice(PROJECT_BASE.length)).replace(/^\/+/, "");
  if (relativeUrl === "") return firstExisting([path.join(dist, "index.html")]);

  const exact = path.resolve(dist, relativeUrl);
  if (!exact.startsWith(`${dist}${path.sep}`) && exact !== dist) return undefined;

  if (url.pathname.endsWith("/")) {
    return firstExisting([path.join(exact, "index.html")]);
  }

  return firstExisting([exact, path.join(exact, "index.html"), `${exact}.html`]);
}

let files;
try {
  files = await listFiles(dist);
} catch {
  console.error("dist が見つかりません。先に npm run build を実行してください。");
  process.exit(1);
}

const htmlFiles = files.filter((file) => file.endsWith(".html"));
const htmlCache = new Map();

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  htmlCache.set(file, html);
  const pagePath = publicPathForHtml(file);

  if (!html.includes("非公式PRサイト")) {
    errors.push(`${pagePath}: 「非公式PRサイト」の明示がありません`);
  }
  if (/<form\b/iu.test(html)) errors.push(`${pagePath}: 個人情報を受け取るフォームは設置できません`);
  if (/<iframe\b/iu.test(html)) errors.push(`${pagePath}: 地図・SNSなどの埋め込み iframe は設置できません`);
  if (/(?:googletagmanager\.com|google-analytics\.com|static\.hotjar\.com|plausible\.io\/js)/iu.test(html)) {
    errors.push(`${pagePath}: 計画にないアクセス解析・追跡スクリプトがあります`);
  }

  for (const match of html.matchAll(/<link\b[^>]*\bhref\s*=\s*(["'])(.*?)\1/giu)) {
    const raw = decodeHtml(match[2].trim());
    try {
      const url = new URL(raw, new URL(pagePath, SITE_ORIGIN));
      if (url.origin !== SITE_ORIGIN) errors.push(`${pagePath}: 外部リソースを link 要素で読み込んでいます: ${raw}`);
    } catch {
      // The general reference loop reports malformed href values.
    }
  }

  for (const reference of referencesFromHtml(html)) {
    const raw = reference.value;
    if (shouldIgnore(raw)) continue;

    let url;
    try {
      url = new URL(raw, new URL(pagePath, SITE_ORIGIN));
    } catch {
      errors.push(`${pagePath}: ${reference.attribute} に無効なURLがあります: ${raw}`);
      continue;
    }

    if (url.origin !== SITE_ORIGIN) {
      if (["src", "srcset", "poster"].includes(reference.attribute)) {
        errors.push(`${pagePath}: 外部リソースを直リンクしています: ${raw}`);
      }
      continue;
    }
    if (raw.startsWith("/") && !url.pathname.startsWith(`${PROJECT_BASE}/`) && url.pathname !== PROJECT_BASE) {
      errors.push(`${pagePath}: base ${PROJECT_BASE} の外を指すルート相対URLです: ${raw}`);
      continue;
    }
    if (!url.pathname.startsWith(`${PROJECT_BASE}/`) && url.pathname !== PROJECT_BASE) {
      errors.push(`${pagePath}: 公開パスが base ${PROJECT_BASE} の外です: ${raw}`);
      continue;
    }

    const target = await outputFileForUrl(url);
    if (!target) {
      errors.push(`${pagePath}: 参照先が生成されていません: ${raw}`);
      continue;
    }

    if (url.hash && target.endsWith(".html")) {
      const targetHtml = htmlCache.get(target) ?? (await readFile(target, "utf8"));
      htmlCache.set(target, targetHtml);
      let fragment;
      try {
        fragment = decodeURIComponent(url.hash.slice(1));
      } catch {
        errors.push(`${pagePath}: フラグメントをデコードできません: ${raw}`);
        continue;
      }
      if (fragment && !idSet(targetHtml).has(fragment)) {
        errors.push(`${pagePath}: 参照先の id がありません: ${raw}`);
      }
    }
  }
}

const homeHtml = htmlCache.get(path.join(dist, "index.html"));
if (!homeHtml) {
  errors.push(`${PROJECT_BASE}/: トップページが生成されていません`);
} else if (!homeHtml.includes(OFFICIAL_OPEN_SCHOOL)) {
  errors.push(`${PROJECT_BASE}/: 公式オープンスクールへの主CTAがありません (${OFFICIAL_OPEN_SCHOOL})`);
}

if (errors.length > 0) {
  console.error(`\n内部リンク検証で ${errors.length} 件の問題が見つかりました。`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`内部リンク検証に合格しました（HTML ${htmlFiles.length} ページ、base: ${PROJECT_BASE}）。`);
