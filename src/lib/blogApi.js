const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

function buildUrl(path, params) {
  const url = new URL(path, supabaseUrl);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return url.toString();
}

async function request(path, params) {
  if (!isSupabaseConfigured) return [];

  const response = await fetch(buildUrl(path, params), {
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Supabase request failed: ${response.status}`);
  }

  return response.json();
}

export async function fetchPublishedPosts() {
  return request("/rest/v1/blog_posts", {
    select: "id,slug,title,description,content,category,author,published_at,updated_at",
    published: "eq.true",
    order: "published_at.desc",
  });
}

export async function fetchPublishedPost(slug) {
  const posts = await request("/rest/v1/blog_posts", {
    select: "id,slug,title,description,content,category,author,published_at,updated_at",
    published: "eq.true",
    slug: `eq.${slug}`,
    limit: "1",
  });

  return posts[0] || null;
}
