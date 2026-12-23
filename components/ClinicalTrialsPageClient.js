"use client";

import { useState, useRef } from "react";
import { CheckIcon, Squares2X2Icon } from "@heroicons/react/24/outline";
import ClinicalTrialsSearch from "./ClinicalTrialsSearch";
import ClinicalTrialsList from "./ClinicalTrialsList";
import Breadcrumbs from "./Breadcrumbs";
import { filterStudyCards } from "../lib/study-card";
import { STUDY_AUDIENCES } from "./studyAudience";

const AUDIENCE_OPTIONS = [
  {
    value: null,
    label: "Всички",
    Icon: Squares2X2Icon,
    appearance: "border-gray-300 bg-white text-[#035057]",
    hover: "hover:border-[#04737d]",
  },
  ...STUDY_AUDIENCES,
];

/**
 * Client component for clinical trials page with filtering and search
 */
export default function ClinicalTrialsPageClient({ therapeuticAreas = [], studies = [], failed = false }) {
  const [area, setArea] = useState("");
  const [areasExpanded, setAreasExpanded] = useState(false);
  const areaToggle = useRef(null);
  const searchInput = useRef(null);
  const [audience, setAudience] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const visiblePosts = filterStudyCards(studies, { area, audience, query: searchQuery });
  const filtersActive = Boolean(area || searchQuery.trim() || audience);
  const selectedArea = therapeuticAreas.find((item) => String(item.id) === area);
  function resetFilters() {
    setArea("");
    setAreasExpanded(false);
    setAudience(null);
    setSearchQuery("");
    searchInput.current?.focus();
  }

  const breadcrumbItems = [
    { label: "Клинични проучвания", href: "/klinichni-prouchvaniya" },
    { label: "Намери клинично проучване", href: null },
  ];

  return (
    <section id="clinical-trials-catalog" className="bg-white pb-8 pt-5 sm:pb-16 md:pt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} compactMobile />

        <div className="space-y-4 sm:space-y-5">
          <h2 id="study-results" className="text-2xl font-bold text-gray-900 sm:text-3xl">Клинични проучвания</h2>
          <div className="grid gap-4 rounded-xl border border-[#04737d]/15 bg-[#04737d]/5 p-3 sm:p-5" aria-label="Търсене и филтри" role="group">
              <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(12rem,1fr)] sm:gap-4">
                <div className="min-w-0">
                  <ClinicalTrialsSearch inputRef={searchInput} onSearch={setSearchQuery} value={searchQuery} />
                </div>
                <fieldset
                  className="relative min-w-0"
                  onBlur={(event) => {
                    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setAreasExpanded(false);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && areasExpanded) {
                      setAreasExpanded(false);
                      areaToggle.current?.focus();
                    }
                  }}
                >
                  <legend className="mb-1.5 font-sans text-sm font-semibold text-gray-900">Терапевтична област</legend>
                  {therapeuticAreas.length > 0 && (
                    <button
                      ref={areaToggle}
                      type="button"
                      aria-expanded={areasExpanded}
                      aria-controls="study-areas"
                      onClick={() => setAreasExpanded(!areasExpanded)}
                      className="inline-flex h-12 w-full min-w-0 items-center justify-between gap-1 rounded-lg border border-gray-300 bg-white px-2.5 text-left font-sans text-sm font-medium text-[#035057] hover:border-[#04737d] focus-visible:border-[#04737d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#04737d] sm:px-3"
                    >
                      <span className="min-w-0 truncate">{selectedArea?.name || "Всички области"}</span>
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={`size-4 shrink-0 ${areasExpanded ? "rotate-180" : ""}`}>
                        <path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  )}
                  <div id="study-areas" className={`${areasExpanded ? "grid" : "hidden"} absolute right-0 top-full z-[60] mt-2 max-h-[min(24rem,calc(100dvh-8rem))] w-full grid-cols-2 gap-1 overflow-y-auto rounded-lg border border-gray-200 bg-white p-2 font-sans shadow-lg sm:w-[22rem]`}>
                    {[{ id: "", name: "Всички области" }, ...therapeuticAreas].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={area === String(item.id)}
                        onClick={() => {
                          setArea(String(item.id));
                          setAreasExpanded(false);
                          areaToggle.current?.focus();
                        }}
                        className={`min-h-11 min-w-0 rounded-md px-2.5 text-left text-sm font-medium [overflow-wrap:anywhere] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#04737d] ${
                          area === String(item.id)
                            ? "bg-[#dcefed] font-semibold text-[#035057]"
                            : "text-slate-700 hover:bg-[#eef6f5] hover:text-[#035057]"
                        }`}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                  {therapeuticAreas.length === 0 && <p className="text-left text-sm text-gray-700">Областите не са достъпни в момента.</p>}
                </fieldset>
              </div>
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4" role="radiogroup" aria-labelledby="study-audience-label">
              <span id="study-audience-label" className="font-sans text-sm font-semibold text-gray-900">За кого е проучването?</span>
              <div className="grid grid-cols-[0.85fr_1fr_1.35fr] gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
                {AUDIENCE_OPTIONS.map(({ value, label, Icon, appearance, hover }) => {
                  const selected = audience === value;
                  return (
                    <label key={label} className="min-w-0 cursor-pointer">
                      <input type="radio" name="study-audience" value={value ?? ""} checked={selected} onChange={() => setAudience(value)} className="peer sr-only" />
                      <span className={`flex h-full min-h-11 items-center justify-center gap-1 rounded-lg border px-1.5 text-center text-xs font-medium leading-tight transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 sm:gap-2 sm:whitespace-nowrap sm:px-3 sm:text-sm ${appearance} ${hover} ${selected ? "ring-2 ring-[#035057] ring-offset-1" : ""}`}>
                        <Icon className="size-3.5 shrink-0 sm:size-5" aria-hidden="true" />
                        <span>{label}</span>
                        <CheckIcon className={`hidden size-4 shrink-0 sm:block ${selected ? "" : "invisible"}`} aria-hidden="true" />
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <section aria-labelledby="study-results">
            <div className="mb-2 flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <p className="text-left font-sans text-sm font-medium text-gray-600" aria-live="polite">
                {failed ? "Резултатите не са достъпни" : `${visiblePosts.length} ${visiblePosts.length === 1 ? "проучване" : "проучвания"}`}
              </p>
              {filtersActive && (
                <button type="button" onClick={resetFilters} className="min-h-11 font-sans text-sm font-semibold text-[#04737d] hover:text-[#035057] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04737d]">
                  Изчисти филтрите
                </button>
              )}
            </div>
            {failed && (
              <div className="rounded-xl border border-[#c7e1df] bg-white p-6 text-[#035057]" role="alert">
                Не успяхме да заредим проучванията.{" "}
                <button type="button" onClick={() => window.location.reload()} className="min-h-11 font-semibold underline">Опитай отново</button>
              </div>
            )}
            {!failed && <ClinicalTrialsList studies={visiblePosts} />}
          </section>
        </div>
      </div>
    </section>
  );
}
