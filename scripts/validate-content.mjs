import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const errors = [];
const todayInTokyo = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

function fail(location, message) {
  errors.push(`${location}: ${message}`);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function requireString(value, location) {
  if (!isNonEmptyString(value)) {
    fail(location, "空でない文字列が必要です");
    return false;
  }
  return true;
}

function requireStringArray(value, location) {
  if (!Array.isArray(value) || value.length === 0) {
    fail(location, "1件以上の文字列配列が必要です");
    return false;
  }

  value.forEach((item, index) => requireString(item, `${location}[${index}]`));
  return true;
}

function requireAbsoluteHttpUrl(value, location) {
  if (!requireString(value, location)) return false;

  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      fail(location, "http(s) の絶対URLが必要です");
      return false;
    }
  } catch {
    fail(location, "有効な絶対URLではありません");
    return false;
  }

  return true;
}

function requireIsoDate(value, location) {
  if (!requireString(value, location)) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    fail(location, "YYYY-MM-DD 形式が必要です");
    return false;
  }

  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== value) {
    fail(location, "実在する日付が必要です");
    return false;
  }

  return true;
}

function requireVerificationDate(value, location) {
  if (!requireIsoDate(value, location)) return;
  if (value > todayInTokyo) fail(location, "未来の日付は確認日にできません");
}

function requireArray(value, location) {
  if (!Array.isArray(value)) {
    fail(location, "配列が必要です");
    return [];
  }
  return value;
}

function findDuplicates(values) {
  const seen = new Set();
  const duplicates = new Set();
  for (const value of values) {
    if (seen.has(value)) duplicates.add(value);
    seen.add(value);
  }
  return [...duplicates];
}

function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(fullPath) : [fullPath];
  });
}

let data;
const dataModule = new URL("../src/data/site.ts", import.meta.url);

try {
  data = await import(dataModule.href);
} catch (error) {
  const path = fileURLToPath(dataModule);
  console.error(`\nコンテンツデータを読み込めませんでした: ${path}`);
  console.error("この検証は TypeScript の型除去に対応した Node.js 24 以上で実行してください。");
  console.error(error);
  process.exit(1);
}

const sourceRefs = requireArray(data.sourceRefs, "sourceRefs");
const datedFacts = requireArray(data.datedFacts, "datedFacts");
const events = requireArray(data.events, "events");
const departments = requireArray(data.departments, "departments");

sourceRefs.forEach((source, index) => {
  const at = `sourceRefs[${index}]`;
  if (!source || typeof source !== "object") {
    fail(at, "オブジェクトが必要です");
    return;
  }
  requireString(source.id, `${at}.id`);
  requireString(source.label, `${at}.label`);
  requireString(source.publisher, `${at}.publisher`);
  requireAbsoluteHttpUrl(source.href, `${at}.href`);
  requireVerificationDate(source.verifiedAt, `${at}.verifiedAt`);
  if (source.note !== undefined) requireString(source.note, `${at}.note`);
});

for (const duplicate of findDuplicates(sourceRefs.map((source) => source?.id).filter(Boolean))) {
  fail("sourceRefs", `id が重複しています: ${duplicate}`);
}

const sourceIds = new Set(sourceRefs.map((source) => source?.id).filter(Boolean));
datedFacts.forEach((fact, index) => {
  const at = `datedFacts[${index}]`;
  if (!fact || typeof fact !== "object") {
    fail(at, "オブジェクトが必要です");
    return;
  }
  requireString(fact.label, `${at}.label`);
  requireString(fact.value, `${at}.value`);
  requireString(fact.asOf, `${at}.asOf`);
  requireString(fact.sourceId, `${at}.sourceId`);
  if (isNonEmptyString(fact.sourceId) && !sourceIds.has(fact.sourceId)) {
    fail(`${at}.sourceId`, `sourceRefs に存在しない id です: ${fact.sourceId}`);
  }
  if (/[0-9０-９]/u.test(String(fact.value ?? ""))) {
    requireString(fact.detail, `${at}.detail（数値の条件・範囲）`);
  }
});

events.forEach((event, index) => {
  const at = `events[${index}]`;
  if (!event || typeof event !== "object") {
    fail(at, "オブジェクトが必要です");
    return;
  }
  requireString(event.title, `${at}.title`);
  requireIsoDate(event.date, `${at}.date`);
  requireAbsoluteHttpUrl(event.sourceUrl, `${at}.sourceUrl`);
  requireVerificationDate(event.verifiedAt, `${at}.verifiedAt`);
  if (event.time !== undefined) requireString(event.time, `${at}.time`);
  if (event.audience !== undefined) requireString(event.audience, `${at}.audience`);
  if (event.note !== undefined) requireString(event.note, `${at}.note`);
});

for (const duplicate of findDuplicates(events.map((event) => `${event?.date ?? ""}\u0000${event?.title ?? ""}`))) {
  const [date, title] = duplicate.split("\u0000");
  fail("events", `同じ日付・名称の行が重複しています: ${date} ${title}`);
}

const departmentStringFields = [
  "slug",
  "name",
  "englishName",
  "tagline",
  "summary",
  "commitment",
  "imageAlt",
];
const departmentArrayFields = ["fit", "majors", "practicals", "qualifications", "careers"];

departments.forEach((department, index) => {
  const at = `departments[${index}]`;
  if (!department || typeof department !== "object") {
    fail(at, "オブジェクトが必要です");
    return;
  }

  departmentStringFields.forEach((field) => requireString(department[field], `${at}.${field}`));
  departmentArrayFields.forEach((field) => requireStringArray(department[field], `${at}.${field}`));
  if (isNonEmptyString(department.slug) && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(department.slug)) {
    fail(`${at}.slug`, "小文字英数字とハイフンだけで指定してください");
  }
  requireAbsoluteHttpUrl(department.sourceUrl, `${at}.sourceUrl`);
  requireVerificationDate(department.verifiedAt, `${at}.verifiedAt`);
  if (requireString(department.image, `${at}.image`)) {
    if (!department.image.startsWith("/") || department.image.startsWith("//")) {
      fail(`${at}.image`, "URLヘルパーで /HP を付けられるルート相対ローカルパスが必要です");
    } else {
      const publicPath = department.image.startsWith("/HP/")
        ? department.image.slice("/HP".length)
        : department.image;
      const assetPath = path.resolve(fileURLToPath(new URL("../public/", import.meta.url)), `.${publicPath}`);
      if (!existsSync(assetPath)) fail(`${at}.image`, `public 内にファイルがありません: ${publicPath}`);
    }
  }
});

for (const duplicate of findDuplicates(departments.map((department) => department?.slug).filter(Boolean))) {
  fail("departments", `slug が重複しています: ${duplicate}`);
}

if (departments.length !== 3) {
  fail("departments", `3学科である必要があります（現在 ${departments.length} 学科）`);
}

const majorCount = departments.reduce(
  (total, department) => total + (Array.isArray(department?.majors) ? department.majors.length : 0),
  0,
);
if (majorCount !== 13) {
  fail("departments[].majors", `合計13専攻である必要があります（現在 ${majorCount} 専攻）`);
}

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const mediaRoot = path.join(projectRoot, "public", "media");
const ledgerPath = path.join(projectRoot, "CONTENT-SOURCES.md");
if (!existsSync(ledgerPath)) {
  fail("CONTENT-SOURCES.md", "画像利用台帳がありません");
} else if (existsSync(mediaRoot)) {
  const ledger = readFileSync(ledgerPath, "utf8");
  const mediaFiles = listFiles(mediaRoot).filter((file) => /\.(?:avif|jpe?g|png|webp)$/iu.test(file));
  for (const file of mediaFiles) {
    const relative = path.relative(projectRoot, file).split(path.sep).join("/");
    if (!ledger.includes(`\`${relative}\``)) {
      fail("CONTENT-SOURCES.md", `画像利用台帳に登録されていません: ${relative}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`\nコンテンツ検証で ${errors.length} 件の問題が見つかりました。`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(
  `コンテンツ検証に合格しました（出典 ${sourceRefs.length} 件、数値情報 ${datedFacts.length} 件、行事 ${events.length} 件、${departments.length} 学科・${majorCount} 専攻）。`,
);
