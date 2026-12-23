// Time-based fallback covers temporary webhook outages. WordPress events refresh sooner.
export const WP_CACHE_TTL = 3600;

export const WP_TAGS = {
  posts: "wp:posts",
  categories: "wp:categories",
  navigation: "wp:navigation",
  tags: "wp:tags",
  members: "wp:members",
  contacts: "wp:contacts",
  services: "wp:services",
  pages: "wp:pages",
  sitemap: "wp:sitemap",
  assets: "wp:assets",
};

function normalizeSlug(slug) {
  let decoded = String(slug);
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // WordPress stores some legacy slugs with literal percent characters.
  }
  return encodeURIComponent(decoded).replace(/[!'()*]/g, (char) =>
    "%" + char.charCodeAt(0).toString(16).toUpperCase()
  );
}

export function postCacheTag(slug) {
  return `wp:post:${normalizeSlug(slug)}`;
}

export function memberCacheTag(slug) {
  return `wp:member:${normalizeSlug(slug)}`;
}
