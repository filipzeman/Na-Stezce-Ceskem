import { getSupabase } from "./supabase";
import { slugFromPostTitle } from "../utils/slugify";

import type { Post } from "../types/post";

export async function getPublishedPosts() {
  const { data, error } = await getSupabase()
    .from("posts")
    .select("*")
    .eq("is_published", true)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    throw error;
  }

  const posts = (data ?? []) as Post[];
  const used = new Set(["offline-pruvodce", ...posts.flatMap((post) => post.slug?.trim() || [])]);

  return posts.map((post) => {
    if (post.slug?.trim()) return post;

    const base = slugFromPostTitle(post.title) || "clanek";
    let slug = base;
    for (let suffix = 2; used.has(slug); suffix++) slug = `${base}-${suffix}`;
    used.add(slug);
    return { ...post, slug };
  });
}

export async function getPostBySlug(slug: string) {
  const { data, error } = await getSupabase()
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (!error) return data as Post;
  if (error.code !== "PGRST116") return null;
  // Older published rows may not yet have a stored slug.
  return (await getPublishedPosts()).find((post) => post.slug === slug) ?? null;
}
