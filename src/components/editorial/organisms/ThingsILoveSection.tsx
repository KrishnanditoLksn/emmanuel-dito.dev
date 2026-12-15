import { useState } from "react";
import {
  CultureCategory,
  CultureCollection,
  Lang,
} from "../../../domain/portfolio/entities";
import { EqualizerBars } from "../atoms/EqualizerBars";
import { SectionHeader } from "../atoms/SectionHeader";
import { CultureDetailPanel } from "../molecules/CultureDetailPanel";

interface ThingsILoveSectionProps {
  lang: Lang;
  data: CultureCollection;
  viewAllLabel?: string;
  onViewAll?: () => void;
}

export function ThingsILoveSection({
  lang,
  data,
  viewAllLabel,
  onViewAll,
}: ThingsILoveSectionProps) {
  const [selected, setSelected] = useState<{
    type: CultureCategory;
    idx: number;
  }>({ type: "song", idx: 0 });

  const nowPlayingIdx = selected.type === "song" ? selected.idx : 0;
  const nowPlaying = data.songs[nowPlayingIdx] ?? data.songs[0];

  const activeItem =
    selected.type === "thing"
      ? data.things[selected.idx]
      : selected.type === "film"
      ? data.films[selected.idx]
      : data.songs[selected.idx];

  const detailKicker =
    selected.type === "thing"
      ? `01 // ${data.c1Title.toUpperCase()}`
      : selected.type === "film"
      ? `02 // ${data.c2Title.toUpperCase()}`
      : `03 // ${lang === "id" ? "FILOSOFI LAGU" : "SONG PHILOSOPHY"}`;

  const boxLabel =
    selected.type === "thing"
      ? data.boxThing
      : selected.type === "film"
      ? data.boxFilm
      : data.boxSong;

  return (
    <section id="sec-love" className="ed-section">
      <SectionHeader
        kicker={data.kicker}
        title={data.sectionTitle || "Things I Love"}
        hint={data.hint}
        actionLabel={viewAllLabel}
        onAction={onViewAll}
      />

      <div className="ed-love-grid">
        {/* Column 1: Things I Love */}
        <div className="ed-love-col">
          <div>
            <div className="ed-col-head">
              <span className="font-editorial-mono" style={{ color: "var(--accent)" }}>
                01 // INTERESTS
              </span>
              <h3>{data.c1Title}</h3>
            </div>
            <div>
              {data.things.map((item, i) => {
                const isAct = selected.type === "thing" && selected.idx === i;
                return (
                  <button
                    key={item.title}
                    type="button"
                    className={`ed-love-row ${isAct ? "active" : ""}`}
                    onClick={() => setSelected({ type: "thing", idx: i })}
                  >
                    <div className="ed-love-top">
                      <span className="ed-thing-title">{item.title}</span>
                      <span
                        className="font-editorial-mono ed-item-idx"
                        style={{ color: "var(--accent)" }}
                      >
                        0{i + 1}
                      </span>
                    </div>
                    <p className="ed-love-sub">{item.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>
          <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
            DAILY RITUALS
          </span>
        </div>

        {/* Column 2: Favorite Films */}
        <div className="ed-love-col">
          <div>
            <div className="ed-col-head">
              <span className="font-editorial-mono" style={{ color: "var(--accent)" }}>
                02 // CINEMA INDEX
              </span>
              <h3>{data.c2Title}</h3>
            </div>
            <div>
              {data.films.map((film, i) => {
                const isAct = selected.type === "film" && selected.idx === i;
                return (
                  <button
                    key={film.title}
                    type="button"
                    className={`ed-love-row ${isAct ? "active" : ""}`}
                    onClick={() => setSelected({ type: "film", idx: i })}
                  >
                    <div className="ed-love-top">
                      <span className="ed-film-name">{film.title}</span>
                      <span className="font-editorial-mono ed-item-idx">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="ed-love-sub">{film.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </div>
          <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
            {data.filmNote}
          </span>
        </div>

        {/* Column 3: Favorite Songs */}
        <div className="ed-love-col">
          <div>
            <div className="ed-col-head">
              <span className="font-editorial-mono" style={{ color: "var(--accent)" }}>
                03 // HEAVY ROTATION
              </span>
              <h3>{data.c3Title}</h3>
            </div>
            <div>
              {data.songs.map((song, i) => {
                const isAct = selected.type === "song" && selected.idx === i;
                return (
                  <button
                    key={song.title}
                    type="button"
                    className={`ed-love-row ed-song-row ${isAct ? "active" : ""}`}
                    onClick={() => setSelected({ type: "song", idx: i })}
                  >
                    <span
                      className="font-editorial-mono ed-item-idx"
                      style={{ color: isAct ? "var(--accent)" : "var(--muted)" }}
                    >
                      {isAct ? "▶" : `0${i + 1}`}
                    </span>
                    <div>
                      <div className="ed-thing-title">{song.title}</div>
                      <div className="ed-love-sub">{song.subtitle}</div>
                    </div>
                    <span
                      className="font-editorial-mono ed-love-sub"
                      style={{ color: "var(--muted)" }}
                    >
                      {song.duration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ed-now-playing-box">
            <div>
              <span
                className="font-editorial-mono"
                style={{ color: "var(--accent)", display: "block" }}
              >
                NOW PLAYING
              </span>
              <strong style={{ fontSize: "13px" }}>
                {nowPlaying.title} — {nowPlaying.subtitle}
              </strong>
            </div>
            <EqualizerBars />
          </div>
        </div>
      </div>

      {activeItem && (
        <CultureDetailPanel
          kicker={detailKicker}
          item={activeItem}
          boxLabel={boxLabel}
        />
      )}
    </section>
  );
}
