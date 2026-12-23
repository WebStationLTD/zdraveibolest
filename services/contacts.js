import { fetchAPI } from "./api";
import { cache } from "react";
import { WP_CACHE_TTL, WP_TAGS } from "../lib/wp-cache";

export const getContactInfo = cache(async () => {
  const data = await fetchAPI("contacts?_fields=acf", {
    next: { revalidate: WP_CACHE_TTL, tags: [WP_TAGS.contacts] },
  });
  const contactInfo = data && data.length > 0 ? data[0].acf : null;
  return contactInfo;
});
