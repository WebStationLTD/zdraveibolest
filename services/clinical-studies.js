import { cache } from "react";
import { DIABETES_STUDY_SLUG, isPublicClinicalStudy } from "../lib/clinical-study-routing";

const API_URL = (process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
  "https://zdraveibolest.admin-panels.com/wp-json/wp/v2").replace(/\/$/, "");

const MEDIA_FIELDS = "id,slug,status,title,excerpt,content,acf,modified,_embedded,_links";

async function fetchStudies(params) {
  const response = await fetch(`${API_URL}/clinical-studies?${new URLSearchParams(params)}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Clinical studies request failed (${response.status})`);
  const studies = await response.json();
  if (!Array.isArray(studies)) throw new Error("Invalid clinical studies response");
  return {
    studies: studies.filter(isPublicClinicalStudy),
    pages: Math.max(1, Number(response.headers.get("x-wp-totalpages")) || 1),
  };
}

export async function getClinicalStudies({ includeMedia = true } = {}) {
  const studies = [];
  let maxPage = 1;
  for (let page = 1; page <= maxPage; page++) {
    const result = await fetchStudies({
      status: "publish",
      per_page: "100",
      page: String(page),
      orderby: "date",
      order: "desc",
      _fields: includeMedia ? MEDIA_FIELDS : "slug,status,modified",
      ...(includeMedia ? { _embed: "wp:featuredmedia" } : {}),
    });
    studies.push(...result.studies);
    maxPage = result.pages;
  }
  return studies;
}

export const getClinicalStudy = cache(async (slug) => {
  const { studies } = await fetchStudies({
    slug,
    status: "publish",
    per_page: "1",
    _embed: "wp:featuredmedia",
    _fields: slug === DIABETES_STUDY_SLUG ? `${MEDIA_FIELDS},study_sections` : MEDIA_FIELDS,
  });
  return studies[0] ?? null;
});
