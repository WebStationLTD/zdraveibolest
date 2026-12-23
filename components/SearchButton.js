"use client";

import { useState, useEffect, useRef } from 'react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { emptySearchResults, searchContent, getTotalResultsCount } from '../services/search';
import { cleanPostExcerpt } from '../lib/excerpt';
import { getClinicalStudyPath } from '../lib/clinical-study-routing';
import { useRouter } from 'next/navigation';

const GROUPS = [
  { key: 'categories', type: 'category', label: 'Терапевтични области', color: 'bg-[#04737d]/5 text-[#04737d]' },
  { key: 'studies', type: 'study', label: 'Клинични проучвания', color: 'bg-[#04737d]/5 text-[#04737d]' },
  { key: 'posts', type: 'post', label: 'Статии', color: 'bg-[#fd9300]/5 text-[#875100]' },
  { key: 'pages', type: 'page', label: 'Страници', color: 'bg-gray-50 text-gray-600' },
];

function searchResultPath(type, slug) {
  if (type === 'study') return getClinicalStudyPath(slug);
  if (type === 'category') return `/kategoriya/${slug}`;
  if (type === 'post') return `/blog/${slug}`;
  return `/${slug}`;
}

export default function SearchButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(emptySearchResults);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const router = useRouter();

  // Debounced search
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults(emptySearchResults());
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    let active = true;
    const timeoutId = setTimeout(async () => {
      try {
        const searchResults = await searchContent(query);
        if (active) setResults(searchResults);
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        if (active) setIsSearching(false);
      }
    }, 300);

    return () => {
      active = false;
      clearTimeout(timeoutId);
    };
  }, [query]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Keyboard navigation
  const allResults = GROUPS.flatMap(({ key, type }) => results[key].map((item) => ({ ...item, type })));

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      setQuery('');
    } else if (e.key === 'ArrowDown' && !isSearching && allResults.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % allResults.length);
    } else if (e.key === 'ArrowUp' && !isSearching && allResults.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + allResults.length) % allResults.length);
    } else if (e.key === 'Enter' && !isSearching && allResults[selectedIndex]) {
      e.preventDefault();
      const result = allResults[selectedIndex];
      handleResultClick(result.type, result.slug);
    }
  };

  const handleResultClick = (type, slug) => {
    router.push(searchResultPath(type, slug));
    setIsOpen(false);
    setQuery('');
  };

  const totalResults = getTotalResultsCount(results);

  return (
    <div className="relative" ref={searchRef}>
      {/* Search Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-gray-700 hover:text-[#04737d] hover:bg-[#04737d]/5 rounded-lg transition-colors"
        aria-label="Търсене"
      >
        <MagnifyingGlassIcon className="h-5 w-5" />
      </button>

      {/* Search Dropdown */}
      {isOpen && (
        <div className="fixed left-1/2 -translate-x-1/2 top-20 lg:absolute lg:left-auto lg:translate-x-0 lg:right-0 lg:top-auto mt-3 w-[90vw] sm:w-96 origin-top rounded-xl bg-white shadow-2xl ring-1 ring-black/5 z-50 overflow-hidden">
          {/* Search Input */}
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Търсене в сайта..."
                className="pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent w-auto min-w-0"
                style={{ width: '100%' }}
              />
              {query && (
                <button
                  onClick={() => {
                    setQuery('');
                    setResults(emptySearchResults());
                    inputRef.current?.focus();
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              )}
            </div>
            {query.trim().length >= 2 && (
              <p className="mt-2 text-xs text-gray-500">
                {isSearching ? 'Търсене...' : `${totalResults} резултата`}
              </p>
            )}
          </div>

          {/* Results */}
          <div className="max-h-[400px] overflow-y-auto">
            {query.trim().length < 2 ? (
              <div className="p-6 text-center text-gray-500 text-sm">
                Въведете поне 2 символа за търсене
              </div>
            ) : isSearching ? (
              <div className="p-6 text-center">
                <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-[#04737d] border-r-transparent"></div>
              </div>
            ) : totalResults === 0 ? (
              <div className="p-6 text-center text-gray-500 text-sm">
                Няма намерени резултати за &quot;{query}&quot;
              </div>
            ) : (
              <div className="py-2">
                {GROUPS.map(({ key, type, label, color }) => results[key].length > 0 && (
                  <div className="mb-3 last:mb-0" key={key}>
                    <p className={`px-4 py-2 text-xs font-medium tracking-wider uppercase ${color}`}>{label}</p>
                    {results[key].map((item) => {
                      const selected = allResults[selectedIndex]?.type === type && allResults[selectedIndex]?.id === item.id;
                      const title = cleanPostExcerpt(item.name || item.title?.rendered || "", 160);
                      const excerpt = type === 'page' ? "" : cleanPostExcerpt(item.description || item.excerpt?.rendered || "", 140);
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleResultClick(type, item.slug)}
                          className={`w-full min-w-0 px-4 py-3 text-left transition-colors hover:bg-[#04737d]/5 ${selected ? 'bg-[#04737d]/5' : ''}`}
                        >
                          <h4 className="text-sm font-medium text-gray-900">{title}</h4>
                          {excerpt && <p className="mt-1 line-clamp-1 text-xs text-gray-600">{excerpt}</p>}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between text-xs text-gray-500">
            <span>↑↓ Навигация</span>
            <span>Enter Отваряне</span>
            <span>Esc Затваряне</span>
          </div>
        </div>
      )}
    </div>
  );
}
