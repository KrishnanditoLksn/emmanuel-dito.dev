import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { EditorialQuote, Lang } from "../../../domain/portfolio/entities";
import { EditorialButton } from "../atoms/EditorialButton";

const swipeVariants = {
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

interface MottoSwipeDeckProps {
  lang: Lang;
  quotes: EditorialQuote[];
  quoteIdx: number;
  quoteDir: number;
  onStep: (delta: number) => void;
  onDragEnd: (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => void;
  kickerLabel: string;
  swipeHint: string;
}

export function MottoSwipeDeck({
  lang,
  quotes,
  quoteIdx,
  quoteDir,
  onStep,
  onDragEnd,
  kickerLabel,
  swipeHint,
}: MottoSwipeDeckProps) {
  const current = quotes[quoteIdx] ?? quotes[0];

  return (
    <div className="ed-motto-band">
      <div className="ed-motto-top">
        <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
          {kickerLabel} // {String(quoteIdx + 1).padStart(2, "0")} /{" "}
          {String(quotes.length).padStart(2, "0")} — {swipeHint}
        </span>
        <div className="ed-motto-controls font-editorial-mono">
          <EditorialButton
            variant="ghost"
            onClick={() => onStep(-1)}
            aria-label="Previous quote"
          >
            ←
          </EditorialButton>
          <EditorialButton
            variant="ghost"
            onClick={() => onStep(1)}
            aria-label="Next quote"
          >
            →
          </EditorialButton>
        </div>
      </div>

      <AnimatePresence mode="wait" custom={quoteDir}>
        <motion.div
          key={`${lang}-${quoteIdx}`}
          className="ed-motto-stage"
          custom={quoteDir}
          variants={swipeVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.22}
          onDragEnd={onDragEnd}
        >
          <p className="ed-motto-text">
            “{current.text}
            <span>”</span>
          </p>
          <span className="font-editorial-mono ed-motto-author">
            — {current.author}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
