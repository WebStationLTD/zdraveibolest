"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

/**
 * Search component for clinical trials
 */
export default function ClinicalTrialsSearch({ inputRef, onSearch, value = "", isSearching = false }) {
  return (
    <div className="w-full">
      <label htmlFor="search-articles" className="mb-1.5 block font-sans text-sm font-semibold text-gray-900">
        <span className="hidden sm:inline">Търсене по заболяване</span>
        <span className="sm:hidden">Заболяване</span>
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          id="search-articles"
          value={value}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Потърси…"
          className={`h-12 w-full rounded-lg border border-gray-300 bg-white font-sans text-base text-gray-900 placeholder:text-gray-500 hover:border-[#04737d] focus:border-[#04737d] focus:outline-none focus:ring-2 focus:ring-[#04737d] sm:pl-10 ${value ? "pl-2.5 pr-11" : "pl-8 pr-2"}`}
        />
        {isSearching ? (
          <svg
            className="absolute left-3 top-1/2 hidden size-5 -translate-y-1/2 motion-safe:animate-spin text-[#04737d] sm:block"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        ) : (
          <MagnifyingGlassIcon className={`pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-gray-500 sm:left-3 sm:block sm:size-5 ${value ? "hidden" : ""}`} aria-hidden="true" />
        )}
        {value && (
          <button
            type="button"
            onClick={() => {
              inputRef?.current?.focus();
              onSearch("");
            }}
            className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-lg text-gray-600 hover:bg-gray-100"
            aria-label="Изчисти търсенето"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
