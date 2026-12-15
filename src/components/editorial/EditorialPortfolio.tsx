"use client";

import { AnimatePresence, motion } from "framer-motion";
import "./editorial.css";
import { SectionId } from "../../domain/portfolio/entities";
import { usePortfolioState } from "../../application/portfolio/usePortfolioState";
import {
  cultureData,
  editorialArticles,
  editorialCopy,
  editorialProjects,
  editorialQuotes,
  portfolioMeta,
} from "../../infrastructure/portfolio/portfolioRepository";
import { resumeDownloader } from "../../helper/ResumeDownloader";
import { Masthead } from "./molecules/Masthead";
import { SectionNavBar } from "./molecules/SectionNavBar";
import { MottoSwipeDeck } from "./molecules/MottoSwipeDeck";
import { AboutSection } from "./organisms/AboutSection";
import { ProjectsSection } from "./organisms/ProjectsSection";
import { JournalSection } from "./organisms/JournalSection";
import { SkillsSection } from "./organisms/SkillsSection";
import { ThingsILoveSection } from "./organisms/ThingsILoveSection";
import { ContactSection } from "./organisms/ContactSection";
import { EditorialFooter } from "./organisms/EditorialFooter";

const sectionSwipeVariants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? -48 : 48,
    opacity: 0,
  }),
};

interface EditorialPortfolioProps {
  initialSection?: SectionId;
}

export default function EditorialPortfolio({
  initialSection = "sec-about",
}: EditorialPortfolioProps) {
  const state = usePortfolioState(initialSection);
  const t = editorialCopy[state.lang];
  const quotes = editorialQuotes[state.lang];

  const navItems: { id: SectionId; label: string }[] = [
    { id: "sec-about", label: t.navAbout },
    { id: "sec-projects", label: t.navProjects },
    { id: "sec-blog", label: t.navJournal },
    { id: "sec-skills", label: t.navSkills },
    { id: "sec-love", label: t.navLove },
    { id: "sec-contact", label: t.navContact },
  ];

  return (
    <div className="ed-page">
      <Masthead
        brandName={portfolioMeta.brandName}
        editionLabel={portfolioMeta.editionLabel}
        lang={state.lang}
        onChangeLang={state.setLang}
        showAll={state.showAll}
        onToggleShowAll={state.toggleShowAll}
        nightMode={state.nightMode}
        onToggleNightMode={state.toggleNightMode}
        liveDate={state.liveDate}
        labels={t}
      />

      <SectionNavBar
        items={navItems}
        activeSection={state.activeSection}
        showAll={state.showAll}
        onSelectSection={state.selectSection}
        locationBadge={t.locationBadge}
        scrollProgress={state.scrollProgress}
      />

      <AnimatePresence mode="wait" custom={state.sectionDir}>
        <motion.div
          key={state.showAll ? "all-sections" : state.activeSection}
          custom={state.sectionDir}
          variants={sectionSwipeVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          drag={state.showAll ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          onDragEnd={state.handleSectionDragEnd}
          style={{ touchAction: "pan-y" }}
        >
          {state.isSectionVisible("sec-about") && (
            <AboutSection
              copy={t}
              email={portfolioMeta.email}
              onNavigate={state.selectSection}
            />
          )}

          {state.isSectionVisible("sec-projects") && (
            <ProjectsSection projects={editorialProjects[state.lang]} copy={t} />
          )}

          {state.isSectionVisible("sec-blog") && (
            <JournalSection articles={editorialArticles[state.lang]} copy={t} />
          )}

          {state.isSectionVisible("sec-skills") && <SkillsSection copy={t} />}

          {state.isSectionVisible("sec-love") && (
            <ThingsILoveSection lang={state.lang} data={cultureData[state.lang]} />
          )}

          {state.isSectionVisible("sec-contact") && (
            <ContactSection
              experiences={portfolioMeta.experiences}
              email={portfolioMeta.email}
              onDownloadResume={resumeDownloader}
              copy={t}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <MottoSwipeDeck
        lang={state.lang}
        quotes={quotes}
        quoteIdx={state.quoteIdx}
        quoteDir={state.quoteDir}
        onStep={state.stepQuote}
        onDragEnd={state.handleQuoteDragEnd}
        kickerLabel={t.mottoKicker}
        swipeHint={t.swipeHint}
      />

      <EditorialFooter
        brandName={portfolioMeta.brandName}
        navItems={navItems}
        onSelectSection={state.selectSection}
        github={portfolioMeta.github}
        linkedin={portfolioMeta.linkedin}
        email={portfolioMeta.email}
        copy={t}
      />
    </div>
  );
}
