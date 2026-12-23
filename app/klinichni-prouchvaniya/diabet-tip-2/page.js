import { DIABETES_STUDY_SLUG, getClinicalStudyPath } from "../../../lib/clinical-study-routing";
import { cleanPostExcerpt } from "../../../lib/excerpt";
import { NOINDEX_ROBOTS, withPageUrls } from "../../../lib/seo";
import { readDiabetesStudySections } from "../../../lib/study-sections";
import DiabetesType2Page from "../../../components/DiabetesType2Page";
import { getClinicalStudy } from "../../../services/clinical-studies";

const defaultMetadata = {
  title: "Иновативен подход при пациенти с диабет тип 2 – Здраве и Болест",
  description:
    "Информация за клиничното проучване при диабет тип 2, медицинския екип и възможностите за консултация.",
};

export async function generateMetadata() {
  const study = await getClinicalStudy(DIABETES_STUDY_SLUG);
  if (!study) return { ...defaultMetadata, robots: NOINDEX_ROBOTS };

  const title = cleanPostExcerpt(study.title?.rendered, 300) || defaultMetadata.title;
  const description = cleanPostExcerpt(study.excerpt?.rendered, 160) || defaultMetadata.description;
  return withPageUrls(getClinicalStudyPath(DIABETES_STUDY_SLUG), {
    title,
    description,
    openGraph: { title, description, type: "website", locale: "bg_BG" },
  });
}

async function getDraftStudySections() {
  // Only an explicitly configured local preview may read the private draft.
  const authorization = process.env.NODE_ENV === "development"
    ? process.env.WORDPRESS_STUDY_PREVIEW_AUTHORIZATION
    : null;
  if (!authorization) return {};

  const apiUrl = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "https://zdraveibolest.admin-panels.com/wp-json/wp/v2";
  const url = `${apiUrl.replace(/\/$/, "")}/clinical-studies/1562?context=edit&_fields=slug,status,study_sections`;

  try {
    const response = await fetch(url, {
      headers: { Authorization: authorization },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return {};

    const study = await response.json();
    return study?.slug === DIABETES_STUDY_SLUG && study.status === "draft"
      ? readDiabetesStudySections(study.study_sections)
      : {};
  } catch {
    return {};
  }
}

export default async function DiabetesType2Route() {
  const study = await getClinicalStudy(DIABETES_STUDY_SLUG);
  const sections = study ? readDiabetesStudySections(study.study_sections) : await getDraftStudySections();
  return <DiabetesType2Page sections={sections} />;
}
