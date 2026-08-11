import { supabase } from "./supabaseClient";
import { mockPosts } from "./mockData";

export async function getPosts() {
  if (!supabase) return mockPosts;

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return mockPosts;
  return data;
}

export async function getPostById(id) {
  if (supabase) {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .single();

    if (!error && data) return data;
  }

  return mockPosts.find((post) => post.id === id) ?? null;
}
