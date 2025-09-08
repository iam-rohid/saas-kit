import type { MetadataRoute } from "next";
import { allPages, allPosts } from "content-collections";

const BASE_URL = "https://postmind.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = allPages.map(
    (page) =>
      ({
        url: BASE_URL + `/${page._meta.path}`,
        lastModified: new Date(),
      }) satisfies MetadataRoute.Sitemap[number],
  );
  const posts = allPosts.map(
    (page) =>
      ({
        url: BASE_URL + `/blog/${page._meta.path}`,
        lastModified: new Date(),
      }) satisfies MetadataRoute.Sitemap[number],
  );

  return [
    { url: BASE_URL, lastModified: new Date() },
    ...pages,
    ...posts,
  ];
}
