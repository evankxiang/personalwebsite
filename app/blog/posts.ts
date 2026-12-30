import fs from "node:fs";
import path from "node:path";
import { curl } from "./markdown";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  draft: boolean;
  body: string;
};

// Each post is content/blog/<slug>.md. Passage writes these; content/blog/README.md describes the format.
const folder = path.join(process.cwd(), "content/blog");

export function getPosts(): Post[] {
  return fs.readdirSync(folder)
    .filter(file => file.endsWith(".md") && file !== "README.md")
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

function readPost(file: string): Post {
  const text = fs.readFileSync(path.join(folder, file), "utf8").replace(/\r\n/g, "\n");
  const parts = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!parts) throw new Error(`content/blog/${file} needs a title between two --- lines at the top`);
  const meta = Object.fromEntries(parts[1].split("\n").filter(Boolean).map(line => {
    const at = line.indexOf(":");
    return [line.slice(0, at).trim(), value(line.slice(at + 1).trim())];
  }));
  if (!meta.title) throw new Error(`content/blog/${file} has no title`);
  return {
    slug: file.slice(0, -".md".length),
    title: curl(String(meta.title)),
    description: curl(String(meta.description ?? "")),
    date: String(meta.date ?? ""),
    draft: meta.draft === true,
    body: parts[2],
  };
}

function value(raw: string) {
  try { return JSON.parse(raw); } catch { return raw; }
}
