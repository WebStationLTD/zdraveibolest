import { notFound } from "next/navigation";
import BlogPostContent from "../../../components/BlogPostContent";
import HealthyVolunteerForm from "../../../components/HealthyVolunteerForm";
import HerpesTrialInvite from "../../../components/HerpesTrialInvite";
import JsonLd from "../../../components/JsonLd";
import StickyRegistrationBox from "../../../components/StickyRegistrationBox";
import WpBlockStyles from "../../../components/WpBlockStyles";
import { getClinicalStudyPath } from "../../../lib/clinical-study-routing";
import { cleanPostExcerpt } from "../../../lib/excerpt";
import { isPaywallEnabled } from "../../../lib/paywall";
import { buildArticleFaqSchema } from "../../../lib/schema";
import { withPageUrls } from "../../../lib/seo";
import { getSiteUrl } from "../../../lib/site";
import { getStudyAudience, getStudyImage } from "../../../lib/study-card";
import { extractYoastFaq } from "../../../lib/yoast-faq";
import { getClinicalStudy } from "../../../services/clinical-studies";
import { getServices } from "../../../services/services";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = await getClinicalStudy(slug);
  if (!study) return {};

  const title = cleanPostExcerpt(study.title?.rendered, 300) || "Клинично проучване";
  const description = cleanPostExcerpt(study.excerpt?.rendered || study.content?.rendered, 160);
  const image = getStudyImage(study);
  return withPageUrls(getClinicalStudyPath(study.slug), {
    title,
    description,
    openGraph: { title, description, images: image ? [image] : [], type: "website", locale: "bg_BG" },
  });
}

export default async function ClinicalStudyPage({ params }) {
  const { slug } = await params;
  const study = await getClinicalStudy(slug);
  if (!study) notFound();

  const audience = getStudyAudience(study);
  const isPatientStudy = audience === "patients";
  const isVolunteerStudy = audience === "volunteers";
  const usesPopupContent = isPatientStudy && study.slug === "klinichno-izpitvane-na-nov-lekarstven";
  const title = cleanPostExcerpt(study.title?.rendered, 300) || "Клинично проучване";
  const content = usesPopupContent ? "" : study.content?.rendered || "";
  const image = getStudyImage(study);
  const therapeuticAreas = !usesPopupContent && isPaywallEnabled() ? await getServices() : [];
  const url = `${getSiteUrl()}${getClinicalStudyPath(study.slug)}`;
  const faq = extractYoastFaq(content);

  return (
    <>
      <WpBlockStyles />
      <JsonLd id="study-schema" data={{ "@context": "https://schema.org", "@type": "WebPage", name: title, url }} />
      {faq.length > 0 && <JsonLd id="study-faq-schema" data={buildArticleFaqSchema(faq, url)} />}
      <div className="bg-white">
        <div className="mx-auto max-w-10/10 py-0 sm:px-6 sm:py-0 lg:px-0">
          <div className="relative isolate overflow-hidden bg-[#04737d] px-6 py-16 md:py-20 text-center shadow-2xl sm:px-12 rounded-b-2xl md:rounded-b-3xl">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">{title}</h1>
            </div>
            <svg
              viewBox="0 0 1024 1024"
              aria-hidden="true"
              className="absolute -top-50 left-1/2 -z-10 size-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
            >
              <circle r={512} cx={512} cy={512} fill="url(#study-gradient)" fillOpacity="0.7" />
              <defs>
                <radialGradient id="study-gradient">
                  <stop stopColor="#04737d" />
                  <stop offset={1} stopColor="#035057" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className={isPatientStudy ? "grid grid-cols-1 lg:grid-cols-12 gap-8" : "flex justify-center"}>
            <article className={`min-w-0 [overflow-wrap:anywhere] ${isPatientStudy ? "lg:col-span-8" : "max-w-4xl w-full"}`}>
              {image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image} alt={title} className="w-full h-auto mb-10 rounded-2xl shadow-lg" />
              )}
              {usesPopupContent ? (
                <HerpesTrialInvite />
              ) : (
                <BlogPostContent content={content} therapeuticAreas={therapeuticAreas} tags={isVolunteerStudy ? [27] : []} />
              )}
            </article>
            {isPatientStudy && (
              <aside className="lg:col-span-4">
                <StickyRegistrationBox />
              </aside>
            )}
          </div>
          {isVolunteerStudy && (
            <div className="mt-16 pt-12 border-t border-gray-100">
              <HealthyVolunteerForm />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
