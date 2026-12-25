"use client";

import { ArrowLeft, ArrowRight, BookOpen, Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { ReadRiotMonogram, SoftSectionWaves } from "../components/EditorialArt";
import { ClubExclusivesStage, WinnersSection } from "../components/ShowcaseSections";
import {
  BookCard,
  BoxShowcaseSection,
  FaqAccordion,
  SectionHeading,
  SignupSection,
  SplitButtonLink,
  usePageTheme,
  useSite,
} from "../components/SiteShell";
import { books, faqCategories, genreColors } from "../data";

function MonthShelf({
  month,
  monthBooks,
  useRail,
  selected,
  onOpen,
  onToggle,
}: {
  month: string;
  monthBooks: typeof books;
  useRail: boolean;
  selected: number[];
  onOpen: (book: (typeof books)[number]) => void;
  onToggle: (id: number) => void;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const slide = (dir: number) => {
    railRef.current?.scrollBy({ left: dir * 390, behavior: "smooth" });
  };

  return (
    <section className="month-section">
      <div className="month-header">
        <div>
          <h2>{month}</h2>
          <span className="month-count">
            {monthBooks.length} {monthBooks.length === 1 ? "title" : "titles"}
          </span>
        </div>
        {useRail && monthBooks.length > 3 && (
          <div className="carousel-controls">
            <button type="button" onClick={() => slide(-1)} aria-label={`Scroll ${month} left`}>
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={() => slide(1)} aria-label={`Scroll ${month} right`}>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>

      <div
        ref={railRef}
        className={useRail ? "book-grid month-shelf-rail" : "book-grid"}
      >
        {monthBooks.map((b, idx) => (
          <BookCard
            key={b.id}
            book={b}
            index={idx}
            selected={selected.includes(b.id)}
            onOpen={() => onOpen(b)}
            onToggle={() => onToggle(b.id)}
          />
        ))}
      </div>
    </section>
  );
}

const allMonths = ["May 2026", "April 2026", "March 2026"];
const bookFaqs = faqCategories.find((c) => c.id === "books")?.items ?? [];

export default function AllBooksPage() {
  usePageTheme("periwinkle");
  const { selected, toggleBook, setModalBook } = useSite();
  const [query, setQuery] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [visibleMonths, setVisibleMonths] = useState(2);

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
                Reset filters <X size={14} />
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
                style={
                  {
                    "--pill-tint": genreColors[g].bg,
                    "--pill-ink": genreColors[g].text,
                  } as React.CSSProperties
                }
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
            Reset filters
          </button>
        </div>
      ) : (
        <>
          {shownMonths.map((month) => {
            const monthBooks = filtered.filter((b) => b.month === month);
            if (!monthBooks.length) return null;
            return (
              <MonthShelf
                key={month}
                month={month}
                monthBooks={monthBooks}
                useRail={filterGenre === "All" && !query.trim()}
                selected={selected}
                onOpen={setModalBook}
                onToggle={toggleBook}
              />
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
          <FaqAccordion items={bookFaqs} idPrefix="allbooks-faq" />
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
