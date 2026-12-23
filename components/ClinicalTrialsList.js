import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { STUDY_AUDIENCES } from "./studyAudience";

/**
 * Display list of clinical trial posts
 */
export default function ClinicalTrialsList({ studies = [] }) {
  if (studies.length === 0) {
    return (
      <div className="rounded-xl border border-[#dce9e7] bg-[#f7fbfa] px-6 py-9">
        <h3 className="text-2xl font-bold text-gray-900">
          Няма намерени резултати
        </h3>
        <p className="mt-2 text-left text-gray-600">
          Потърси друго заболяване или изчисти филтрите.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-5" role="list" aria-label="Списък с клинични проучвания">
      {studies.map(({ id, title, areas, audience, summary, recruiting, href, image }) => {
        const audienceBadge = STUDY_AUDIENCES.find(({ value }) => value === audience);
        const areaLabel = areas.map((area) => area.name).join(" · ");
        const AudienceIcon = audienceBadge?.Icon;

        return (
          <article
            key={id}
            className={`grid min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm ${image ? "md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[25%_minmax(0,1fr)]" : ""}`}
            role="listitem"
          >
            <div className="min-w-0 p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 font-sans text-xs sm:text-sm">
                <div className="flex flex-wrap gap-x-3 gap-y-1 empty:hidden">
                  {AudienceIcon && (
                    <span className={`inline-flex items-center gap-1.5 rounded px-2 py-1 font-semibold ${audienceBadge.badgeAppearance}`}>
                      <AudienceIcon className="size-4 shrink-0" aria-hidden="true" />
                      {audienceBadge.label}
                    </span>
                  )}
                </div>
                <span className={`inline-flex items-center gap-1.5 ${recruiting ? "text-green-800" : "text-gray-600"}`}>
                  <span className={`size-1.5 shrink-0 rounded-full ${recruiting ? "bg-green-600" : "bg-gray-500"}`} aria-hidden="true" />
                  {recruiting ? "Набира участници" : "Не набира участници"}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold leading-snug text-gray-900 [overflow-wrap:anywhere] sm:text-2xl">{title}</h3>
              {summary && <p className="mt-1.5 text-left text-base leading-relaxed text-gray-600">{summary}</p>}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 border-t border-gray-100 pt-2">
                {areaLabel && (
                  <dl className="min-w-0 font-sans text-sm">
                    <dt className="text-xs text-gray-600">Терапевтична област</dt>
                    <dd className="font-semibold text-gray-900 [overflow-wrap:anywhere]">{areaLabel}</dd>
                  </dl>
                )}
                <Link
                  href={href}
                  aria-label={`Виж проучването: ${title}`}
                  className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-[#04737d] transition-colors hover:text-[#035057] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04737d]"
                >
                  Виж проучването
                  <ArrowRightIcon className="size-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
            {image && (
              <div className="relative hidden bg-gray-50 md:order-first md:block">
                <Image src={image} alt="" fill sizes="(min-width: 1152px) 272px, (min-width: 1024px) 25vw, (min-width: 768px) 208px, 0px" className="object-cover" />
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
