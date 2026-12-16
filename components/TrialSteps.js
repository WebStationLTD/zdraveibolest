"use client";

import { useEffect, useRef, useState } from "react";

function d(px) {
  return `calc(${px} / 1884 * 100cqi)`;
}

function Rich({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return <span key={index}>{part}</span>;
  });
}

function readStops(track) {
  const slides = [...track.querySelectorAll("[data-slide]")];
  const stride = slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : slides[0]?.offsetWidth || 0;
  const max = Math.max(0, track.scrollWidth - track.clientWidth);
  const visible = stride > 0 ? Math.max(1, Math.round((track.clientWidth + 1) / stride)) : slides.length;
  const stops = Math.max(1, slides.length - visible + 1);
  return { stride, max, stops };
}

function nearestStop(track) {
  const { stride, max, stops } = readStops(track);
  if (stops <= 1 || stride <= 0) return 0;
  if (track.scrollLeft >= max - 4) return stops - 1;
  return Math.min(stops - 1, Math.round(track.scrollLeft / stride));
}

export default function TrialSteps({ steps, label = "Стъпки на проучването", itemLabel = "Стъпка" }) {
  const trackRef = useRef(null);
  const statusRef = useRef(null);
  const previousRef = useRef(null);
  const nextRef = useRef(null);
  const pendingRef = useRef(null);
  const requestedLeftRef = useRef(null);
  const announcedRef = useRef(null);
  const movedRef = useRef(false);
  const [active, setActive] = useState(0);
  const [stops, setStops] = useState(1);
  const total = steps.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let frame = 0;
    const onScroll = () => {
      if (pendingRef.current != null) return;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setActive(nearestStop(track));
      });
    };

    const settle = () => {
      if (
        pendingRef.current != null &&
        requestedLeftRef.current != null &&
        Math.abs(track.scrollLeft - requestedLeftRef.current) > 3
      ) {
        return;
      }
      const index = pendingRef.current ?? nearestStop(track);
      pendingRef.current = null;
      requestedLeftRef.current = null;
      setActive(index);
      if (movedRef.current && announcedRef.current !== index) {
        announcedRef.current = index;
        const { stops: count } = readStops(track);
        if (statusRef.current) statusRef.current.textContent = `Позиция ${index + 1} от ${count}`;
      }
    };

    let debounce;
    const onScrollEnd = () => settle();
    const onScrollDebounced = () => {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(settle, 80);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    if ("onscrollend" in track) track.addEventListener("scrollend", onScrollEnd);
    else track.addEventListener("scroll", onScrollDebounced, { passive: true });

    const syncStops = () => {
      const { stops: count } = readStops(track);
      setStops(count);
      setActive(nearestStop(track));
    };
    syncStops();
    window.addEventListener("resize", syncStops);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(debounce);
      window.removeEventListener("resize", syncStops);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("scrollend", onScrollEnd);
      track.removeEventListener("scroll", onScrollDebounced);
    };
  }, [total]);

  function scrollToIndex(index, fromButton) {
    const track = trackRef.current;
    if (!track) return;
    const { stride, max, stops: count } = readStops(track);
    const next = Math.min(count - 1, Math.max(0, index));
    movedRef.current = true;
    pendingRef.current = next;
    setActive(next);
    const left = Math.min(next * stride, max);
    requestedLeftRef.current = left;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    if (next === 0 && fromButton === previousRef.current) nextRef.current?.focus();
    if (next === count - 1 && fromButton === nextRef.current) previousRef.current?.focus();
    if (Math.abs(track.scrollLeft - left) < 2 && statusRef.current) {
      pendingRef.current = null;
      announcedRef.current = next;
      statusRef.current.textContent = `Позиция ${next + 1} от ${count}`;
    }
  }

  function stepBy(direction, fromButton) {
    const track = trackRef.current;
    if (!track) return;
    const { stops: count } = readStops(track);
    const current = pendingRef.current ?? nearestStop(track);
    const index = Math.min(count - 1, Math.max(0, current + direction));
    if (index === current) return;
    scrollToIndex(index, fromButton);
  }

  const cardWidth = `calc((100% - ${d(30)} * 2) / 3)`;

  return (
    <div role="region" aria-roledescription="карусел" aria-label={label}>
      <div style={{ position: "relative" }}>
        <span
          aria-hidden="true"
          style={{ position: "absolute", left: 0, right: 0, top: d(25), height: d(1), background: "#04737D" }}
        />
        <div
          ref={trackRef}
          tabIndex={0}
          aria-label={label}
          className="[scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04737d]"
          style={{
            display: "flex",
            gap: d(30),
            paddingTop: d(61),
            overflowX: "auto",
            overflowY: "clip",
            scrollSnapType: "x mandatory",
            overscrollBehaviorX: "contain",
            touchAction: "manipulation",
          }}
        >
          {steps.map((step, index) => (
            <article
              key={step.title}
              data-slide=""
              role="group"
              aria-roledescription="слайд"
              aria-label={`${index + 1} от ${total}`}
              style={{
                position: "relative",
                boxSizing: "border-box",
                flex: `0 0 ${cardWidth}`,
                scrollSnapAlign: "start",
                minHeight: d(376),
                padding: `${d(42)} ${d(24)} ${d(26)}`,
                background: "#fff",
                border: "1px solid #47C8CE",
                borderRadius: d(16),
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: d(-57),
                  width: d(42),
                  height: d(42),
                  borderRadius: "50%",
                  background: "#04737D",
                  border: `${d(4)} solid #DAF0F2`,
                  color: "#fff",
                  fontSize: d(16),
                  lineHeight: d(34),
                  textAlign: "center",
                }}
              >
                {index + 1}
              </span>
              <p style={{ margin: 0, fontWeight: 700, fontSize: d(12), lineHeight: d(18), letterSpacing: d(0.96), color: "#00A4B2", textTransform: "uppercase" }}>
                {itemLabel} {index + 1}
              </p>
              <h3 style={{ margin: `${d(11)} 0 0`, fontWeight: 700, fontSize: d(19), lineHeight: d(28), color: "#212529" }}>{step.title}</h3>
              {step.paragraphs.map((paragraph) => (
                <p key={paragraph} style={{ margin: `${d(12)} 0 0`, fontWeight: 400, fontSize: d(14), lineHeight: d(22), color: "#212529" }}>
                  <Rich text={paragraph} />
                </p>
              ))}
            </article>
          ))}
        </div>
      </div>

      <p ref={statusRef} className="sr-only" role="status" aria-live="polite" />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: d(8), marginTop: d(28) }}>
        <button
          ref={previousRef}
          type="button"
          aria-label="Предишна стъпка"
          disabled={active === 0 || stops <= 1}
          onClick={(event) => stepBy(-1, event.currentTarget)}
          className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04737d] disabled:opacity-40"
          style={{
            width: d(44),
            height: d(44),
            border: "1px solid #04737D",
            borderRadius: "50%",
            background: "#fff",
            color: "#04737D",
            cursor: active === 0 || stops <= 1 ? "default" : "pointer",
            touchAction: "manipulation",
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: d(18), height: d(18), margin: "0 auto" }} fill="none">
            <path d="M14.5 6.5 9 12l5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <nav aria-label="Избор на стъпка" style={{ display: "flex", alignItems: "center" }}>
          {Array.from({ length: stops }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Позиция ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => scrollToIndex(index)}
              className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04737d]"
              style={{
                width: d(44),
                height: d(44),
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: 0,
                padding: 0,
                background: "transparent",
                cursor: "pointer",
                touchAction: "manipulation",
              }}
            >
              <span
                style={{
                  display: "block",
                  width: active === index ? d(22) : d(8),
                  height: d(8),
                  borderRadius: 999,
                  background: active === index ? "#04737D" : "#5B6565",
                }}
              />
            </button>
          ))}
        </nav>
        <button
          ref={nextRef}
          type="button"
          aria-label="Следваща стъпка"
          disabled={active === stops - 1 || stops <= 1}
          onClick={(event) => stepBy(1, event.currentTarget)}
          className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04737d] disabled:opacity-40"
          style={{
            width: d(44),
            height: d(44),
            border: "1px solid #04737D",
            borderRadius: "50%",
            background: "#fff",
            color: "#04737D",
            cursor: active === stops - 1 || stops <= 1 ? "default" : "pointer",
            touchAction: "manipulation",
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: d(18), height: d(18), margin: "0 auto" }} fill="none">
            <path d="M9.5 6.5 15 12l-5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
