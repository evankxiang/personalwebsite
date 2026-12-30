import { Fragment, type ReactNode } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import type { Blockquote, FootnoteDefinition, Node, PhrasingContent, Root, RootContent, Text } from "mdast";
import { toJsxRuntime, type Components } from "hast-util-to-jsx-runtime";
import { toHast } from "mdast-util-to-hast";
import { toString } from "mdast-util-to-string";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkSmartypants from "remark-smartypants";
import { unified, type Processor } from "unified";
import { SKIP, visit } from "unist-util-visit";
import Footnote from "./Footnote";

const curlQuotes = [remarkSmartypants, { dashes: false, ellipses: false, backticks: false }] as const;

const parser = unified()
  .use(remarkParse)
  .use(plainText)
  .use(remarkGfm, { singleTilde: false })
  .use(remarkBreaks) // a new line in the text is a new line on the page
  .use(...curlQuotes)
  .use(() => apostrophes);

// Indenting a paragraph does not turn it into code, and HTML shows as it was typed.
function plainText(this: Processor) {
  const data = this.data() as { micromarkExtensions?: object[] };
  (data.micromarkExtensions ??= []).push({ disable: { null: ["codeIndented", "htmlFlow", "htmlText"] } });
}

// ’tis and ’90s start with an apostrophe, not an opening quote.
function apostrophes(tree: Root) {
  visit(tree, "text", node => {
    node.value = node.value.replace(/‘(?=(?:tis|twas|til|cause|em|\d0s)\b)/gi, "’");
  });
}

const element = (hName: string, children: Node[], hProperties = {}) =>
  ({ type: `our-${hName}`, data: { hName, hProperties }, children }) as unknown as RootContent;

// Curly quotes for text that is not Markdown, such as a title.
export function curl(value: string) {
  const tree: Root = { type: "root", children: [{ type: "paragraph", children: [{ type: "text", value }] }] };
  return toString(unified().use(...curlQuotes).use(() => apostrophes).runSync(tree));
}

export function renderMarkdown(source: string): { content: ReactNode; notes: ReactNode[] } {
  const tree = parser.runSync(parser.parse(source)) as Root;

  visit(tree, "heading", node => { if (node.depth === 1) node.depth = 2; }); // the title is the only h1
  visit(tree, "text", superscripts);
  visit(tree, "blockquote", (node, index, parent) => {
    parent!.children[index!] = quotation(node);
    return [SKIP, index! + 1];
  });

  const definitions = new Map<string, FootnoteDefinition>();
  visit(tree, "footnoteDefinition", (node, index, parent) => {
    if (!definitions.has(node.identifier)) definitions.set(node.identifier, node);
    parent!.children.splice(index!, 1);
    return [SKIP, index!];
  });
  const order: string[] = [];
  visit(tree, "footnoteReference", (node, index, parent) => {
    if (!order.includes(node.identifier)) order.push(node.identifier);
    parent!.children[index!] = element("footnote", [], { number: order.indexOf(node.identifier) + 1 });
  });

  const notes = order.map(id => toReact([element("note", oneParagraph(definitions.get(id)!))], { note: Fragment } as Components));
  const footnote = ({ number }: { number: number }) => <Footnote number={number} text={notes[number - 1]} />;
  return { content: toReact(tree.children, { footnote } as Components), notes };
}

function toReact(children: Node[], components?: Components) {
  const root = { type: "root", children } as Root;
  return toJsxRuntime(toHast(root), { Fragment, jsx, jsxs, components });
}

// 10^172^
function superscripts(node: Text, index: number | undefined, parent: unknown): [typeof SKIP, number] | undefined {
  const parts = node.value.split(/\^([^\s^[\]]+)\^/);
  if (parts.length === 1) return;
  const pieces = parts.map((value, i) => {
    const text: Text = { type: "text", value };
    return i % 2 ? element("sup", [text]) : text;
  });
  (parent as { children: Node[] }).children.splice(index!, 1, ...pieces);
  return [SKIP, index! + pieces.length];
}

// A last line that starts with a dash says who is being quoted.
function quotation(quote: Blockquote) {
  const source = attribution(quote);
  const [only] = quote.children;
  const words = quote.children.length === 1 && only.type === "paragraph" ? element("blockquote", only.children) : quote;
  return element("figure", source ? [words, element("figcaption", source)] : [words]);
}

function attribution(quote: Blockquote): PhrasingContent[] | null {
  const last = quote.children.at(-1);
  const dash: Text = { type: "text", value: "— " };
  if (last?.type === "list" && last.children.length === 1 && quote.children.length > 1) {
    const [name] = last.children[0].children;
    if (name?.type !== "paragraph") return null;
    quote.children.pop();
    return [dash, ...name.children];
  }
  if (last?.type !== "paragraph") return null;
  const from = last.children.findLastIndex(node => node.type === "break") + 1;
  const first = last.children[from];
  if (first?.type !== "text" || !/^(—|–|--?)\s/.test(first.value)) return null;
  if (!from && quote.children.length === 1) return null;
  first.value = first.value.replace(/^\S+\s+/, "");
  const line = last.children.splice(from);
  if (from) last.children.pop(); // the line break before it
  else quote.children.pop();
  return [dash, ...line];
}

// Notes sit inside a sentence, so they cannot hold separate blocks.
function oneParagraph(note: FootnoteDefinition): PhrasingContent[] {
  return note.children.flatMap((block, i): PhrasingContent[] => [
    ...(i ? [{ type: "break" }, { type: "break" }] as PhrasingContent[] : []),
    ...(block.type === "paragraph" ? block.children : [{ type: "text", value: toString(block) } as Text]),
  ]);
}
