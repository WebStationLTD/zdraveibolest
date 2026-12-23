import { fetchAPI } from "./api";
import { cache } from "react";
import { WP_CACHE_TTL, WP_TAGS } from "../lib/wp-cache";

/**
 * Get all pages
 * @returns {Promise<Array>} - List of pages
 */
export const getPages = cache(async () => {
  return await fetchAPI("pages", {
    next: { revalidate: WP_CACHE_TTL, tags: [WP_TAGS.pages] },
  });
});

/**
 * Get page by slug
 * @param {string} slug - Page slug
 * @returns {Promise<Object|null>} - Page data
 */
export const getPageBySlug = cache(async (slug) => {
  return await fetchAPI(`pages?slug=${slug}`, {
    next: { revalidate: WP_CACHE_TTL, tags: [WP_TAGS.pages] },
  });
});
