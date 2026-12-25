"use client";

import { ArrowLeft, ArrowRight, Check, ChevronDown, Plus, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SoftSectionWaves, StarRatingSticker } from "./EditorialArt";
import {
  BookCard,
  BoxShowcaseSection,
  Cover,
  SectionHeading,
  SignupSection,
  SplitActionButton,
  usePageTheme,
  useSite,
} from "./SiteShell";
import { Book, books, genreColors } from "../data";

export default function BookDetailClient({ book }: { book: Book }) {
  usePageTheme("soft-orange");
  const { selected, toggleBook, setModalBook } = useSite();
  const [notesOpen, setNotesOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSelected = selected.includes(book.id);

  const similarBooks = books
    .filter(
      (b) =>
        b.id !== book.id &&
        (b.genres.some((g) => book.genres.includes(g)) || b.month === book.month)
    )
    .slice(0, 3);

  return (
    <main>
      <div
        className={`sticky-add-bar ${stuck ? "is-stuck" : ""}`}
        role="region"
        aria-label="Quick box action"
      >
        <b>{book.title}</b>
        <button
          type="button"
          className={`sticky-add-cta ${isSelected ? "selected" : ""}`}
          onClick={() => toggleBook(book.id)}
        >
          {isSelected ? (
            <>
              <Check size={15} /> In my box ({selected.length}/3)
            </>
          ) : (
            <>
              <Plus size={15} /> Add to box!
            </>
          )}
        </button>
      </div>

      <section className="book-detail-hero">
        <SoftSectionWaves color="#f9a220" />
        <div className="book-hero-center">
          <div style={{ marginBottom: 16 }}>
            <Link href="/allbooks" className="text-link" style={{ justifyContent: "center" }}>
              <ArrowLeft size={16} /> Back to All Books
            </Link>
          </div>
          <p className="eyebrow" style={{ justifyContent: "center" }}>
            <Sparkles size={15} /> {book.month} · by {book.author}
          </p>
          <h1>{book.title}</h1>

          <div className="tag-row" style={{ justifyContent: "center", marginTop: 18 }}>
            {book.genres.map((g) => {
              const c = genreColors[g] ?? { bg: "#111111", text: "#ffffff" };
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
                position: "relative",
              }}
            >
              <Cover book={book} />
              <StarRatingSticker rating={book.rating} label="Reader Rating" />
            </div>
          </div>

          <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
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
        <section aria-labelledby="glance-heading">
          <SectionHeading
            kicker="AT A GLANCE"
            title={
              <span id="glance-heading">
                Why readers are <em>reaching</em> for it
              </span>
            }
          />
          <div className="glance-grid" style={{ marginTop: 24 }}>
            {book.atAGlance.map((item) => (
              <div key={item} className="glance-card">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section
          style={{
            background: book.cardBg,
            color: book.cardText,
            borderRadius: 34,
            padding: "40px max(3.5vw, 24px)",
            border: "2px solid #111111",
          }}
        >
          <p className="eyebrow">
            <Sparkles size={13} /> EDITION SYNOPSIS
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: "clamp(26px, 3vw, 38px)",
              fontWeight: 800,
              margin: "10px 0 14px",
            }}
          >
            “{book.hook}”
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.6, margin: 0, maxWidth: "66ch" }}>
            {book.synopsis}
          </p>
        </section>

        <section aria-labelledby="blurbs-heading">
          <SectionHeading
            kicker="WORD AROUND THE CLUB"
            title={
              <span id="blurbs-heading">
                Three quick <em>blurbs</em>
              </span>
            }
          />
          <div className="blurbs-grid" style={{ marginTop: 24 }}>
            {book.testimonials.map((t, i) => (
              <blockquote key={i} className="blurb-card" style={{ margin: 0 }}>
                <p>“{t.quote}”</p>
                <cite>— {t.source}</cite>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="excerpt-paper" aria-labelledby="excerpt-heading">
          <SectionHeading
            kicker="READ PAGE ONE"
            title={
              <span id="excerpt-heading">
                Get a <em>taste</em>
              </span>
            }
          />
          <div style={{ marginTop: 22 }}>
            {book.excerpt.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        <section aria-label="Content advisories">
          <button
            type="button"
            className="notes-accordion-btn"
            aria-expanded={notesOpen}
            onClick={() => setNotesOpen((v) => !v)}
          >
            <span>Book notes &amp; content guidance</span>
            <ChevronDown
              size={20}
              style={{
                transform: notesOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s",
              }}
            />
          </button>
          {notesOpen && (
            <div className="notes-accordion-body">
              <p>{book.contentWarnings}</p>
            </div>
          )}
        </section>

        <section aria-labelledby="similar-heading">
          <div className="month-header">
            <h2 id="similar-heading">Similar titles you’ll devour</h2>
            <Link href="/allbooks" className="text-link">
              All picks <ArrowRight size={16} />
            </Link>
          </div>
          <div className="book-grid">
            {similarBooks.map((sim, idx) => (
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
      </div>

      <BoxShowcaseSection />
      <SignupSection />
    </main>
  );
}
