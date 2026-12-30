import Link from "next/link";
import { renderMarkdown } from "./markdown";

export default function Article({ title, draft, body }: { title: string; draft: boolean; body: string }) {
  const { content, notes } = renderMarkdown(body);
  return (
    <article className="blog essay">
      <header>
        {draft && <span className="draft-label">draft</span>}
        <h1>{title}</h1>
      </header>
      {content}
      <footer>
        {notes.length > 0 && (
          <ol aria-label="Footnotes">
            {notes.map((note, i) => (
              <li key={i} id={`note-${i + 1}`}>
                {note} <a href={`#ref-${i + 1}`} aria-label={`Back to footnote ${i + 1} in the essay`}>↩</a>
              </li>
            ))}
          </ol>
        )}
        <Link href="/blog">← blog</Link>
      </footer>
    </article>
  );
}
