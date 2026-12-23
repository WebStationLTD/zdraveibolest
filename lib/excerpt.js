/**
 * Cleans WordPress excerpt/content HTML for plain-text card previews.
 */
export function cleanPostExcerpt(rawHtml, maxLength = 150) {
  if (!rawHtml) return "";

  let text = rawHtml
    .replace(/<[^>]+>/g, "")
    .replace(/\[&hellip;\]/g, "")
    .replace(/&hellip;/g, "")
    .replace(/\[…\]/g, "")
    .replace(/&#8230;/g, "")
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  text = text.replace(/&#(\d+);/g, (_, code) =>
    String.fromCharCode(Number(code))
  );
  text = text.replace(/&#x([0-9a-f]+);/gi, (_, code) =>
    String.fromCharCode(parseInt(code, 16))
  );
  text = text
    .replace(/&quot;/g, '"')
    .replace(/&bdquo;/g, "„")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&amp;/g, "&")
    .replace(
      /^Автор:[\s\S]*?Последна актуализация:\s*\d{2}\.\d{2}\.\d{4}\s*/u,
      ""
    )
    .trim();

  if (!text) return "";
  if (text.length <= maxLength) return text;

  return `${text.substring(0, maxLength).trim()}...`;
}

/**
 * Builds a card excerpt from a WordPress post object.
 */
export function getPostCardExcerpt(post, maxLength = 150) {
  const raw =
    post.yoast_head_json?.description ||
    post.content?.rendered ||
    post.excerpt?.rendered ||
    "";

  return (
    cleanPostExcerpt(raw, maxLength) ||
    "Прочетете цялата статия за повече информация."
  );
}
