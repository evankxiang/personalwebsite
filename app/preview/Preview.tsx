"use client";

import { useEffect, useState } from "react";
import Article from "../blog/Article";
import { curl } from "../blog/markdown";

type Draft = { title: string; draft: boolean; body: string };

// Passage shows this page beside the text and sends it the draft as it is typed.
// The draft goes straight from the app to this window and is never uploaded.
export default function Preview() {
  const [post, setPost] = useState<Draft | null>(null);

  useEffect(() => {
    const app = window.parent;
    if (app === window) return;
    const receive = (event: MessageEvent) => {
      if (event.source === app && event.data?.type === "draft") setPost(event.data.post);
    };
    const stay = (event: MouseEvent) => {
      const link = (event.target as Element).closest("a");
      if (link && !link.getAttribute("href")?.startsWith("#")) event.preventDefault();
    };
    window.addEventListener("message", receive);
    document.addEventListener("click", stay, true);
    app.postMessage({ type: "preview-ready" }, "*");
    return () => {
      window.removeEventListener("message", receive);
      document.removeEventListener("click", stay, true);
    };
  }, []);

  if (!post) return <p className="blog">drafts from Passage show up here.</p>;
  return <Article title={curl(post.title)} draft={post.draft} body={post.body} />;
}
