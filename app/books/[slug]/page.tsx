"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, ChevronDown, Plus, Sparkles } from "lucide-react";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { SoftSectionWaves, StarRatingSticker } from "../../components/EditorialArt";
import {
  BookCard,
  BoxShowcaseSection,
  Cover,
  SectionHeading,
  SignupSection,
  SplitActionButton,
  TransitionLink,
  usePageTheme,
  useSite,
} from "../../components/SiteShell";
import { books, genreColors } from "../../data";

export default function BookDetailPage() {
  usePageTheme("soft-orange");
  const params = useParams<{ slug: string }>();
  const { selected, toggleBook, setModalBook } = useSite();
  const [notesOpen, setNotesOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const book = books.find((b) => b.slug === params?.slug);
  if (!book) {
    notFound();
  }

  const isSelected = selected.includes(book.id);
  const similar = books
    .filter(
      (other) =>
        other.id !== book.id &&
        (other.genres.some((g) => book.genres.includes(g)) || other.month === book.month)
    )
    .slice(0, 3);

  return (
    <main>
      <section className="book-detail-hero">
        <SoftSectionWaves color="#f9a220" />
        <div className="book-hero-center" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ marginBottom: 16 }}>
            <TransitionLink href="/allbooks" className="text-link" style={{ justifyContent: "center" }}>
              <ArrowLeft size={16} /> Back to All Books
            </TransitionLink>
          </div>
          <p className="eyebrow" style={{ justifyContent: "center" }}>
            <Sparkles size={15} /> {book.month} · by {book.author}
          </p>
          <h1>{book.title}</h1>

          <div className="tag-row" style={{ justifyContent: "center", marginTop: 18 }}>
            {book.genres.map((g) => {
              const c = genreColors[g] ?? { bg: "#111", text: "#fff" };
              return (
                <span key={g} style={{ backgroundColor: c.bg, color: c.text }}>
                  {c.emoji} {g}
                </span>
              );
            })}
          </div>

          <div
            className="book-detail-cover-stage"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
              const ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
              setTilt({ rx, ry });
            }}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          >
            <div
              style={{
                transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: "transform 0.25s var(--ease-smooth)",
              }}
            >
              <Cover book={book} />
            </div>
            <StarRatingSticker rating={book.rating} label="Reader Rating" />
          </div>

          <div style={{ marginTop: 28, display: "flex", justifyContent: "center", gap: 12 }}>
            <SplitActionButton
              variant={isSelected ? "yellow" : "magenta"}
              onClick={() => toggleBook(book.id)}
            >
              {isSelected ? "In my box" : "Add to box!"}
            </SplitActionButton>
          </div>
        </div>
      </section>

      <div className="book-detail-content">
        <section>
          <p className="hero-script-eyebrow" style={{ marginBottom: 14 }}>
            At a glance
          </p>
          <div className="glance-grid">
            {book.atAGlance.map((item) => (
              <div key={item} className="glance-card">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            kicker="THE STORY"
            title={
              <>
                Why we can’t <em>stop reading</em>
              </>
            }
            copy={book.synopsis}
          />
        </section>

        <section>
          <SectionHeading
            kicker="EARLY REACTIONS"
            title={
              <>
                Don’t just take <em>our word</em> for it
              </>
            }
          />
          <div className="blurbs-grid" style={{ marginTop: 28 }}>
            {book.testimonials.map((t) => (
              <blockquote key={t.source} className="blurb-card">
                <p>“{t.quote}”</p>
                <cite>— {t.source}</cite>
              </blockquote>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            kicker="INSIDE THE PAGES"
            title={
              <>
                Get a <em>taste</em>
              </>
            }
          />
          <div className="excerpt-paper" style={{ marginTop: 24 }}>
            {book.excerpt.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        <section>
          <button
            type="button"
            className="notes-accordion-btn"
            aria-expanded={notesOpen}
            onClick={() => setNotesOpen((v) => !v)}
          >
            <span>⚠️ Book notes &amp; content guidance</span>
            <ChevronDown
              size={20}
              style={{
                transform: notesOpen ? "rotate(180deg)" : "none",
                transition: "transform 0.2s",
              }}
            />
          </button>
          <AnimatePresence initial={false}>
            {notesOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
                style={{ overflow: "hidden" }}
              >
                <p className="notes-accordion-body">{book.contentWarnings}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {similar.length > 0 && (
          <section>
            <SectionHeading
              kicker="KEEP BROWSING"
              title={
                <>
                  Similar <em>titles</em>
                </>
              }
            />
            <div className="book-grid" style={{ marginTop: 32 }}>
              {similar.map((sim, idx) => (
                <BookCard
                  key={sim.id}
                  book={sim}
                  index={idx}
                  selected={selected.includes(sim.id)}
                  onOpen={() => setModalBook(sim)}
                  onToggle={() => toggleBook(sim.id)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="sticky-add-bar">
        <b>{book.title}</b>
        <button
          type="button"
          className={`sticky-add-cta ${isSelected ? "selected" : ""}`}
          onClick={() => toggleBook(book.id)}
        >
          {isSelected ? (
            <>
              <Check size={15} /> In my box
            </>
          ) : (
            <>
              <Plus size={15} /> Add to box!
            </>
          )}
        </button>
      </div>

      <BoxShowcaseSection />
      <SignupSection />
    </main>
  );
}
