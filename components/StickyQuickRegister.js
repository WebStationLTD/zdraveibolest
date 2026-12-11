"use client";

import { useEffect, useState } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import ParticipationChooser from "./ParticipationChooser";

export default function StickyQuickRegister() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const delayTimer = setTimeout(() => setIsVisible(true), 7500);
    return () => clearTimeout(delayTimer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed left-0 top-[70px] z-40 hidden lg:block">
      <div
        className={`relative rounded-r-2xl border border-l-0 border-gray-200 bg-white shadow-2xl transition-all duration-300 ${
          isMinimized ? "w-12" : "w-[300px]"
        }`}
      >
        <button
          type="button"
          onClick={() => setIsMinimized((current) => !current)}
          className="absolute -right-3 top-14 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#04737d] text-white shadow-lg transition-colors hover:bg-[#035057]"
          aria-label={isMinimized ? "Разгъни" : "Сгъни"}
        >
          {isMinimized ? (
            <ChevronDownIcon className="h-4 w-4 rotate-[-90deg]" />
          ) : (
            <ChevronUpIcon className="h-4 w-4 rotate-[-90deg]" />
          )}
        </button>

        {isMinimized ? (
          <div className="flex flex-col items-center justify-center px-2 py-8">
            <span
              className="whitespace-nowrap text-sm font-semibold text-[#04737d]"
              style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
            >
              Участие
            </span>
          </div>
        ) : (
          <div className="p-5">
            <ParticipationChooser compact />
          </div>
        )}
      </div>
    </div>
  );
}
