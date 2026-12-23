import type { APIRoute } from "astro";
import { getExplorerPosts } from "../lib/posts";

export const GET: APIRoute = async () => {
  const posts = await getExplorerPosts();
  const payload = posts.map((post) => ({
    title: post.title,
    slug: post.slug,
    primaryTag: post.primaryTag,
    tags: post.tags,
    dateLabel: post.dateLabel,
    readTimeMinutes: post.readTimeMinutes
  }));

  return new Response(JSON.stringify(payload), {
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    }
  });
};
