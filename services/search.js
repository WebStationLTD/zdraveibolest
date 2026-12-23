import { fetchAPI } from "./api";
import {
  isMigratedStudySlug,
  isPublicClinicalStudy,
  LEGACY_STUDY_CATEGORY_ID,
} from "../lib/clinical-study-routing";

export function emptySearchResults() {
  return { posts: [], pages: [], categories: [], studies: [] };
}

/**
 * Search across all content types
 * @param {string} query - Search query
 * @returns {Promise<Object>} - Search results grouped by type
 */
export async function searchContent(query) {
  if (!query || query.trim().length < 2) {
    return emptySearchResults();
  }

  try {
    // Search in parallel
    const search = encodeURIComponent(query.trim());
    const [posts, pages, categories, studies] = await Promise.all([
      fetchAPI(`posts?search=${search}&categories_exclude=${LEGACY_STUDY_CATEGORY_ID}&per_page=10&_fields=id,slug,title,excerpt`),
      fetchAPI(`pages?search=${search}&per_page=3&_fields=id,slug,title,excerpt`),
      fetchAPI(`categories?search=${search}&exclude=${LEGACY_STUDY_CATEGORY_ID}&per_page=5&_fields=id,slug,name,description`),
      fetchAPI(`clinical-studies?search=${search}&status=publish&per_page=10&_fields=id,slug,status,title,excerpt`),
    ]);

    // Filter out uncategorized
    const filteredCategories = (categories || []).filter(cat => cat.slug !== 'uncategorized');

    return {
      posts: (posts || []).filter(post => !isMigratedStudySlug(post.slug)),
      pages: pages || [],
      categories: filteredCategories,
      studies: (studies || []).filter(isPublicClinicalStudy),
    };
  } catch (error) {
    console.error('Search error:', error);
    return emptySearchResults();
  }
}

/**
 * Get total results count
 * @param {Object} results - Search results object
 * @returns {number} - Total count
 */
export function getTotalResultsCount(results) {
  return (results.posts?.length || 0) + 
         (results.pages?.length || 0) + 
         (results.categories?.length || 0) +
         (results.studies?.length || 0);
}
