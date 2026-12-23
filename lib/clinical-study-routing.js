export const CLINICAL_STUDIES_PATH = "/klinichni-prouchvaniya";
export const CLINICAL_CATALOG_PATH = `${CLINICAL_STUDIES_PATH}/nameri-klinichno-prouchvane`;
export const LEGACY_STUDY_CATEGORY_ID = 21;
export const LEGACY_STUDY_CATEGORY_SLUG = "klinichni-prouchvaniya";
export const DIABETES_PILOT_SLUG = "diabet-tip-2";

const LEGACY_STUDY_SLUGS = new Set([
  "klinichno-izpitvane-na-nov-lekarstven",
  "klinichno-izpitvane-na-nov-lekarstven-2",
]);

const RESERVED_STUDY_SLUGS = new Set([
  DIABETES_PILOT_SLUG,
  "nameri-klinichno-prouchvane",
  "patsienti",
  "zdravi-dobrovoltsi",
]);

export function getClinicalStudyPath(slug) {
  return `${CLINICAL_STUDIES_PATH}/${slug}`;
}

export function isMigratedStudySlug(slug) {
  return LEGACY_STUDY_SLUGS.has(slug);
}

export function isPublicClinicalStudy(study) {
  return Boolean(study?.slug && !RESERVED_STUDY_SLUGS.has(study.slug) && study.status === "publish");
}
