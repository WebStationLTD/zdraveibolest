import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon, HomeIcon } from "@heroicons/react/24/outline";

/**
 * Breadcrumbs navigation component
 */
export default function Breadcrumbs({ items, compactMobile = false }) {
  const parent = compactMobile ? items.slice().reverse().find((item) => item.href) : null;
  return (
    <nav aria-label={parent ? "Навигационна пътека" : "Breadcrumb"} className={parent ? "mb-3 sm:mb-6" : "mb-6"}>
      {parent && (
        <Link href={parent.href} className="inline-flex min-h-11 items-center gap-1.5 font-sans text-sm font-medium text-[#035057] sm:hidden">
          <ChevronLeftIcon className="size-4 shrink-0" aria-hidden="true" />
          {parent.label}
        </Link>
      )}
      <ol className={`${parent ? "hidden sm:flex" : "flex"} items-center gap-2 text-sm`}>
        <li>
          <Link
            href="/"
            className="text-gray-500 hover:text-[#04737d] transition-colors flex items-center gap-1"
          >
            <HomeIcon className="w-4 h-4" />
            <span>Начало</span>
          </Link>
        </li>

        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <ChevronRightIcon className="w-4 h-4 text-gray-400" />
            {item.href ? (
              <Link
                href={item.href}
                className="text-gray-500 hover:text-[#04737d] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-900 font-medium">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
