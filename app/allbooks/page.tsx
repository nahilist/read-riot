"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Minus, Plus, Search, X } from "lucide-react";
import { useState } from "react";
import { ReadRiotMonogram, SoftSectionWaves } from "../components/EditorialArt";
import { ClubExclusivesStage, WinnersSection } from "../components/ShowcaseSections";
import {
  BookCard,
  BoxShowcaseSection,
  SectionHeading,
  SignupSection,
  SplitButtonLink,
  usePageTheme,
  useSite,
} from "../components/SiteShell";
import { books, faqCategories, genreColors } from "../data";

const allMonths = ["May 2026", "April 2026", "March 2026"];
const bookFaqs = faqCategories.find((c) => c.id === "books")?.items ?? [];

export default function AllBooksPage() {
  usePageTheme("periwinkle");
  const { selected, toggleBook, setModalBook } = useSite();
  const [query, setQuery] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [visibleMonths, setVisibleMonths] = useState(2);
  const [openFaq, setOpenFaq] = useState(0);

  const genreNames = Object.keys(genreColors);

  const filtered = books.filter((b) => {
    const matchesGenre = filterGenre === "All" || b.genres.includes(filterGenre);
    const matchesQuery = `${b.title} ${b.author} ${b.genres.join(" ")} ${b.month}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchesGenre && matchesQuery;
  });

  const shownMonths =
    filterGenre !== "All" || query.trim() ? allMonths : allMonths.slice(0, visibleMonths);

  return (
    <main>
      <section className="page-hero page-hero-periwinkle">
        <SoftSectionWaves color="#e5ddff" />
        <div className="page-hero-inner">
          <div className="how-seal" style={{ margin: "0 auto 14px" }} aria-hidden="true">
            <ReadRiotMonogram />
          </div>
          <h1>Explore our selections</h1>
          <p className="page-hero-sub">
            We’ve got a full-time editorial crew hunting down conversation starters, buzzy debuts,
            and hardcovers worth cancelling plans for.
          </p>
        </div>
      </section>

      <section className="allbooks-controls" aria-label="Filter and search monthly books">
        <div className="allbooks-filter-bar">
          <div className="toolbar-left" style={{ justifyContent: "space-between", width: "100%" }}>
            <label className="search" htmlFor="allbooks-search" style={{ width: "min(440px, 100%)" }}>
              <Search size={18} />
              <span className="sr-only">Search all books</span>
              <input
                id="allbooks-search"
                name="allbooks-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, author, month, or genre"
              />
            </label>

            {(filterGenre !== "All" || query) && (
              <button
                type="button"
                className="active-filter-chip"
                onClick={() => {
                  setFilterGenre("All");
                  setQuery("");
                }}
              >
                Clear filters <X size={14} />
              </button>
            )}
          </div>

          <div className="filter-tag-row" role="group" aria-label="Filter by genre">
            <button
              type="button"
              className={`filter-tag-pill ${filterGenre === "All" ? "active" : ""}`}
              onClick={() => setFilterGenre("All")}
            >
              📚 All Picks
            </button>
            {genreNames.map((g) => (
              <button
                key={g}
                type="button"
                className={`filter-tag-pill ${filterGenre === g ? "active" : ""}`}
                onClick={() => setFilterGenre(filterGenre === g ? "All" : g)}
              >
                {genreColors[g].emoji} {g}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="empty" style={{ padding: "84px 20px" }}>
          <BookOpen size={42} />
          <h3>No books found for that filter.</h3>
          <p>Try clearing your search or choosing another reading mood.</p>
          <button
            type="button"
            className="reset-search-btn"
            onClick={() => {
              setFilterGenre("All");
              setQuery("");
            }}
          >
            Show all books
          </button>
        </div>
      ) : (
        <>
          {shownMonths.map((month) => {
            const monthBooks = filtered.filter((b) => b.month === month);
            if (!monthBooks.length) return null;
            return (
              <section key={month} className="month-section">
                <div className="month-header">
                  <h2>{month}</h2>
                  <span className="month-count">
                    {monthBooks.length} {monthBooks.length === 1 ? "title" : "titles"}
                  </span>
                </div>
                <div className="book-grid">
                  {monthBooks.map((b, idx) => (
                    <BookCard
                      key={b.id}
                      book={b}
                      index={idx}
                      selected={selected.includes(b.id)}
                      onOpen={() => setModalBook(b)}
                      onToggle={() => toggleBook(b.id)}
                    />
                  ))}
                </div>
              </section>
            );
          })}

          {filterGenre === "All" && !query.trim() && visibleMonths < allMonths.length && (
            <div className="load-more-wrap">
              <button
                type="button"
                className="pill-outline-btn"
                onClick={() => setVisibleMonths(allMonths.length)}
              >
                Load earlier drops ({allMonths.length - visibleMonths} more month)
              </button>
            </div>
          )}
        </>
      )}

      <section className="exclusives-section">
        <ClubExclusivesStage
          kicker="READ RIOT EXCLUSIVES"
          title={
            <>
              Read Riot <em>Exclusives</em>
            </>
          }
          copy="Original editions and fan-favorite releases curated exclusively for members."
        />
        <WinnersSection />
      </section>

      <section className="faq section">
        <SoftSectionWaves color="#eefcfc" />
        <div className="faq-inner">
          <SectionHeading
            kicker="ARCHIVE QUESTIONS"
            title={
              <>
                Books <em>FAQ</em>
              </>
            }
            copy="Quick answers about editions, add-ons, and backlist selections."
            center
          />
          <div className="accordion">
            {bookFaqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <article key={f.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  >
                    <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
                    <b>{f.q}</b>
                    <span className="faq-toggle-icon" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                      >
                        <p>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
          <div className="faq-footer-note">
            <SplitButtonLink href="/faq" variant="magenta">
              Show all FAQ
            </SplitButtonLink>
          </div>
        </div>
      </section>

      <BoxShowcaseSection />
      <SignupSection />
    </main>
  );
}
