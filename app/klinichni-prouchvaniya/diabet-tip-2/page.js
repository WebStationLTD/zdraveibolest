import { NOINDEX_ROBOTS } from "../../../lib/seo";
import { readDiabetesStudySections } from "../../../lib/study-sections";
import DiabetesType2Page from "../../../components/DiabetesType2Page";

export const metadata = {
  title: "Иновативен подход при пациенти с диабет тип 2 – Здраве и Болест",
  description:
    "Информация за диабет тип 2, екипа и съвременните подходи. Страницата е чернова и не е публикувана в менюто.",
  robots: NOINDEX_ROBOTS,
};

async function getStudySections() {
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
    return study?.slug === "diabet-tip-2" && study.status === "draft"
      ? readDiabetesStudySections(study.study_sections)
      : {};
  } catch {
    return {};
  }
}

export default async function DiabetesType2Route() {
  const sections = await getStudySections();
  return <DiabetesType2Page sections={sections} />;
}
