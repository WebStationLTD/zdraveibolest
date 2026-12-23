"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  BeakerIcon,
  HeartIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useAuth } from "../contexts/AuthContext";
import SearchButton from "./SearchButton";

export default function Navigation({ therapeuticAreas = [] }) {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [participationDropdownOpen, setParticipationDropdownOpen] =
    useState(false);
  const [healthInfoDropdownOpen, setHealthInfoDropdownOpen] = useState(false);
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false);
  const [mobileParticipationOpen, setMobileParticipationOpen] = useState(false);
  const [mobileHealthInfoOpen, setMobileHealthInfoOpen] = useState(false);
  const { isAuthenticated, user, logout, loading } = useAuth();
  const pathname = usePathname();
  
  const isClinicalTrialsSection = pathname?.startsWith('/klinichni-prouchvaniya');
  const isHealthyVolunteersPage = pathname === '/klinichni-prouchvaniya/zdravi-dobrovoltsi';
  const isPatientsPage = pathname === '/klinichni-prouchvaniya/patsienti';

  const navigation = {
    pages: [
      { name: "Начало", href: "/" },
      // { name: "Здравна информация", href: "/blog" }, // Moved to dropdown menu
      // { name: "Клинични проучвания", href: "/klinichni-prouchvaniya" },
      // За нас / Контакти → footer
    ],
  };

  const participationMenu = [
    { name: "Пътят на пациента", href: "/patiat-na-patsienta" },
    { name: "Често задавани въпроси", href: "/chesto-zadavani-vaprosi" },
  ];

  const healthInfoMenu = [
    { name: "Статии", href: "/kategoriya/statii" },
    { name: "Подкасти", href: "/kategoriya/podkasti" },
  ];

  return (
    <div className="bg-white sticky top-0 w-full z-50 shadow-sm">
      {/* Mobile menu */}
      <Dialog open={open} onClose={setOpen} className="relative z-40 xl:hidden">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/25 transition-opacity duration-300 ease-linear data-closed:opacity-0"
        />
        <div className="fixed inset-0 z-40 flex">
          <DialogPanel
            transition
            className="relative flex w-full max-w-xs transform flex-col overflow-y-auto bg-white pb-12 shadow-xl transition duration-300 ease-in-out data-closed:-translate-x-full"
          >
            <div className="flex px-4 pt-5 pb-2 justify-between items-center">
              <Link href="/" className="block" onClick={() => setOpen(false)}>
                <Image
                  src="/zdraveibolest-logo.png"
                  alt="Здраве и Болест - Лого"
                  width={150}
                  height={40}
                  className="w-auto h-10"
                  style={{ width: "auto" }}
                />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="relative -m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400"
              >
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>

            {/* Mobile Links */}
            <div className="space-y-4 px-4 py-6">
              {/* Начало */}
              <div className="flow-root">
                <Link
                  href="/"
                  className="-m-2 block p-2 font-normal text-gray-700 hover:text-[#04737d] transition-colors"
                  onClick={() => setOpen(false)}
                >
                  Начало
                </Link>
              </div>

              {/* Терапевтични области - Accordion Mobile - Hide in Clinical Trials section */}
              {!isClinicalTrialsSection && (
                <div className="flow-root">
                  <button
                    onClick={() => setMobileAreasOpen(!mobileAreasOpen)}
                    className="flex items-center justify-between -m-2 p-2 text-gray-700 hover:text-[#04737d] transition-colors w-full"
                  >
                    <span className="font-normal">Терапевтични области</span>
                    <ChevronDownIcon
                      className={`${
                        mobileAreasOpen ? "rotate-180" : ""
                      } h-5 w-5 flex-shrink-0 transition-transform duration-200`}
                    />
                  </button>
                  {mobileAreasOpen && (
                    <div className="mt-2 pl-4">
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        <p className="text-xs text-gray-500 mb-2 px-1">
                          Изберете терапевтична област:
                        </p>
                        {therapeuticAreas.map((area) => (
                          <Link
                            key={area.id}
                            href={`/kategoriya/${area.slug}`}
                            className="block py-2 text-sm text-gray-600 hover:text-[#04737d] transition-colors"
                            onClick={() => setOpen(false)}
                          >
                            {area.title.rendered}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Clinical Trials Section - Mobile Menu */}
              {isClinicalTrialsSection && (
                <>
                  {/* Участие - Accordion */}
                  <div className="flow-root">
                    <button
                      onClick={() =>
                        setMobileParticipationOpen(!mobileParticipationOpen)
                      }
                      className="flex items-center justify-between -m-2 p-2 text-gray-700 hover:text-[#04737d] transition-colors w-full"
                    >
                      <span className="font-normal">Участие</span>
                      <ChevronDownIcon
                        className={`${
                          mobileParticipationOpen ? "rotate-180" : ""
                        } h-5 w-5 flex-shrink-0 transition-transform duration-200`}
                      />
                    </button>
                    {mobileParticipationOpen && (
                      <div className="mt-2 pl-4">
                        <div className="space-y-2">
                          {participationMenu.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="block py-2 text-sm text-gray-600 hover:text-[#04737d] transition-colors"
                              onClick={() => setOpen(false)}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Намери клинично проучване */}
                  <div className="flow-root">
                    <Link
                      href="/klinichni-prouchvaniya/nameri-klinichno-prouchvane"
                      className="-m-2 block p-2 font-normal text-gray-700 hover:text-[#04737d] transition-colors"
                      onClick={() => setOpen(false)}
                    >
                      Намери клинично проучване
                    </Link>
                  </div>

                  {/* Регистрация */}
                  <div className="flow-root">
                    <Link
                      href="/klinichni-prouchvaniya#registration"
                      className="-m-2 block p-2 font-normal text-gray-700 hover:text-[#04737d] transition-colors"
                      onClick={() => setOpen(false)}
                    >
                      Регистрация
                    </Link>
                  </div>

              {/* Пациенти + Здрави доброволци - BUTTONS */}
              {!isPatientsPage && (
                <div className="flow-root">
                  <Link
                    href="/klinichni-prouchvaniya/patsienti"
                    className="flex items-center justify-center gap-2 -m-2 p-2 px-4 font-medium text-white bg-[#04737d] hover:bg-[#035057] rounded-lg transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <UserGroupIcon className="h-4 w-4 flex-shrink-0" />
                    Пациенти
                  </Link>
                </div>
              )}
              {!isHealthyVolunteersPage && (
                <div className="flow-root">
                  <Link
                    href="/klinichni-prouchvaniya/zdravi-dobrovoltsi"
                    className="flex items-center justify-center gap-2 -m-2 p-2 px-4 font-medium text-[#202020] bg-[#fd9300] hover:bg-[#ffab33] rounded-lg transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <HeartIcon className="h-4 w-4 flex-shrink-0" />
                    Здрави доброволци
                  </Link>
                </div>
              )}
                </>
              )}

              {/* Здравна информация - Accordion Mobile - Show ONLY outside Clinical Trials */}
              {!isClinicalTrialsSection && (
                <div className="flow-root">
                <button
                  onClick={() => setMobileHealthInfoOpen(!mobileHealthInfoOpen)}
                  className="flex items-center justify-between -m-2 p-2 text-gray-700 hover:text-[#04737d] transition-colors w-full"
                >
                  <span className="font-normal">Здравна информация</span>
                  <ChevronDownIcon
                    className={`${
                      mobileHealthInfoOpen ? "rotate-180" : ""
                    } h-5 w-5 flex-shrink-0 transition-transform duration-200`}
                  />
                </button>
                {mobileHealthInfoOpen && (
                  <div className="mt-2 pl-4">
                    <div className="space-y-2">
                      {healthInfoMenu.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="block py-2 text-sm text-gray-600 hover:text-[#04737d] transition-colors"
                          onClick={() => setOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                </div>
              )}

              {/* Останалите страници - Hide in Clinical Trials section */}
              {!isClinicalTrialsSection && navigation.pages.slice(1).map((page) => (
                <div key={page.name} className="flow-root">
                  <Link
                    href={page.href}
                    className="-m-2 block p-2 font-normal text-gray-700 hover:text-[#04737d] transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {page.name}
                  </Link>
                </div>
              ))}

              {/* Пациенти + Здрави доброволци - outside clinical */}
              {!isClinicalTrialsSection && !isPatientsPage && (
                <div className="flow-root">
                  <Link
                    href="/klinichni-prouchvaniya/patsienti"
                    className="flex items-center justify-center gap-2 -m-2 p-2 px-4 font-medium text-white bg-[#04737d] hover:bg-[#035057] rounded-lg transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <UserGroupIcon className="h-4 w-4 flex-shrink-0" />
                    Пациенти
                  </Link>
                </div>
              )}
              {!isClinicalTrialsSection && !isHealthyVolunteersPage && (
                <div className="flow-root">
                  <Link
                    href="/klinichni-prouchvaniya/zdravi-dobrovoltsi"
                    className="flex items-center justify-center gap-2 -m-2 p-2 px-4 font-medium text-[#202020] bg-[#fd9300] hover:bg-[#ffab33] rounded-lg transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <HeartIcon className="h-4 w-4 flex-shrink-0" />
                    Здрави доброволци
                  </Link>
                </div>
              )}

              {/* Search Button - Mobile */}
              <div className="flow-root pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between -m-2 p-2">
                  <span className="font-normal text-gray-700">Търсене</span>
                  <SearchButton />
                </div>
              </div>

              {/* Клинични проучвания - Mobile - само за логнати, скрит на клинични страниците */}
              {!loading && isAuthenticated && !isClinicalTrialsSection && (
                <div className="flow-root">
                  <Link
                    href="/klinichni-prouchvaniya"
                    className="flex items-center gap-2 -m-2 p-2 font-semibold text-[#04737d] hover:text-[#035057] transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <BeakerIcon className="h-5 w-5 flex-shrink-0" />
                    Клинични проучвания
                  </Link>
                </div>
              )}

              {/* Auth Buttons - Mobile */}
              <div className="border-t border-gray-200 pt-4 mt-4 space-y-3">
                {!loading && (
                  <>
                    {isAuthenticated && user ? (
                      <>
                        {/* User Info */}
                        <div className="flex items-center gap-3 px-2 py-3 bg-[#04737d]/5 rounded-lg">
                          <UserCircleIcon className="h-8 w-8 text-[#04737d]" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {user.first_name || user.username}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                              {user.email}
                            </p>
                          </div>
                        </div>
                        {/* Logout Button */}
                        <button
                          onClick={() => {
                            logout();
                            setOpen(false);
                          }}
                          className="flex w-full items-center gap-2 px-4 py-2.5 text-sm font-normal text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <ArrowRightOnRectangleIcon className="h-5 w-5" />
                          Изход
                        </button>
                      </>
                    ) : (
                      <>
                        {/* Login Button */}
                        <Link
                          href="/login"
                          className="flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-normal text-[#04737d] border border-[#04737d] rounded-lg hover:bg-[#04737d]/5 transition-colors"
                          onClick={() => setOpen(false)}
                        >
                          <ArrowRightOnRectangleIcon className="h-5 w-5" />
                          Вход
                        </Link>
                        {/* Register Button */}
                        <Link
                          href="/register"
                          className="flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-normal text-white bg-[#04737d] rounded-lg hover:bg-[#035057] transition-colors"
                          onClick={() => setOpen(false)}
                        >
                          <UserCircleIcon className="h-5 w-5" />
                          Регистрация
                        </Link>
                      </>
                    )}
                  </>
                )}
              </div>
            </div>
          </DialogPanel>
        </div>
      </Dialog>

      {/* Desktop Header */}
      <header className="relative bg-white">
        <nav aria-label="Top" className="w-full px-4 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="relative rounded-md bg-white p-2 text-gray-700 xl:hidden z-50"
            >
              <span className="absolute -inset-0.5" />
              <span className="sr-only">
                {open ? "Close menu" : "Open menu"}
              </span>
              {open ? (
                <XMarkIcon aria-hidden="true" className="size-6" />
              ) : (
                <Bars3Icon aria-hidden="true" className="size-6" />
              )}
            </button>

            {/* Logo */}
            <div className="flex items-center justify-start flex-shrink-0">
              <Link href="/" className="block">
                <Image
                  src="/zdraveibolest-logo.png"
                  alt="Здраве и Болест - Лого"
                  width={180}
                  height={50}
                  className="w-[100px] md:w-[120px] xl:w-[150px] h-auto object-contain"
                  style={{ height: "auto" }}
                  priority
                />
              </Link>
            </div>

            {/* Desktop Menu - Center */}
            <div className="hidden xl:flex xl:items-center xl:justify-center xl:flex-1 xl:ml-4 2xl:ml-8">
              <div className="flex items-center space-x-3 2xl:space-x-5">
                {/* Начало */}
                <Link
                  href="/"
                  className="text-sm font-normal text-gray-700 hover:text-[#04737d] transition-colors whitespace-nowrap"
                >
                  Начало
                </Link>

                {/* Терапевтични области - Dropdown Desktop (Hover) - Hide in Clinical Trials section */}
                {!isClinicalTrialsSection && (
                  <div
                    className="relative group"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button className="flex items-center text-sm font-normal text-gray-700 hover:text-[#04737d] transition-colors whitespace-nowrap">
                      Терапевтични области
                      <ChevronDownIcon
                        className={`ml-1 h-4 w-4 hover:text-[#04737d] transition-all ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    <div
                      className={`absolute left-0 z-50 mt-3 w-72 origin-top-left rounded-xl bg-white shadow-2xl ring-1 ring-black/5 transition-all duration-200 ${
                        dropdownOpen
                          ? "opacity-100 scale-100 visible"
                          : "opacity-0 scale-95 invisible"
                      }`}
                    >
                      <div className="p-2 max-h-[480px] overflow-y-auto">
                        {/* Individual Areas */}
                        <div className="px-3 py-2 border-b border-gray-100">
                          <p className="text-xs font-medium text-gray-500 tracking-wider uppercase">
                            Изберете терапевтична област
                          </p>
                        </div>
                        {therapeuticAreas.map((area) => (
                          <Link
                            key={area.id}
                            href={`/kategoriya/${area.slug}`}
                            className="group flex items-center rounded-lg px-3 py-2.5 text-sm transition-colors text-gray-700 hover:bg-[#04737d]/5 hover:text-[#04737d]"
                          >
                            <div className="flex items-center">
                              <div className="mr-3 h-2 w-2 rounded-full bg-gray-300 group-hover:bg-[#04737d] transition-colors"></div>
                              <span className="font-normal">
                                {area.title.rendered}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Участие - Dropdown Desktop (Hover) - Show ONLY in Clinical Trials section */}
                {isClinicalTrialsSection && (
                  <div
                    className="relative group"
                    onMouseEnter={() => setParticipationDropdownOpen(true)}
                    onMouseLeave={() => setParticipationDropdownOpen(false)}
                  >
                    <button className="flex items-center text-sm font-normal text-gray-700 hover:text-[#04737d] transition-colors whitespace-nowrap">
                      Участие
                      <ChevronDownIcon
                        className={`ml-1 h-4 w-4 hover:text-[#04737d] transition-all ${
                          participationDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`absolute left-0 z-50 mt-3 w-64 origin-top-left rounded-xl bg-white shadow-2xl ring-1 ring-black/5 transition-all duration-200 ${
                        participationDropdownOpen
                          ? "opacity-100 scale-100 visible"
                          : "opacity-0 scale-95 invisible"
                      }`}
                    >
                      <div className="p-2">
                        {participationMenu.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="group flex items-center rounded-lg px-3 py-3 text-sm transition-colors text-gray-700 hover:bg-[#04737d]/5 hover:text-[#04737d]"
                          >
                            <div className="flex items-center">
                              <div className="mr-3 h-2 w-2 rounded-full bg-gray-300 group-hover:bg-[#04737d] transition-colors"></div>
                              <span className="font-normal">{item.name}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Clinical Trials Specific Links - Desktop */}
                {isClinicalTrialsSection && (
                  <>
                    <Link
                      href="/klinichni-prouchvaniya/nameri-klinichno-prouchvane"
                      className="text-sm font-normal text-gray-700 hover:text-[#04737d] transition-colors whitespace-nowrap"
                    >
                      Намери клинично проучване
                    </Link>
                    <Link
                      href="/klinichni-prouchvaniya#registration"
                      className="text-sm font-normal text-gray-700 hover:text-[#04737d] transition-colors whitespace-nowrap"
                    >
                      Регистрация
                    </Link>
                  </>
                )}

                {/* Здравна информация - Dropdown Desktop (Hover) - Show ONLY outside Clinical Trials */}
                {!isClinicalTrialsSection && (
                  <div
                  className="relative group"
                  onMouseEnter={() => setHealthInfoDropdownOpen(true)}
                  onMouseLeave={() => setHealthInfoDropdownOpen(false)}
                >
                  <button className="flex items-center text-sm font-normal text-gray-700 hover:text-[#04737d] transition-colors whitespace-nowrap">
                    Здравна информация
                    <ChevronDownIcon
                      className={`ml-1 h-4 w-4 hover:text-[#04737d] transition-all ${
                        healthInfoDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  <div
                    className={`absolute left-0 z-50 mt-3 w-64 origin-top-left rounded-xl bg-white shadow-2xl ring-1 ring-black/5 transition-all duration-200 ${
                      healthInfoDropdownOpen
                        ? "opacity-100 scale-100 visible"
                        : "opacity-0 scale-95 invisible"
                    }`}
                  >
                    <div className="p-2">
                      {healthInfoMenu.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="group flex items-center rounded-lg px-3 py-3 text-sm transition-colors text-gray-700 hover:bg-[#04737d]/5 hover:text-[#04737d]"
                        >
                          <div className="flex items-center">
                            <div className="mr-3 h-2 w-2 rounded-full bg-gray-300 group-hover:bg-[#04737d] transition-colors"></div>
                            <span className="font-normal">{item.name}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                  </div>
                )}

                {/* Останалите страници - Hide in Clinical Trials section */}
                {!isClinicalTrialsSection && navigation.pages.slice(1).map((page) => (
                  <Link
                    key={page.name}
                    href={page.href}
                    className="text-sm font-normal text-gray-700 hover:text-[#04737d] transition-colors whitespace-nowrap"
                  >
                    {page.name}
                  </Link>
                ))}

                {/* Пациенти - outside clinical */}
                {!isClinicalTrialsSection && !isPatientsPage && (
                  <Link
                    href="/klinichni-prouchvaniya/patsienti"
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-[#04737d] hover:bg-[#035057] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <UserGroupIcon className="h-4 w-4 flex-shrink-0" />
                    Пациенти
                  </Link>
                )}

                {/* Здрави доброволци - Show ONLY outside Clinical Trials and NOT on its own page */}
                {!isClinicalTrialsSection && !isHealthyVolunteersPage && (
                  <Link
                    href="/klinichni-prouchvaniya/zdravi-dobrovoltsi"
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#202020] bg-[#fd9300] hover:bg-[#ffab33] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <HeartIcon className="h-4 w-4 flex-shrink-0" />
                    <span className="hidden 2xl:inline">Здрави доброволци</span>
                    <span className="inline 2xl:hidden">Доброволци</span>
                  </Link>
                )}

                {/* Search Button - Desktop */}
                <div className="ml-3 pl-3 border-l border-gray-300">
                  <SearchButton />
                </div>
              </div>
            </div>

            {/* Auth Buttons - Desktop */}
            <div className="hidden xl:flex items-center justify-end gap-2">
              {/* Пациенти + Доброволци in clinical section */}
              {isClinicalTrialsSection && !isPatientsPage && (
                <Link
                  href="/klinichni-prouchvaniya/patsienti"
                  className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-[#04737d] hover:bg-[#035057] rounded-lg transition-colors whitespace-nowrap"
                >
                  <UserGroupIcon className="h-4 w-4 flex-shrink-0" />
                  Пациенти
                </Link>
              )}
              {isClinicalTrialsSection && !isHealthyVolunteersPage && (
                <Link
                  href="/klinichni-prouchvaniya/zdravi-dobrovoltsi"
                  className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#202020] bg-[#fd9300] hover:bg-[#ffab33] rounded-lg transition-colors whitespace-nowrap"
                >
                  <HeartIcon className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden 2xl:inline">Здрави доброволци</span>
                  <span className="inline 2xl:hidden">Доброволци</span>
                </Link>
              )}

              {/* Клинични проучвания - само за логнати, скрит на клинични страниците */}
              {!loading && isAuthenticated && !isClinicalTrialsSection && (
                <Link
                  href="/klinichni-prouchvaniya"
                  className="flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#187a84] to-[#04737d] hover:from-[#04737d] hover:to-[#035057] rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                  title="Клинични проучвания"
                >
                  <BeakerIcon className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden 2xl:inline whitespace-nowrap">Клинични проучвания</span>
                </Link>
              )}

              {/* Auth Buttons */}
              {!loading && (
                <>
                  {isAuthenticated && user ? (
                    <>
                      {/* User Menu Dropdown */}
                      <Menu as="div" className="relative">
                        <MenuButton className="flex items-center gap-1 2xl:gap-2 p-2 2xl:px-3 2xl:py-2 hover:bg-gray-50 rounded-lg transition-colors">
                          <UserCircleIcon className="h-6 w-6 text-[#04737d]" />
                          <span className="hidden 2xl:inline text-sm font-normal text-gray-700">
                            {user.first_name || user.username}
                          </span>
                          <ChevronDownIcon className="h-4 w-4 text-gray-500" />
                        </MenuButton>

                        <MenuItems
                          transition
                          className="absolute right-0 z-50 mt-2 w-56 origin-top-right rounded-xl bg-white shadow-xl ring-1 ring-black/5 transition duration-200 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 focus:outline-none"
                        >
                          <div className="p-2">
                            {/* User Info */}
                            <div className="px-3 py-3 border-b border-gray-100">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {user.first_name} {user.last_name}
                              </p>
                              <p className="text-xs text-gray-500 truncate mt-0.5">
                                {user.email}
                              </p>
                            </div>
                            {/* Logout */}
                            <MenuItem>
                              {({ focus }) => (
                                <button
                                  onClick={logout}
                                  className={`${
                                    focus
                                      ? "bg-red-50 text-red-700"
                                      : "text-red-600"
                                  } group flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors mt-1`}
                                >
                                  <ArrowRightOnRectangleIcon className="h-5 w-5" />
                                  Изход
                                </button>
                              )}
                            </MenuItem>
                          </div>
                        </MenuItems>
                      </Menu>
                    </>
                  ) : (
                    <>
                      {/* Login Button */}
                      <Link
                        href="/login"
                        className="flex items-center justify-center gap-1.5 p-2 2xl:px-4 2xl:py-2 text-sm font-normal text-gray-700 hover:text-[#04737d] hover:bg-[#04737d]/5 rounded-lg transition-colors"
                        title="Вход"
                      >
                        <ArrowRightOnRectangleIcon className="h-5 w-5" />
                        <span className="hidden 2xl:inline">Вход</span>
                      </Link>
                      {/* Register Button */}
                      <Link
                        href="/register"
                        className="flex items-center justify-center gap-1.5 p-2 2xl:px-4 2xl:py-2 text-sm font-normal text-white bg-[#04737d] hover:bg-[#035057] rounded-lg transition-colors"
                        title="Регистрация"
                      >
                        <UserCircleIcon className="h-5 w-5" />
                        <span className="hidden 2xl:inline">Регистрация</span>
                      </Link>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
}
