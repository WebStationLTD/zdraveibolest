import { getClinicalStudyPath } from "./clinical-study-routing.js";
import { cleanPostExcerpt } from "./excerpt.js";

export function normalizeStudySearch(text) {
  return text.normalize("NFC").toLocaleLowerCase("bg-BG").replace(/\s+/g, " ").trim();
}

export function getStudyAudience(study) {
  const audience = study.acf?.study_audience;
  return audience === "patients" || audience === "volunteers" ? audience : null;
}

export function getStudyImage(study) {
  return study._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";
}

export function getStudyCardFields(study, therapeuticAreas = []) {
  const selected = study.acf?.study_therapeutic_areas;
  const areaIds = new Set((Array.isArray(selected) ? selected : [selected]).map(Number));
  const areas = therapeuticAreas.filter(({ id }) => areaIds.has(Number(id)));
  const title = cleanPostExcerpt(study.title?.rendered || "", 300) || "Клинично проучване";
  const summary = cleanPostExcerpt(study.excerpt?.rendered || "", 180);
  const body = cleanPostExcerpt(study.content?.rendered?.replace(/<\/(?:p|li|h[1-6]|div)>/gi, "$& ") || "", 8000);
  return {
    id: study.id,
    href: getClinicalStudyPath(study.slug),
    image: getStudyImage(study),
    title,
    areas,
    audience: getStudyAudience(study),
    recruiting: study.acf?.study_recruiting === true,
    summary: normalizeStudySearch(summary) === normalizeStudySearch(title) ? "" : summary,
    searchText: normalizeStudySearch(`${title} ${summary} ${body}`),
  };
}

export function filterStudyCards(studies, { area = "", audience = null, query = "" } = {}) {
  const words = normalizeStudySearch(query).split(" ").filter(Boolean);
  return studies.filter((study) =>
    (!audience || study.audience === audience) &&
    (!area || study.areas.some(({ id }) => String(id) === String(area))) &&
    words.every((word) => study.searchText.includes(word))
  );
}
