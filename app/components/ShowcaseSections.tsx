"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { books, choiceWinners, genreColors } from "../data";
import { GooglyEyesSticker, ReadRiotMonogram, StarRatingSticker } from "./EditorialArt";
import { Cover, SectionHeading, TransitionLink, useSite } from "./SiteShell";

const emojiParticles = [
  { glyph: "♥", left: "7%", dur: "6.4s", delay: "0s" },
  { glyph: "✦", left: "18%", dur: "7.8s", delay: "1.1s" },
  { glyph: "📚", left: "31%", dur: "6.9s", delay: "2.4s" },
  { glyph: "★", left: "46%", dur: "8.2s", delay: "0.7s" },
  { glyph: "♥", left: "62%", dur: "6.6s", delay: "1.9s" },
  { glyph: "✦", left: "75%", dur: "7.4s", delay: "0.3s" },
  { glyph: "★", left: "89%", dur: "6.8s", delay: "2.1s" },
];

export function WinnersSection() {
  return (
    <div className="winners-band">
      <div className="emoji-rain-layer" aria-hidden="true">
        {emojiParticles.map((p, idx) => (
          <span
            key={idx}
            className="emoji-drop"
            style={
              {
                left: p.left,
                "--dur": p.dur,
                "--delay": p.delay,
              } as React.CSSProperties
            }
          >
            {p.glyph}
          </span>
        ))}
      </div>

      <div className="winners-seal" aria-hidden="true">
        <ReadRiotMonogram />
      </div>

      <SectionHeading
        kicker="HALL OF FAME"
        title={
          <>
            Members’ Choice <em>Winners</em>
          </>
        }
        copy="Voted the most-talked-about stories of the year by Read Riot readers."
        center
      />

      <div className="winners-grid">
        {choiceWinners.map((w, idx) => {
          const initials = w.author
            .split(/\s+/)
            .map((part) => part[0])
            .filter(Boolean)
            .slice(0, 2)
            .join("")
            .toUpperCase();
          return (
            <article
              key={w.yearBottom}
              className={`winner-card winner-tilt-${idx % 2} ${w.upcoming ? "is-upcoming" : ""}`}
            >
              <div className="winner-cover-stage">
                <span className="winner-ear-crest" aria-hidden="true">
                  <i />
                  <i />
                </span>
                <span className="winner-author-dot" aria-hidden="true">
                  {initials || "RR"}
                </span>
                <span className="winner-starburst" aria-label={`Year ${w.yearTop}${w.yearBottom}`}>
                  <span>{w.yearTop}</span>
                  <b>{w.yearBottom}</b>
                </span>
                <div className="winner-cover-wrap">
                  <Cover book={w.book} small />
                </div>
              </div>
              {w.upcoming ? (
                <span className="winner-upcoming-pill">Revealing Soon</span>
              ) : (
                <TransitionLink href={`/books/${w.book.slug}`} className="winner-view-pill">
                  View Winner
                </TransitionLink>
              )}
              <h3>{w.title}</h3>
              <p>{w.author}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function ClubExclusivesStage({
  kicker = "READER SPOTLIGHT",
  title = (
    <>
      Club <em>obsessions</em>
    </>
  ),
  copy = "Two reader-favourite editions flying off this month’s shelf.",
}: {
  kicker?: string;
  title?: React.ReactNode;
  copy?: string;
}) {
  const { selected, toggleBook } = useSite();
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const spotlightItems = [
    {
      book: books[4],
      quote: "“Creepy, tender, and impossible to read with the lights off.” — Ari M.",
      note: "Moody garden folk-horror picked by our editorial team",
      frameBg: "#a4f6f8",
      frameBorder: "#eb3b34",
      pickNote:
        "Expect atmospheric prose, razor-sharp family secrets, and late-night discussion threads.",
    },
    {
      book: books[0],
      quote: "“A strange, gorgeous world I didn’t want to leave.” — Theo L.",
      note: "Luminous fantasy for readers who love mythic maps",
      frameBg: "#feb6fa",
      frameBorder: "#111111",
      pickNote:
        "Constellation cartography meets tender sisterhood in our top-rated debut fantasy.",
    },
  ];

  const activeSpot = spotlightItems[spotlightIndex];
  const siblingIndex = (spotlightIndex + 1) % spotlightItems.length;
  const siblingSpot = spotlightItems[siblingIndex];
  const isSpotSelected = selected.includes(activeSpot.book.id);

  return (
    <div className="spotlight-block">
      <div className="spotlight-header">
        <SectionHeading kicker={kicker} title={title} copy={copy} center />
      </div>

      <div className="spotlight-deck">
        <div
          className="spotlight-stage"
          style={
            {
              backgroundColor: activeSpot.frameBg,
              borderColor: activeSpot.frameBorder,
            } as React.CSSProperties
          }
        >
          <GooglyEyesSticker className="spotlight-eyes" />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpot.book.id}
              className="spotlight-stage-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            >
              <div className="spotlight-left">
                <p className="spotlight-quote">{activeSpot.quote}</p>
                <span className="spotlight-sparkle" aria-hidden="true">
                  ✦
                </span>
              </div>

              <div
                className="spotlight-card"
                style={{
                  backgroundColor: activeSpot.book.cardBg,
                  color: activeSpot.book.cardText,
                }}
              >
                <div className="spotlight-cover-wrap">
                  <Cover book={activeSpot.book} />
                  <StarRatingSticker rating={activeSpot.book.rating} label="Reader Rating" />
                </div>
                <div className="spotlight-card-body">
                  <div className="tag-row">
                    {activeSpot.book.genres.map((g) => {
                      const c = genreColors[g] ?? { bg: "#111", text: "#fff" };
                      return (
                        <span key={g} style={{ backgroundColor: c.bg, color: c.text }}>
                          {g}
                        </span>
                      );
                    })}
                  </div>
                  <h3>
                    <TransitionLink href={`/books/${activeSpot.book.slug}`} className="book-title-link">
                      {activeSpot.book.title}
                    </TransitionLink>
                  </h3>
                  <p>{activeSpot.book.hook}</p>
                  <button
                    type="button"
                    className={`spotlight-add-btn ${isSpotSelected ? "selected" : ""}`}
                    onClick={() => toggleBook(activeSpot.book.id)}
                  >
                    <span>{isSpotSelected ? "In my box" : "Add to box!"}</span>
                    <span className="spotlight-add-arrow">
                      {isSpotSelected ? <Check size={16} /> : <ArrowRight size={16} />}
                    </span>
                  </button>
                </div>
              </div>

              <div className="spotlight-right">
                <p className="spotlight-note-script">{activeSpot.note}</p>
                <div className="spotlight-sticky">
                  <b>Why we picked it</b>
                  <p>{activeSpot.pickNote}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          className="spotlight-peek"
          style={
            {
              backgroundColor: siblingSpot.frameBg,
              borderColor: siblingSpot.frameBorder,
            } as React.CSSProperties
          }
          onClick={() => setSpotlightIndex(siblingIndex)}
          aria-label={`Switch spotlight to ${siblingSpot.book.title}`}
        >
          <div
            className="spotlight-peek-card"
            style={{
              backgroundColor: siblingSpot.book.cardBg,
              color: siblingSpot.book.cardText,
            }}
          >
            <Cover book={siblingSpot.book} small />
            <span>{siblingSpot.book.title}</span>
          </div>
        </button>
      </div>

      <div className="spotlight-nav">
        <button
          type="button"
          onClick={() =>
            setSpotlightIndex((i) => (i - 1 + spotlightItems.length) % spotlightItems.length)
          }
          aria-label="Previous spotlight book"
        >
          <ArrowLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => setSpotlightIndex((i) => (i + 1) % spotlightItems.length)}
          aria-label="Next spotlight book"
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
