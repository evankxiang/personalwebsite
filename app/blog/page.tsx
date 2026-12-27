import Link from "next/link";
import { title, description } from "./post";

export const metadata = { title: "blog · ekx" };

export default function Blog() {
  return (
    <section className="blog">
      <h1>blog</h1>
      <p>
        i keep drafts here while i’m thinking things through. some might make
        it to LessWrong or <a href="https://substack.com/@evanxiang">Substack ↗</a>.
      </p>
      <article className="blog-entry">
        <span className="draft-label">draft</span>
        <h2><Link href="/blog/exploit-or-explore">{title}</Link></h2>
        <p>{description}</p>
      </article>
    </section>
  );
}
