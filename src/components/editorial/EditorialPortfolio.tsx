"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import "./editorial.css";
import { SectionId } from "../../domain/portfolio/entities";
import { usePortfolioState } from "../../application/portfolio/usePortfolioState";
import {
  cultureData,
  customSectionsData,
  editorialArticles,
  editorialCopy,
  editorialProjects,
  editorialQuotes,
  portfolioMeta,
  projectCategories,
} from "../../infrastructure/portfolio/portfolioRepository";
import { SectionHeader } from "./atoms/SectionHeader";
import sectionRegistry from "../../infrastructure/portfolio/sectionRegistry.json";
import { resumeDownloader } from "../../helper/ResumeDownloader";
import { Masthead } from "./molecules/Masthead";
import { SectionNavBar } from "./molecules/SectionNavBar";
import { MottoSwipeDeck } from "./molecules/MottoSwipeDeck";
import {
  ArchiveListRow,
  SectionListView,
} from "./molecules/SectionListView";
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

const SECTION_ROUTES: Record<SectionId, string> = {
  "sec-about": "/",
  "sec-projects": "/projects",
  "sec-blog": "/notes",
  "sec-skills": "/skills",
  "sec-love": "/favs",
  "sec-contact": "/cvs",
};

interface EditorialPortfolioProps {
  initialSection?: SectionId;
}

export default function EditorialPortfolio({
  initialSection = "sec-about",
}: EditorialPortfolioProps) {
  const router = useRouter();
  const pathname = usePathname();
  const state = usePortfolioState(initialSection);
  const [archiveSection, setArchiveSection] = useState<SectionId | null>(null);
  const t = editorialCopy[state.lang] as Record<string, string>;
  const quotes = editorialQuotes[state.lang];

  const handleNavSelect = (id: SectionId) => {
    setArchiveSection(null);
    state.selectSection(id);
    const targetRoute = SECTION_ROUTES[id];
    if (targetRoute && pathname !== targetRoute) {
      router.push(targetRoute);
    }
  };

  const openListView = (id: SectionId) => {
    setArchiveSection(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getArchiveData = (
    secId: SectionId
  ): { kicker: string; title: string; rows: ArchiveListRow[] } => {
    switch (secId) {
      case "sec-about":
        return {
          kicker: t.sec1Kicker,
          title: t.sec1Title,
          rows: [
            {
              id: "about-1",
              tag: t.dossierRoleLbl,
              title: t.dossierRoleVal,
              description: t.heroQuote,
            },
            {
              id: "about-2",
              tag: t.dossierStackLbl,
              title: t.dossierStackVal,
              description: `${t.cap0Body}`,
            },
            {
              id: "about-3",
              tag: t.dossierLocLbl,
              title: t.dossierLocVal,
              description: t.statusWork,
            },
            {
              id: "about-4",
              tag: t.dossierMailLbl,
              title: portfolioMeta.email,
              description: `${portfolioMeta.github} • ${portfolioMeta.linkedin}`,
              href: `mailto:${portfolioMeta.email}`,
            },
          ],
        };
      case "sec-projects":
        return {
          kicker: t.sec2Kicker,
          title: t.sec2Title,
          rows: editorialProjects[state.lang].map((p) => ({
            id: p.slug,
            tag: `${p.kicker} • ${p.category.toUpperCase()}`,
            title: p.title,
            subtitle: `${p.subtitle} — ${p.stack}`,
            description: p.desc,
            metaRight: `${p.year} • ${p.role}`,
            href: p.link,
          })),
        };
      case "sec-blog":
        return {
          kicker: t.sec3Kicker,
          title: t.sec3Title,
          rows: editorialArticles[state.lang].map((a, i) => ({
            id: `art-${i}`,
            tag: a.meta,
            title: a.title,
            description: a.summary,
            metaRight: `${a.sections.length} SECTIONS`,
            onSelect: () => {
              handleNavSelect("sec-blog");
            },
          })),
        };
      case "sec-skills":
        return {
          kicker: t.sec4Kicker,
          title: t.sec4Title,
          rows: [
            {
              id: "sk-1",
              tag: "01 // CORE LANGUAGES",
              title: t.cap0Title,
              subtitle: "KOTLIN • GOLANG • PYTHON • TS • PHP",
              description: t.cap0Body,
            },
            {
              id: "sk-2",
              tag: "02 // FRAMEWORKS & ARCHITECTURE",
              title: t.cap1Title,
              subtitle: "ANDROID MVVM • NEXT.JS • LARAVEL • GRAPHQL",
              description: t.cap1Body,
            },
            {
              id: "sk-3",
              tag: "03 // INFRASTRUCTURE & OPS",
              title: t.cap2Title,
              subtitle: "LINUX • DOCKER • NETWORKING • FIREBASE",
              description: t.cap2Body,
            },
          ],
        };
      case "sec-love": {
        const cul = cultureData[state.lang];
        return {
          kicker: cul.kicker,
          title: "Things I Love — Full Index",
          rows: [
            ...cul.things.map((item, i) => ({
              id: `thing-${i}`,
              tag: `01 // ${cul.c1Title.toUpperCase()}`,
              title: item.title,
              subtitle: item.subtitle,
              description: `${item.philosophy} ${item.quote}`,
              metaRight: item.meta,
            })),
            ...cul.films.map((item, i) => ({
              id: `film-${i}`,
              tag: `02 // ${cul.c2Title.toUpperCase()}`,
              title: item.title,
              subtitle: item.subtitle,
              description: `${item.philosophy} ${item.quote}`,
              metaRight: item.meta,
            })),
            ...cul.songs.map((item, i) => ({
              id: `song-${i}`,
              tag: `03 // ${cul.c3Title.toUpperCase()}`,
              title: `${item.title} — ${item.subtitle}`,
              subtitle: item.meta,
              description: `${item.philosophy} ${item.quote}`,
              metaRight: item.duration,
            })),
          ],
        };
      }
      case "sec-contact":
      default:
        return {
          kicker: t.sec5Kicker,
          title: t.sec5Title,
          rows: portfolioMeta.experiences.map((exp, i) => ({
            id: `exp-${i}`,
            tag: exp.period,
            title: exp.role,
            subtitle: exp.company,
            description: exp.description,
            metaRight: exp.techStack?.join(" • "),
          })),
        };
    }
  };

  const navItems: { id: SectionId; label: string }[] = sectionRegistry
    .filter((s) => s.enabled)
    .map((s) => ({
      id: s.id as SectionId,
      label: (t as Record<string, string>)[s.navKey] ?? s.id.toUpperCase(),
    }));

  return (
    <div className="ed-page">
      <Masthead
        brandName={portfolioMeta.brandName}
        editionLabel={portfolioMeta.editionLabel}
        lang={state.lang}
        onChangeLang={state.setLang}
        showAll={state.showAll}
        onToggleShowAll={() => {
          setArchiveSection(null);
          state.toggleShowAll();
        }}
        nightMode={state.nightMode}
        onToggleNightMode={state.toggleNightMode}
        liveDate={state.liveDate}
        labels={{
          statusWork: t.statusWork,
          btnShowAll: t.btnShowAll,
          btnInvert: t.btnInvert,
        }}
      />

      <SectionNavBar
        items={navItems}
        activeSection={state.activeSection}
        showAll={state.showAll}
        onSelectSection={handleNavSelect}
        locationBadge={t.locationBadge}
        scrollProgress={state.scrollProgress}
      />

      <AnimatePresence mode="wait" custom={state.sectionDir}>
        {archiveSection ? (
          <motion.div
            key={`archive-${archiveSection}-${state.lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {(() => {
              const arch = getArchiveData(archiveSection);
              return (
                <SectionListView
                  kicker={arch.kicker}
                  title={arch.title}
                  backLabel={t.closeListBtn || "← BACK"}
                  onBack={() => setArchiveSection(null)}
                  rows={arch.rows}
                />
              );
            })()}
          </motion.div>
        ) : (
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
              copy={t as typeof editorialCopy["id"]}
              email={portfolioMeta.email}
              onNavigate={handleNavSelect}
              onViewAll={() => openListView("sec-about")}
            />
          )}

          {state.isSectionVisible("sec-projects") && (
            <ProjectsSection
              lang={state.lang}
              projects={editorialProjects[state.lang]}
              categories={projectCategories}
              copy={t as typeof editorialCopy["id"]}
              onViewAll={() => openListView("sec-projects")}
            />
          )}

          {state.isSectionVisible("sec-blog") && (
            <JournalSection
              articles={editorialArticles[state.lang]}
              copy={t as typeof editorialCopy["id"]}
              onViewAll={() => openListView("sec-blog")}
            />
          )}

          {state.isSectionVisible("sec-skills") && (
            <SkillsSection
              copy={t as typeof editorialCopy["id"]}
              onViewAll={() => openListView("sec-skills")}
            />
          )}

          {state.isSectionVisible("sec-love") && (
            <ThingsILoveSection
              lang={state.lang}
              data={cultureData[state.lang]}
              viewAllLabel={t.viewAllBtn}
              onViewAll={() => openListView("sec-love")}
            />
          )}

          {state.isSectionVisible("sec-contact") && (
            <ContactSection
              experiences={portfolioMeta.experiences}
              email={portfolioMeta.email}
              onDownloadResume={() =>
                resumeDownloader(
                  portfolioMeta.cvFileName,
                  portfolioMeta.cvDownloadName,
                  portfolioMeta.cvUpdatedAt
                )
              }
              copy={t as typeof editorialCopy["id"]}
              onViewAll={() => openListView("sec-contact")}
            />
          )}

          {sectionRegistry
            .filter(
              (s) =>
                s.enabled &&
                ![
                  "sec-about",
                  "sec-projects",
                  "sec-blog",
                  "sec-skills",
                  "sec-love",
                  "sec-contact",
                ].includes(s.id)
            )
            .map((s) => {
              const secId = s.id as SectionId;
              const custom = customSectionsData[state.lang]?.[s.id];
              if (!state.isSectionVisible(secId) || !custom) return null;
              return (
                <section key={s.id} id={s.id} className="ed-section">
                  <SectionHeader
                    kicker={custom.kicker}
                    title={custom.title}
                    hint={custom.hint}
                  />
                  <p className="ed-pull-quote">{custom.body}</p>
                </section>
              );
            })}
        </motion.div>
        )}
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
        onSelectSection={handleNavSelect}
        github={portfolioMeta.github}
        linkedin={portfolioMeta.linkedin}
        email={portfolioMeta.email}
        copy={t as typeof editorialCopy["id"]}
      />
    </div>
  );
}
