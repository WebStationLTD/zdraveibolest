import { WP_CACHE_TTL, WP_TAGS } from "../lib/wp-cache.js";

// Use environment variable or fallback to hardcoded URL
const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "https://zdraveibolest.admin-panels.com/wp-json/wp/v2";

/**
 * Взима всички категории от WordPress
 * @returns {Promise<Array>} - списък с категории
 */
export async function getCategories() {
  try {
    const response = await fetch(
      `${API_URL}/categories?per_page=100&_embed&hide_empty=true`,
      {
        next: { revalidate: WP_CACHE_TTL, tags: [WP_TAGS.categories] },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    const categories = await response.json();

    // Филтрираме "Uncategorized" категорията
    return categories.filter(cat => cat.slug !== 'uncategorized');
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

/**
 * Взима една категория по slug
 * @param {string} slug - slug на категорията
 * @returns {Promise<Object|null>} - категорията или null
 */
export async function getCategoryBySlug(slug) {
  try {
    const response = await fetch(
      `${API_URL}/categories?slug=${slug}`,
      {
        next: { revalidate: WP_CACHE_TTL, tags: [WP_TAGS.categories] },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch category");
    }

    const categories = await response.json();
    return categories.length > 0 ? categories[0] : null;
  } catch (error) {
    console.error("Error fetching category:", error);
    return null;
  }
}

/**
 * Взима статиите от дадена категория
 * @param {number} categoryId - ID на категорията
 * @param {number} perPage - брой статии на страница
 * @returns {Promise<Array>} - списък със статии
 */
export async function getPostsByCategory(categoryId, perPage = 100) {
  try {
    const response = await fetch(
      `${API_URL}/posts?categories=${categoryId}&per_page=${perPage}&_embed&orderby=date&order=desc`,
      {
        next: { revalidate: WP_CACHE_TTL, tags: [WP_TAGS.posts, WP_TAGS.assets] },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching posts by category:", error);
    return [];
  }
}

/**
 * Fetch a single page of blog cards with the same fields used by the layout.
 * WordPress provides the total page count; an out-of-range request shows the last page.
 */
export async function getCategoryPostPage(categoryId, page, perPage = 9) {
  const fetchPage = async (requestedPage) => {
    const params = new URLSearchParams({
      categories: String(categoryId),
      per_page: String(perPage),
      page: String(requestedPage),
      orderby: "date",
      order: "desc",
      _embed: "wp:featuredmedia",
      _fields: "id,slug,date,title,excerpt,content.rendered,yoast_head_json.description,yoast_head_json.og_image,_links,_embedded",
    });
    const response = await fetch(`${API_URL}/posts?${params}`, {
      next: { revalidate: WP_CACHE_TTL, tags: [WP_TAGS.posts, WP_TAGS.assets] },
    });
    if (!response.ok) {
      const error = await response.json().catch(() => null);
      if (response.status === 400 && error?.code === "rest_post_invalid_page_number") {
        return null;
      }
      throw new Error("Failed to fetch category post page");
    }
    const posts = await response.json();
    if (!Array.isArray(posts)) throw new Error("Invalid category post response");
    return {
      posts,
      totalPages: Math.max(1, Number(response.headers.get("x-wp-totalpages")) || 1),
      currentPage: requestedPage,
    };
  };

  try {
    const result = await fetchPage(page);
    if (result) return result;

    const firstPage = await fetchPage(1);
    if (!firstPage) throw new Error("Category pagination failed");
    if (firstPage.totalPages === 1) return firstPage;
    const lastPage = await fetchPage(firstPage.totalPages);
    if (lastPage) return lastPage;
  } catch (error) {
    console.error("Error fetching category post page:", error);
  }
  return { posts: [], totalPages: 1, currentPage: 1 };
}

/**
 * Взима категориите за навигацията (за менюто)
 * Excludes "Статии" (ID 19), "Подкасти" (ID 20), and "Клинични проучвания" as they are not therapeutic areas
 * Only shows the 12 therapeutic areas
 * @returns {Promise<Array>} - списък с категории за меню
 */
export async function getCategoriesForNav() {
  try {
    const response = await fetch(
      `${API_URL}/categories?per_page=100&hide_empty=false&orderby=name&order=asc`,
      {
        next: { revalidate: WP_CACHE_TTL, tags: [WP_TAGS.navigation] },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch categories for nav");
    }

    const categories = await response.json();
    
    // Category IDs to exclude from navigation (not therapeutic areas)
    const excludedCategoryIds = [19, 20]; // 19 = Статии, 20 = Подкасти
    
    // Excluded slugs (categories that are not therapeutic areas)
    const excludedSlugs = ['uncategorized', 'клинични-проучвания', 'klinichni-prouchvaniya'];
    
    // Filter out excluded categories
    return categories
      .filter(cat => 
        cat.slug !== 'uncategorized' && 
        !excludedCategoryIds.includes(cat.id) &&
        !excludedSlugs.some(excludedSlug => 
          cat.slug.toLowerCase().includes(excludedSlug.toLowerCase()) ||
          cat.name.toLowerCase().includes('клинични проучвания')
        )
      )
      .map(cat => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        count: cat.count,
        description: cat.description || '',
      }));
  } catch (error) {
    console.error("Error fetching categories for nav:", error);
    return [];
  }
}
