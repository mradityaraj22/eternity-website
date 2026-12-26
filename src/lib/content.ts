import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const ROOT = join(process.cwd(), "content");

export const STATUSES = ["Proposed", "Researching", "Building", "Experimenting", "Writing", "Published"] as const;
export const LOG_KINDS = ["Update", "Failure", "Changed idea", "Result"] as const;

export type Status = (typeof STATUSES)[number];

export type Investigation = {
  slug: string;
  number: string;
  title: string;
  status: Status;
  question: string;
  summary: string;
  code?: string;
  paper?: string;
  video?: string;
  timeline: { date: string; text: string }[];
  html: string;
};

export type LogEntry = { slug: string; title: string; date: string; kind: string; investigation?: string; html: string };
export type Paper = { slug: string; title: string; date: string; investigation?: string; pdf: string; html: string };

type Fields = Record<string, unknown>;

function read(folder: string) {
  return readdirSync(join(ROOT, folder))
    .filter((name) => name.endsWith(".md"))
    .map((name) => {
      const file = `content/${folder}/${name}`;
      const { data, content } = matter(readFileSync(join(ROOT, folder, name), "utf8"));
      return { file, slug: name.replace(/\.md$/, ""), data: data as Fields, html: marked.parse(content, { async: false }) };
    });
}

function text(file: string, data: Fields, key: string): string {
  const value = data[key];
  if (typeof value !== "string" || !value.trim()) throw new Error(`${file}: "${key}" is missing or is not text`);
  return value;
}

function oneOf<T extends string>(file: string, data: Fields, key: string, allowed: readonly T[]): T {
  const value = text(file, data, key) as T;
  if (!allowed.includes(value)) throw new Error(`${file}: "${key}" must be one of: ${allowed.join(", ")}`);
  return value;
}

function day(file: string, value: unknown): string {
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.getTime())) throw new Error(`${file}: write dates like 2027-01-31`);
  return date.toISOString().slice(0, 10);
}

/** A link is optional, but once written it must point at something real. */
function link(file: string, data: Fields, key: string): string | undefined {
  if (data[key] === undefined) return undefined;
  const value = text(file, data, key);
  if (value.startsWith("/")) {
    if (!existsSync(join(process.cwd(), "public", value))) throw new Error(`${file}: "${key}" points to public${value}, which does not exist`);
  } else if (!value.startsWith("https://")) {
    throw new Error(`${file}: "${key}" must start with https:// or /`);
  }
  return value;
}

export function investigations(): Investigation[] {
  return read("investigations")
    .map(({ file, slug, data, html }) => ({
      slug,
      number: text(file, data, "number"),
      title: text(file, data, "title"),
      status: oneOf(file, data, "status", STATUSES),
      question: text(file, data, "question"),
      summary: text(file, data, "summary"),
      code: link(file, data, "code"),
      paper: link(file, data, "paper"),
      video: link(file, data, "video"),
      timeline: ((data.timeline as Fields[] | undefined) ?? []).map((item) => ({ date: day(file, item.date), text: text(file, item, "text") })),
      html,
    }))
    .sort((a, b) => a.number.localeCompare(b.number));
}

export function logEntries(): LogEntry[] {
  return read("log")
    .map(({ file, slug, data, html }) => ({
      slug,
      title: text(file, data, "title"),
      date: day(file, data.date),
      kind: oneOf(file, data, "kind", LOG_KINDS),
      investigation: data.investigation === undefined ? undefined : text(file, data, "investigation"),
      html,
    }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

export function papers(): Paper[] {
  return read("papers")
    .map(({ file, slug, data, html }) => ({
      slug,
      title: text(file, data, "title"),
      date: day(file, data.date),
      investigation: data.investigation === undefined ? undefined : text(file, data, "investigation"),
      pdf: link(file, data, "pdf") ?? text(file, data, "pdf"),
      html,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const longDate = (date: string) =>
  new Date(`${date}T00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
