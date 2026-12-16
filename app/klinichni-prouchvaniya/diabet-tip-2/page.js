import { NOINDEX_ROBOTS } from "../../../lib/seo";
import DiabetesType2Page from "../../../components/DiabetesType2Page";

export const metadata = {
  title: "Иновативен подход при пациенти с диабет тип 2 – Здраве и Болест",
  description:
    "Информация за диабет тип 2, екипа и съвременните подходи. Страницата е чернова и не е публикувана в менюто.",
  robots: NOINDEX_ROBOTS,
};

export default function DiabetesType2Route() {
  return <DiabetesType2Page />;
}
