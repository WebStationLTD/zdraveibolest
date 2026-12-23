"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useConsent } from "../contexts/ConsentContext";

export default function Footer() {
  const pathname = usePathname();
  const { openSettings } = useConsent();
  const isClinicalTrialsSection = pathname?.startsWith("/klinichni-prouchvaniya");

  const standardNavigation = [
    { name: "Начало", href: "/" },
    { name: "Терапевтични области", href: "/#therapeutic-areas" },
    { name: "Здравна информация", href: "/kategoriya/statii" },
    { name: "Пациенти", href: "/klinichni-prouchvaniya/patsienti" },
    { name: "Здрави доброволци", href: "/klinichni-prouchvaniya/zdravi-dobrovoltsi" },
    { name: "За нас", href: "/nashata-misiya" },
    { name: "Контакти", href: "/contact" },
  ];

  const clinicalNavigation = [
    { name: "Начало", href: "/" },
    { name: "Участие", href: "/patiat-na-patsienta" },
    { name: "Намери клинично проучване", href: "/klinichni-prouchvaniya/nameri-klinichno-prouchvane" },
    { name: "Пациенти", href: "/klinichni-prouchvaniya/patsienti" },
    { name: "Регистрация", href: "/klinichni-prouchvaniya#registration" },
    { name: "Контакти", href: "/contact" },
  ];

  const navigation = isClinicalTrialsSection ? clinicalNavigation : standardNavigation;

  return (
    <footer className="bg-[#035057] pb-24 pt-12 text-white md:pb-28 md:pt-16">
      <div className="px-5">
        <div className="mx-auto w-[95%] md:w-[80%]">
          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-8 mb-8 md:mb-10">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-white hover:text-[#fd9300] transition-colors duration-200 text-sm md:text-base"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Social Media Icons */}
          <div className="flex justify-center gap-4 mb-8">
            <a
              href="https://www.facebook.com/profile.php?id=61577514230637"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#fd9300] transition-all duration-200"
              aria-label="Здраве и Болест във Facebook"
            >
              <svg
                className="w-5 h-5 text-[#035057]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/zdraveibolest/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#fd9300] transition-all duration-200"
              aria-label="Здраве и Болест в Instagram"
            >
              <svg
                className="w-5 h-5 text-[#035057]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>

          <div className="mb-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            <Link
              href="/privacy-policy"
              className="text-white/85 transition-colors hover:text-[#fd9300] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Политика за поверителност
            </Link>
            <Link
              href="/cookie-policy"
              className="text-white/85 transition-colors hover:text-[#fd9300] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Политика за бисквитки
            </Link>
            <Link
              href="/usloviya-za-polzvane"
              className="text-white/85 transition-colors hover:text-[#fd9300] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Условия за ползване
            </Link>
            <button
              type="button"
              onClick={openSettings}
              className="cursor-pointer text-white/85 underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#fd9300] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Настройки за бисквитки
            </button>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4 text-[11px] leading-4 text-white/55">
            <div className="grid gap-x-10 gap-y-2 md:grid-cols-2">
              <p>
                Администратор на сайта: „Диагностично-консултативен център
                Конвекс“ ООД, ЕИК: 203882434. Седалище и адрес на управление:
                гр. София, п.к. 1000, район Триадица, ул. „Три уши“ № 6, ет. 2,
                ап. 2. Телефон:{" "}
                <a href="tel:+35929051970" className="hover:text-[#fd9300]">
                  +359 2 905 1970
                </a>
                . Имейл:{" "}
                <a href="mailto:info@convex.bg" className="hover:text-[#fd9300]">
                  info@convex.bg
                </a>
                .
              </p>
              <p>
                Информацията, публикувана на този сайт, има информационен и
                образователен характер и не представлява медицинска диагноза,
                индивидуален медицински съвет или препоръка за започване,
                изменение или прекратяване на лечение. При наличие на
                здравословен проблем се консултирайте с квалифициран медицински
                специалист.
              </p>
            </div>
            <p className="mt-4 text-center text-xs text-white/70">
              All Rights Reserved &copy; Zdraveibolest {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
