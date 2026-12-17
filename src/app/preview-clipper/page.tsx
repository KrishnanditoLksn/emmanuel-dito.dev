"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import "./clipper.css";

const DOSSIER_ITEMS = [
  { label: "PERAN", value: "Fullstack Developer" },
  { label: "STACK UTAMA", value: "Kotlin, Golang, Python, Next.js, PHP" },
  { label: "LOKASI", value: "Yogyakarta, Indonesia" },
  { label: "EMAIL", value: "mrlaksana99@gmail.com" },
];

export default function PreviewClipperPage() {
  const [replayKeys, setReplayKeys] = useState([0, 0, 0, 0, 0]);
  const [isNight, setIsNight] = useState(false);

  const replayOne = (idx: number) => {
    setReplayKeys((prev) => prev.map((v, i) => (i === idx ? v + 1 : v)));
  };

  const replayAll = () => {
    setReplayKeys((prev) => prev.map((v) => v + 1));
  };

  const toggleTheme = () => {
    const next = !isNight;
    setIsNight(next);
    document.body.classList.toggle("night", next);
  };

  return (
    <main className="clip-page">
      <header className="clip-header">
        <div>
          <span className="clip-kicker">LIVE PREVIEW // 5 VARIASI CLIPPER KORAN BULETIN</span>
          <h1 className="clip-header-title">Dossier Clipper Variations</h1>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button type="button" className="clip-btn" onClick={toggleTheme}>
            {isNight ? "MODE TERANG" : "MODE GELAP"}
          </button>
          <button type="button" className="clip-btn clip-btn--solid" onClick={replayAll}>
            ↻ PUTAR SEMUA ANIMASI
          </button>
        </div>
      </header>

      <div className="clip-grid">
        {/* VARIASI 1 */}
        <section className="clip-variant-wrap">
          <div className="clip-variant-bar">
            <span className="clip-variant-label">01 // GUNTINGAN BULETIN KLASIK</span>
            <button type="button" className="clip-btn" onClick={() => replayOne(0)}>
              ↻ REPLAY
            </button>
          </div>
          <p className="clip-variant-desc">
            Border putus-putus dengan ikon gunting &amp; animasi potong dari atas ke bawah.
          </p>
          <aside key={`v1-${replayKeys[0]}`} className="clip-v1">
            <span className="clip-v1-scissors">✂ CLIP &amp; KEEP // ED. 01</span>
            {DOSSIER_ITEMS.map((item) => (
              <div key={item.label} className="clip-row">
                <span className="clip-row-lbl">{item.label}</span>
                <strong className="clip-row-val">{item.value}</strong>
              </div>
            ))}
          </aside>
        </section>

        {/* VARIASI 2 */}
        <section className="clip-variant-wrap">
          <div className="clip-variant-bar">
            <span className="clip-variant-label">02 // SOBEKAN KORAN &amp; PAPERCLIP</span>
            <button type="button" className="clip-btn" onClick={() => replayOne(1)}>
              ↻ REPLAY
            </button>
          </div>
          <p className="clip-variant-desc">
            Tepi bawah bergerigi seperti sobekan kertas, penjepit SVG, &amp; animasi jatuh memantul.
          </p>
          <motion.aside
            key={`v2-${replayKeys[1]}`}
            className="clip-v2"
            initial={{ opacity: 0, y: -24, rotate: 2.5 }}
            animate={{ opacity: 1, y: 0, rotate: -1.8 }}
            transition={{ type: "spring", stiffness: 220, damping: 16 }}
            whileHover={{ rotate: -0.6, y: -3, scale: 1.01 }}
            whileDrag={{ rotate: 1.2, scale: 1.03 }}
            drag
            dragSnapToOrigin
            dragElastic={0.35}
            dragConstraints={{ top: -24, bottom: 24, left: -24, right: 24 }}
          >
            <motion.svg
              className="clip-v2-pin"
              viewBox="0 0 24 44"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              animate={{ rotate: [0, -5, 3, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <path d="M16 14V31C16 35.4 12.4 39 8 39C3.6 39 0 35.4 0 31V10C0 4.5 4.5 0 10 0C15.5 0 20 4.5 20 10V28C20 30.8 17.8 33 15 33C12.2 33 10 30.8 10 28V12" transform="translate(2,2)" />
            </motion.svg>
            {DOSSIER_ITEMS.map((item) => (
              <div key={item.label} className="clip-row">
                <span className="clip-row-lbl">{item.label}</span>
                <strong className="clip-row-val">{item.value}</strong>
              </div>
            ))}
          </motion.aside>
        </section>

        {/* VARIASI 3 */}
        <section className="clip-variant-wrap">
          <div className="clip-variant-bar">
            <span className="clip-variant-label">03 // STEMPEL ARSIP REDAKSI</span>
            <button type="button" className="clip-btn" onClick={() => replayOne(2)}>
              ↻ REPLAY
            </button>
          </div>
          <p className="clip-variant-desc">
            Selotip sudut, teks masuk berurutan, dan stempel tinta merah yang jatuh menghentak.
          </p>
          <aside key={`v3-${replayKeys[2]}`} className="clip-v3">
            <span className="clip-v3-tape clip-v3-tape--left" aria-hidden="true" />
            <span className="clip-v3-tape clip-v3-tape--right" aria-hidden="true" />
            {DOSSIER_ITEMS.map((item) => (
              <div key={item.label} className="clip-row">
                <span className="clip-row-lbl">{item.label}</span>
                <strong className="clip-row-val">{item.value}</strong>
              </div>
            ))}
            <span className="clip-v3-stamp">VERIFIED // ARCHIVE</span>
          </aside>
        </section>

        {/* VARIASI 4 */}
        <section className="clip-variant-wrap">
          <div className="clip-variant-bar">
            <span className="clip-variant-label">04 // KOLOM BULETIN LIPAT</span>
            <button type="button" className="clip-btn" onClick={() => replayOne(3)}>
              ↻ REPLAY
            </button>
          </div>
          <p className="clip-variant-desc">
            Masthead hitam-putih koran, border ganda, indeks serif miring, &amp; animasi lipatan 3D.
          </p>
          <aside key={`v4-${replayKeys[3]}`} className="clip-v4">
            <div className="clip-v4-masthead">
              <span>BULLETIN BRIEF</span>
              <span>VOL. 2026</span>
            </div>
            <div className="clip-v4-body">
              {DOSSIER_ITEMS.map((item, idx) => (
                <div key={item.label} className="clip-v4-row">
                  <span className="clip-v4-idx">0{idx + 1}</span>
                  <div>
                    <span className="clip-row-lbl">{item.label}</span>
                    <strong className="clip-row-val">{item.value}</strong>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </section>

        {/* VARIASI 5 */}
        <section className="clip-variant-wrap">
          <div className="clip-variant-bar">
            <span className="clip-variant-label">05 // KLIPING PERFORASI &amp; STABILO</span>
            <button type="button" className="clip-btn" onClick={() => replayOne(4)}>
              ↻ REPLAY
            </button>
          </div>
          <p className="clip-variant-desc">
            Sobekan perforasi kupon di kiri dengan notch &amp; sapuan stabilo pada peran utama.
          </p>
          <aside key={`v5-${replayKeys[4]}`} className="clip-v5">
            <span className="clip-v5-notch-top" aria-hidden="true" />
            <span className="clip-v5-notch-bottom" aria-hidden="true" />
            <div className="clip-v5-stub">
              <span className="clip-v5-stub-text">CLIPPING // 2026</span>
            </div>
            <div className="clip-v5-body">
              {DOSSIER_ITEMS.map((item, idx) => (
                <div key={item.label} className="clip-row">
                  <span className="clip-row-lbl">{item.label}</span>
                  <strong className={`clip-row-val ${idx === 0 ? "clip-v5-highlight" : ""}`}>
                    {item.value}
                  </strong>
                </div>
              ))}
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
