"use client";

import { motion } from "framer-motion";
import { SectionId } from "../../../domain/portfolio/entities";
import { EditorialButton } from "../atoms/EditorialButton";
import { SectionHeader } from "../atoms/SectionHeader";

interface AboutSectionProps {
  copy: {
    sec1Kicker: string;
    sec1Title: string;
    updatedDec: string;
    heroHeadlineBefore: string;
    heroHeadlineEm: string;
    heroHeadlineAfter: string;
    heroQuote: string;
    ctaProjects: string;
    ctaCv: string;
    dossierRoleLbl: string;
    dossierRoleVal: string;
    dossierStackLbl: string;
    dossierStackVal: string;
    dossierLocLbl: string;
    dossierLocVal: string;
    dossierMailLbl: string;
    viewAllBtn?: string;
  };
  email: string;
  onNavigate: (id: SectionId) => void;
  onViewAll?: () => void;
}

export function AboutSection({
  copy,
  email,
  onNavigate,
  onViewAll,
}: AboutSectionProps) {
  return (
    <section id="sec-about" className="ed-section">
      <SectionHeader
        kicker={copy.sec1Kicker}
        title={copy.sec1Title}
        hint={copy.updatedDec}
        animatedRule
        actionLabel={copy.viewAllBtn}
        onAction={onViewAll}
      />

      <div className="ed-about-grid">
        <div>
          <h1 className="font-editorial-serif ed-hero-headline ed-ink-stagger-1">
            {copy.heroHeadlineBefore}
            <em>{copy.heroHeadlineEm}</em>
            {copy.heroHeadlineAfter}
          </h1>
          <p className="ed-pull-quote ed-ink-stagger-2">{copy.heroQuote}</p>
          <div
            className="ed-ink-stagger-3"
            style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
          >
            <EditorialButton variant="solid" onClick={() => onNavigate("sec-projects")}>
              {copy.ctaProjects}
            </EditorialButton>
            <EditorialButton variant="ghost" onClick={() => onNavigate("sec-contact")}>
              {copy.ctaCv}
            </EditorialButton>
          </div>
        </div>

        <motion.aside
          className="ed-dossier-box ed-dossier-clipper"
          initial={{ opacity: 0, y: -26, rotate: 2.5 }}
          animate={{ opacity: 1, y: 0, rotate: -1.8 }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
          whileHover={{ rotate: -0.6, y: -3, scale: 1.01 }}
          whileDrag={{ rotate: 1.2, scale: 1.03 }}
          drag
          dragSnapToOrigin
          dragElastic={0.35}
          dragConstraints={{ top: -28, bottom: 28, left: -28, right: 28 }}
        >
          <motion.svg
            className="ed-dossier-pin"
            viewBox="0 0 24 44"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            animate={{ rotate: [0, -5, 3, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path
              d="M16 14V31C16 35.4 12.4 39 8 39C3.6 39 0 35.4 0 31V10C0 4.5 4.5 0 10 0C15.5 0 20 4.5 20 10V28C20 30.8 17.8 33 15 33C12.2 33 10 30.8 10 28V12"
              transform="translate(2,2)"
            />
          </motion.svg>
          <div className="ed-dossier-row">
            <span className="font-editorial-mono">{copy.dossierRoleLbl}</span>
            <strong>{copy.dossierRoleVal}</strong>
          </div>
          <div className="ed-dossier-row">
            <span className="font-editorial-mono">{copy.dossierStackLbl}</span>
            <strong>{copy.dossierStackVal}</strong>
          </div>
          <div className="ed-dossier-row">
            <span className="font-editorial-mono">{copy.dossierLocLbl}</span>
            <strong>{copy.dossierLocVal}</strong>
          </div>
          <div className="ed-dossier-row">
            <span className="font-editorial-mono">{copy.dossierMailLbl}</span>
            <strong>{email}</strong>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
