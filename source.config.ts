import { rehypeCodeDefaultOptions } from "fumadocs-core/mdx-plugins";
import { defineCollections, defineConfig } from "fumadocs-mdx/config";
import { z } from "zod/v4";

export const blog = defineCollections({
  type: "doc",
  dir: "content/blog",
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    lastModified: z.coerce.date().optional(),
    authors: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
  postprocess: {
    includeProcessedMarkdown: true,
  },
});

export const pages = defineCollections({
  type: "doc",
  dir: "content/pages",
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    cover: z.string().optional(),
    // Shown under the title of legal pages, for example "3 May 2026".
    updated: z.string().optional(),
    draft: z.boolean().default(false),
  }),
  postprocess: {
    includeProcessedMarkdown: true,
  },
});

// Keeps the company name on one line in MDX body text, the same as the
// hand-set &nbsp; in page heroes. Code stays as written.
interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  children?: HastNode[];
}

const COMPANY_NAME = /\bA Major\b/g;

function keepNameTogether(node: HastNode, inCode: boolean) {
  if (node.type === "text" && !inCode && node.value) {
    node.value = node.value.replace(COMPANY_NAME, "A\u00a0Major");
  }
  const code =
    inCode ||
    (node.type === "element" &&
      (node.tagName === "code" || node.tagName === "pre"));
  for (const child of node.children ?? []) {
    keepNameTogether(child, code);
  }
}

function rehypeKeepCompanyName() {
  return (tree: HastNode) => keepNameTogether(tree, false);
}

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      ...rehypeCodeDefaultOptions,
      // Lets the MDX `code` component tell fenced blocks from inline code,
      // and gives code block headers their language label.
      addLanguageClass: true,
    },
    rehypePlugins: (plugins) => [...plugins, rehypeKeepCompanyName],
  },
});
