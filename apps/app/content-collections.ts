import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import { rehypeCode, rehypeToc, remarkGfm } from "fumadocs-core/mdx-plugins";
import { z } from "zod";

const authors = defineCollection({
  name: "authors",
  directory: "src/content/authors",
  include: "*.json",
  parser: "json",
  schema: z.object({
    name: z.string(),
    avatar: z.string(),
    role: z.string(),
    company: z.string(),
    handles: z
      .object({
        x: z.string().optional(),
        linkedin: z.string().optional(),
        github: z.string().optional(),
        instagram: z.string().optional(),
        bluesky: z.string().optional(),
      })
      .optional(),
  }),
});

const posts = defineCollection({
  name: "posts",
  directory: "src/content/posts",
  include: "**/*.mdx",
  schema: z.object({
    title: z.string().min(1).max(100),
    summery: z.string().min(1).max(200),
    publishedAt: z.string().date(),
    coverImage: z.object({
      url: z.string(),
      width: z.number(),
      height: z.number(),
    }),
    authors: z.array(z.string()).min(1),
    isDraft: z.boolean(),
  }),
  transform: async (document, context) => {
    const mdx = await compileMDX(context, document, {
      rehypePlugins: [rehypeCode, rehypeToc],
      remarkPlugins: [remarkGfm],
    });
    const authorsList = context
      .documents(authors)
      .filter((author) => document.authors.includes(author._meta.path));
    return {
      ...document,
      mdx,
      authors: authorsList,
    };
  },
});

const pages = defineCollection({
  name: "pages",
  directory: "src/content/pages",
  include: "**/*.mdx",
  schema: z.object({
    title: z.string().min(1).max(100),
    lastUpdatedAt: z.string().date(),
  }),
  transform: async (document, context) => {
    const mdx = await compileMDX(context, document, {
      rehypePlugins: [rehypeCode, rehypeToc],
      remarkPlugins: [remarkGfm],
    });
    return {
      ...document,
      mdx,
    };
  },
});

export default defineConfig({
  collections: [authors, posts, pages],
});
