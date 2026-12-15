"use client";

import { useEffect, useState } from "react";
import { PanInfo } from "framer-motion";
import { Lang, SectionId } from "../../domain/portfolio/entities";
import { editorialQuotes } from "../../infrastructure/portfolio/portfolioRepository";
import sectionRegistry from "../../infrastructure/portfolio/sectionRegistry.json";

export const SECTION_ORDER: SectionId[] = sectionRegistry
  .filter((s) => s.enabled)
  .map((s) => s.id as SectionId);

export function usePortfolioState(initialSection: SectionId = "sec-about") {
  const [lang, setLang] = useState<Lang>("id");
  const [activeSection, setActiveSection] = useState<SectionId>(initialSection);
  const [sectionDir, setSectionDir] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [nightMode, setNightMode] = useState(false);

  const [quoteIdx, setQuoteIdx] = useState(0);
  const [quoteDir, setQuoteDir] = useState(1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [liveDate, setLiveDate] = useState("");

  useEffect(() => {
    const formatToday = () =>
      new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
        .format(new Date())
        .toUpperCase();

    setLiveDate(formatToday());
    const timer = window.setInterval(() => {
      setLiveDate(formatToday());
    }, 60_000);

    return () => window.clearInterval(timer);
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (nightMode) {
      document.body.classList.add("night");
    } else {
      document.body.classList.remove("night");
    }
    return () => document.body.classList.remove("night");
  }, [nightMode]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeSection, showAll]);

  const selectSection = (id: SectionId) => {
    const oldIdx = SECTION_ORDER.indexOf(activeSection);
    const newIdx = SECTION_ORDER.indexOf(id);
    setSectionDir(newIdx >= oldIdx ? 1 : -1);
    setShowAll(false);
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSectionDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (showAll) return;
    const idx = SECTION_ORDER.indexOf(activeSection);
    if (info.offset.x < -70 && idx < SECTION_ORDER.length - 1) {
      selectSection(SECTION_ORDER[idx + 1]);
    } else if (info.offset.x > 70 && idx > 0) {
      selectSection(SECTION_ORDER[idx - 1]);
    }
  };

  const totalQuotes = editorialQuotes[lang].length;

  const stepQuote = (delta: number) => {
    setQuoteDir(delta >= 0 ? 1 : -1);
    setQuoteIdx((prev) => (prev + delta + totalQuotes) % totalQuotes);
  };

  const handleQuoteDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50) stepQuote(1);
    else if (info.offset.x > 50) stepQuote(-1);
  };

  return {
    lang,
    setLang,
    activeSection,
    sectionDir,
    showAll,
    toggleShowAll: () => setShowAll((prev) => !prev),
    nightMode,
    toggleNightMode: () => setNightMode((prev) => !prev),
    quoteIdx,
    quoteDir,
    scrollProgress,
    liveDate,
    selectSection,
    handleSectionDragEnd,
    stepQuote,
    handleQuoteDragEnd,
    isSectionVisible: (id: SectionId) => showAll || activeSection === id,
  };
}
