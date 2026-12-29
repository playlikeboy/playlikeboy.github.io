import fs from "fs";
import matter from "gray-matter";
import path from "path";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import type { DiagramName } from "@/components/fix-diagram";

export type PostMeta = {
  title: string;
  /** Day the post first went up, here or on Dev.to. Never backdated. */
  publishedAt: string;
  summary: string;
  topics: string[];
  image?: string;
  /** Dev.to address, for posts that appeared there first. */
  source?: string;
  /** Pull request the post is about, and the day it was merged. */
  pr?: string;
  mergedAt?: string;
  diagram?: DiagramName;
};

function getMDXFiles(dir: string) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

type HastNode = { type: string; tagName?: string; properties?: Record<string, unknown>; children?: HastNode[] };

/** Code blocks scroll sideways on phones, so the keyboard has to reach them. */
function focusableCode() {
  const walk = (node: HastNode) => {
    if (node.tagName === "pre") node.properties = { ...node.properties, tabIndex: 0 };
    node.children?.forEach(walk);
  };
  return (tree: unknown) => walk(tree as HastNode);
}

export async function markdownToHTML(markdown: string) {
  const p = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypePrettyCode, {
      // https://rehype-pretty.pages.dev/#usage
      theme: {
        light: "github-light-high-contrast",
        dark: "github-dark-default",
      },
      keepBackground: false,
    })
    .use(focusableCode)
    .use(rehypeStringify)
    .process(markdown);

  return p.toString();
}

export async function getPost(slug: string) {
  const filePath = path.join("content", `${slug}.mdx`);
  let source = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data: metadata } = matter(source);
  const content = await markdownToHTML(rawContent);
  return {
    source: content,
    metadata: metadata as PostMeta,
    minutes: Math.max(1, Math.round(rawContent.split(/\s+/).length / 220)),
    slug,
  };
}

/** Front matter only, newest first, without rendering any Markdown. */
export function getPostIndex() {
  const dir = path.join(process.cwd(), "content");
  return getMDXFiles(dir)
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf-8"));
      return { slug: path.basename(file, ".mdx"), minutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)), ...(data as PostMeta) };
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || (b.mergedAt ?? "").localeCompare(a.mergedAt ?? "") || a.title.localeCompare(b.title));
}
export type PostEntry = ReturnType<typeof getPostIndex>[number];

/** Slug and title only, for the command palette. */
export const getPostTitles = () => getPostIndex().map(({ slug, title }) => ({ slug, title }));
