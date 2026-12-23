"use client";

import Link from "next/link";
import { useState } from "react";

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <div className="relative px-5 pt-5">
        <div className="relative bg-[#04737d] rounded-2xl md:rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px] md:min-h-[550px]">
            {/* Left: Content */}
            <div className="relative z-10 flex flex-col justify-center py-12 md:py-16 lg:py-20">
              <div className="w-[90%] md:w-[80%] mx-auto max-w-xl">
                {/* Small title */}
                <p className="text-xs md:text-sm font-normal tracking-[0.2em] text-white/90 mb-5 md:mb-6 uppercase">
                  ZDRAVEIBOLEST.BG
                </p>

                {/* Main heading */}
                <h1 className="text-3xl md:text-4xl lg:text-[2.65rem] font-bold text-white mb-5 md:mb-6 leading-tight">
                  Всичко за здравето и болестите – на разбираем език
                </h1>

                {/* Description */}
                <p className="text-base md:text-base lg:text-[1.05rem] text-white/95 mb-8 md:mb-9 leading-relaxed">
                  Нашата мисия е да направим медицината по-достъпна и по-разбираема.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setVideoOpen(true)}
                    className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#fd9300] hover:bg-[#e48400] text-[#202020] text-base font-medium rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Научи повече
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Image with decorative elements */}
            <div className="relative h-[150px] md:h-[250px] lg:h-auto">
              <img src="/Hero-Element-3.svg" alt="" className="absolute bottom-0 right-0 h-auto z-0" />
              <img
                src="/Hero-Element-1.svg"
                alt=""
                className="absolute bottom-0 left-0 w-72 md:w-96 lg:w-[28rem] xl:w-[32rem] h-auto z-10"
                style={{ transform: "translateX(-20%) translateY(40%)" }}
              />
              <picture>
                <source
                  media="(min-width: 1024px)"
                  type="image/webp"
                  srcSet="/hero-woman-400.webp 400w, /hero-woman-800.webp 799w"
                  sizes="360px"
                />
                <source media="(min-width: 1024px)" srcSet="/hero-woman-bg.png" />
                <img
                  src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
                  alt="Усмихната жена"
                  fetchPriority="high"
                  className="hidden lg:block absolute bottom-0 left-0 lg:left-8 xl:left-32 h-[85%] md:h-[90%] lg:h-[95%] w-auto z-30"
                />
              </picture>
              <img
                src="/Hero-Element-2.svg"
                alt=""
                className="absolute bottom-0 right-20 md:bottom-0 md:right-30 lg:bottom-0 lg:right-40 xl:right-50 w-32 md:w-40 lg:w-48 xl:w-56 h-auto z-20"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setVideoOpen(false)}
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <video
              className="w-full aspect-video"
              controls
              autoPlay
              src="/zdraveibolest-video.mp4"
            />
          </div>
        </div>
      )}
    </>
  );
}
