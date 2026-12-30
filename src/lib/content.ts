import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";

const ROOT = join(process.cwd(), "content");

export const STATUSES = ["Proposed", "Researching", "Building", "Experimenting", "Writing", "Published"] as const;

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
  preprint?: string;
  journal?: string;
  video?: string;
  timeline: { date: string; text: string }[];
  html: string;
  /** The headings of a long page, for its list of contents. */
  contents: { id: string; text: string }[];
  minutes: number;
};

export type Paper = { slug: string; title: string; date: string; investigation?: string; pdf: string; doi?: string; html: string };

type Fields = Record<string, unknown>;

const plain = (html: string) => html.replace(/<[^>]+>/g, "");
const toId = (text: string) => plain(text).toLowerCase().replace(/&[^;]+;|[^a-z0-9 ]/g, "").trim().replace(/ +/g, "-");

/** A drawing is kept in two widths, so its words stay readable on a phone. */
function drawing(name: string, alt: string, caption: string | null | undefined): string {
  const svg = (size: string) => readFileSync(join(ROOT, "figures", `${name}.${size}.svg`), "utf8");
  return `<figure><div role="img" aria-label="${alt}"><div class="wide">${svg("wide")}</div><div class="narrow">${svg("narrow")}</div></div>${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>\n`;
}

const minutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 220));

/** Markdown, plus drawings written as ![what it shows](figure:name "caption") on a line of their own. */
function render(content: string) {
  const contents: { id: string; text: string }[] = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const id = toId(html);
        if (depth === 2) contents.push({ id, text: plain(html) });
        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
      paragraph({ tokens }) {
        const only = tokens.length === 1 && tokens[0].type === "image" ? (tokens[0] as Tokens.Image) : undefined;
        if (only?.href.startsWith("figure:")) return drawing(only.href.slice(7), only.text, only.title);
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      },
      code({ text }) {
        const safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return `<pre tabindex="0" role="group" aria-label="Commands"><code>${safe}</code></pre>\n`;
      },
      table({ header, rows }) {
        const cells = (row: Tokens.TableCell[], tag: string) =>
          `<tr>${row.map((cell) => (cell.text ? `<${tag}>${this.parser.parseInline(cell.tokens)}</${tag}>` : "<td></td>")).join("")}</tr>`;
        return `<div class="table" tabindex="0" role="group" aria-label="Table"><table><thead>${cells(header, "th")}</thead><tbody>${rows.map((row) => cells(row, "td")).join("")}</tbody></table></div>\n`;
      },
    },
  });
  // Each part of a page is wrapped on its own, so a phone can fold it.
  const html = content
    .split(/^(?=## )/m)
    .map((part) => {
      const made = marked.parse(part, { async: false });
      const end = made.indexOf("</h2>\n") + 6;
      if (!part.startsWith("## ")) return made;
      return `<section class="part" data-minutes="${minutes(part)}">${made.slice(0, end)}<div class="part-body" id="part-${contents.length}">${made.slice(end)}</div></section>\n`;
    })
    .join("");
  return { html, contents, minutes: minutes(content) };
}

function read(folder: string) {
  return readdirSync(join(ROOT, folder))
    .filter((name) => name.endsWith(".md"))
    .map((name) => {
      const file = `content/${folder}/${name}`;
      const { data, content } = matter(readFileSync(join(ROOT, folder, name), "utf8"));
      return { file, slug: name.replace(/\.md$/, ""), data: data as Fields, ...render(content) };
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

function doi(file: string, value: string): string {
  if (!/^10\.\d{4,}\/\S+$/.test(value)) throw new Error(`${file}: write "doi" like 10.5281/zenodo.123`);
  return value;
}

export function investigations(): Investigation[] {
  return read("investigations")
    .map(({ file, slug, data, html, contents, minutes }) => ({
      slug,
      number: text(file, data, "number"),
      title: text(file, data, "title"),
      status: oneOf(file, data, "status", STATUSES),
      question: text(file, data, "question"),
      summary: text(file, data, "summary"),
      code: link(file, data, "code"),
      paper: link(file, data, "paper"),
      preprint: link(file, data, "preprint"),
      journal: link(file, data, "journal"),
      video: link(file, data, "video"),
      timeline: ((data.timeline as Fields[] | undefined) ?? []).map((item) => ({ date: day(file, item.date), text: text(file, item, "text") })),
      html,
      contents,
      minutes,
    }))
    .sort((a, b) => a.number.localeCompare(b.number));
}

export function papers(): Paper[] {
  return read("papers")
    .map(({ file, slug, data, html }) => ({
      slug,
      title: text(file, data, "title"),
      date: day(file, data.date),
      investigation: data.investigation === undefined ? undefined : text(file, data, "investigation"),
      pdf: link(file, data, "pdf") ?? text(file, data, "pdf"),
      doi: data.doi === undefined ? undefined : doi(file, text(file, data, "doi")),
      html,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** The project with the latest paper. */
export function newest(): Investigation {
  const items = investigations();
  return items.find((item) => item.number === papers()[0]?.investigation) ?? items.at(-1)!;
}

export const longDate = (date: string) =>
  new Date(`${date}T00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
