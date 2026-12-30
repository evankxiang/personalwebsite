import Link from "next/link";
import { getPosts } from "./posts";

export const metadata = { title: "blog · ekx" };

export default function Blog() {
  return (
    <section className="blog">
      <h1>blog</h1>
      <p>
        i keep drafts here while i’m thinking things through. some might make
        it to LessWrong or <a href="https://substack.com/@evanxiang">Substack ↗</a>.
      </p>
      {getPosts().map(({ slug, title, description, draft }) => (
        <article key={slug} className="blog-entry">
          {draft && <span className="draft-label">draft</span>}
          <h2><Link href={`/blog/${slug}`}>{title}</Link></h2>
          {description && <p>{description}</p>}
        </article>
      ))}
    </section>
  );
}
