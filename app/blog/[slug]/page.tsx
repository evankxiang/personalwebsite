import { notFound } from "next/navigation";
import Article from "../Article";
import { getPosts } from "../posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const pages = getPosts().map(({ slug }) => ({ slug }));
  return pages.length ? pages : [{ slug: "none" }]; // the GitHub Pages build fails on an empty list
}

async function find({ params }: Props) {
  const { slug } = await params;
  return getPosts().find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const { title, description } = await find(props);
  return {
    title: title + " · ekx",
    description,
    openGraph: { title, description, type: "article" },
    twitter: { card: "summary", title, description },
  };
}

export default async function PostPage(props: Props) {
  return <Article {...await find(props)} />;
}
