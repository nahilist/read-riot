"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  Check,
  Gift,
  Search,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import Link from "next/link";
import { KeyboardEvent, useEffect, useRef, useState } from "react";
import {
  HappyHeartSticker,
  HeroWaves,
  ReadRiotBoxArt,
  ReadRiotMonogram,
  SoftSectionWaves,
  StepIllustration,
  WhyEmblemWithBadges,
} from "./components/EditorialArt";
import { ClubExclusivesStage, WinnersSection } from "./components/ShowcaseSections";
import {
  BookCard,
  BoxShowcaseSection,
  Cover,
  FaqAccordion,
  PromoRibbons,
  SectionHeading,
  SignupSection,
  SplitButtonLink,
  TransitionLink,
  usePageTheme,
  useSite,
} from "./components/SiteShell";
import { books, faqs, genres, reactions } from "./data";

function Hero() {
  const { setModalBook } = useSite();
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [quickJoinOpen, setQuickJoinOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const floatEnabled = mounted && !reduced;
  const heroCovers = [
    { book: books[0], cls: "hero-cover-1", dy: -8, dur: 4.4 },
    { book: books[2], cls: "hero-cover-2", dy: 7, dur: 5.1 },
    { book: books[1], cls: "hero-cover-3", dy: -5, dur: 4.8 },
  ];

  return (
    <section className="hero" id="top">
      <HeroWaves />
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-script-eyebrow">
            <Sparkles size={15} />A book club for your next obsession
          </p>
          <h1>
            Unbox stories
            <br />
            worth <em>talking</em>
            <br />
            about.
          </h1>
          <p className="hero-lede">
            Find your next can’t-put-it-down read, choose books that match your mood, and make space
            for better conversations.
          </p>
          <div className="hero-buttons">
            <SplitButtonLink href="#discover" variant="magenta">
              Find your next read
            </SplitButtonLink>
            <a href="#how" className="pill-outline-btn">
              How membership works
            </a>
          </div>
          <p className="trust">
            <span aria-hidden="true">★★★★★</span> Curated reads. Reader-led conversations. No boring
            picks.
          </p>
        </div>

        <div className="hero-visual">
          <p className="hero-margin-note">
            Good books
            <br />
            only ♥
          </p>
          <div className="hero-sticker" aria-hidden="true">
            MONTHLY
            <b>PICKS</b>
          </div>

          <div
            className="hero-stage"
            role="region"
            aria-label="Featured monthly hardcover picks surrounding the Read Riot box"
          >
            {heroCovers.map((item) => (
              <div key={item.book.id} className={`hero-float-cover ${item.cls}`}>
                <motion.div
                  animate={floatEnabled ? { y: [0, item.dy, 0] } : {}}
                  transition={{ duration: item.dur, repeat: Infinity, ease: "easeInOut" }}
                >
                  <button
                    type="button"
                    className="hero-cover-trigger"
                    onClick={() => setModalBook(item.book)}
                    aria-label={`Preview ${item.book.title}`}
                  >
                    <Cover book={item.book} small />
                  </button>
                </motion.div>
              </div>
            ))}

            <div className="hero-box-wrap">
              <ReadRiotBoxArt className="hero-box-svg" />
            </div>
          </div>

          <div className="hero-popup-anchor">
            <AnimatePresence>
              {quickJoinOpen && (
                <motion.div
                  className="hero-popup-card"
                  initial={{ opacity: 0, scale: 0.85, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: 12 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="hero-popup-ears" aria-hidden="true">
                    <span />
                    <span />
                  </div>
                  <p>Want to join the Club?</p>
                  <SplitButtonLink
                    href="#membership"
                    variant="magenta"
                    onClick={() => setQuickJoinOpen(false)}
                  >
                    Become a member
                  </SplitButtonLink>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              className="hero-monogram-btn"
              onClick={() => setQuickJoinOpen((v) => !v)}
              aria-expanded={quickJoinOpen}
              aria-label="Toggle quick membership invitation"
            >
              <ReadRiotMonogram />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bookshelf() {
  const { selected, toggleBook, setModalBook, activeGenre, setActiveGenre } = useSite();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);

  const filtered = books.filter(
    (b) =>
      (activeGenre === "All" || activeGenre === "Surprise me" || b.genres.includes(activeGenre)) &&
      `${b.title} ${b.author} ${b.genres.join(" ")}`.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => setPage(0), [activeGenre, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / 3));
  const shown = filtered.slice(page * 3, page * 3 + 3);

  return (
    <section className="bookshelf section" id="discover">
      <div className="bookshelf-header">
        <p className="bookshelf-script-note">
          Discover hidden gems
          <br />
          &amp; buzzy new releases
        </p>
        <SectionHeading
          kicker="THE MAY EDIT"
          title={
            <>
              This month’s <em>bookshelf</em>
            </>
          }
          copy="Fresh picks for every kind of reader."
          center
        />
      </div>

      <div className="bookshelf-toolbar">
        <div className="toolbar-left">
          <label className="search" htmlFor="book-search">
            <Search size={18} />
            <span className="sr-only">Search books</span>
            <input
              id="book-search"
              name="book-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, author or genre"
            />
          </label>
          {activeGenre !== "All" && (
            <button
              type="button"
              className="active-filter-chip"
              onClick={() => setActiveGenre("All")}
            >
              Mood: {activeGenre}
              <X size={14} />
            </button>
          )}
        </div>

        <div className="toolbar-right">
          <div className="carousel-controls">
            <button
              type="button"
              onClick={() => setPage((p) => (p - 1 + pages) % pages)}
              disabled={pages <= 1}
              aria-label="Previous books"
            >
              <ArrowLeft size={18} />
            </button>
            <span>
              {String(page + 1).padStart(2, "0")} / {String(pages).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => (p + 1) % pages)}
              disabled={pages <= 1}
              aria-label="Next books"
            >
              <ArrowRight size={18} />
            </button>
          </div>
          <Link href="/allbooks" className="text-link">
            Browse all picks <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {shown.length ? (
        <div className="book-grid">
          {shown.map((b, idx) => (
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
      ) : (
        <div className="empty">
          <BookOpen size={40} />
          <h3>No books found—yet.</h3>
          <p>Try a different title, author, or reading mood.</p>
          <button
            type="button"
            className="reset-search-btn"
            onClick={() => {
              setQuery("");
              setActiveGenre("All");
            }}
          >
            Show all monthly picks
          </button>
        </div>
      )}
    </section>
  );
}

function HowItWorks() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const steps = [
    {
      n: "Step #1",
      title: "Meet the monthly picks",
      text: "A tight edit of unexpected gems, conversation starters, and books with main-character energy.",
      color: "#1ce8ed",
      baseRot: -2,
      baseY: 0,
    },
    {
      n: "Step #2",
      title: "Build your dream box",
      text: "Choose the stories you’re excited about. Your shelf, your mood, your call.",
      color: "#fd48f2",
      baseRot: 1.6,
      baseY: 8,
    },
    {
      n: "Step #3",
      title: "Wait for the good post",
      text: "Your reading arrives ready for a slow Sunday, a train ride, or one very late night.",
      color: "#ffd24a",
      baseRot: -2.2,
      baseY: 0,
    },
    {
      n: "Step #4",
      title: "Read, react, repeat",
      text: "Swap theories, share hot takes, and find the people who gasped on the same page.",
      color: "#9982de",
      baseRot: 1.4,
      baseY: 6,
    },
  ];

  return (
    <section className="how-wrap" id="how">
      <div className="how section">
        <SoftSectionWaves color="#fff0ff" />
        <div className="how-title">
          <SectionHeading
            kicker="IT’S REALLY THIS EASY"
            title={
              <>
                Four steps to your <em>next obsession</em>
              </>
            }
          />
          <p className="how-script-note">
            Consider us your
            <br />
            bookish best friend
          </p>
          <div className="how-cta-cluster">
            <div className="how-seal" aria-hidden="true">
              <ReadRiotMonogram />
            </div>
            <SplitButtonLink href="#membership" variant="magenta">
              See how membership works
            </SplitButtonLink>
          </div>
        </div>

        <div
          className={`steps ${hoveredIndex !== null ? "is-fanned" : ""}`}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {steps.map((s, i) => {
            const diff = hoveredIndex === null ? 0 : i - hoveredIndex;
            const fanX =
              hoveredIndex === null
                ? 0
                : i === hoveredIndex
                  ? 0
                  : Math.round(30 / diff);
            const fanY = hoveredIndex === i ? -12 : s.baseY;
            const fanRot = hoveredIndex === i ? 0 : s.baseRot;
            const fanScale = hoveredIndex === i ? 1.05 : 1;

            return (
              <article
                key={s.n}
                className={`step step-${i} ${hoveredIndex === i ? "step-fan-active" : ""}`}
                style={
                  {
                    backgroundColor: s.color,
                    "--fan-x": `${fanX}px`,
                    "--fan-y": `${fanY}px`,
                    "--fan-rot": `${fanRot}deg`,
                    "--fan-scale": fanScale,
                  } as React.CSSProperties
                }
                onMouseEnter={() => setHoveredIndex(i)}
              >
                <span className="step-script">{s.n}</span>
                <div className="step-art">
                  <StepIllustration step={i} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GenreExplorer() {
  const { activeGenre, setActiveGenre } = useSite();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pointerShift, setPointerShift] = useState({ x: 0, y: 0 });

  const hoveredName = hoveredIndex !== null ? genres[hoveredIndex]?.name : null;
  const previewMood = hoveredName ?? (activeGenre !== "All" ? activeGenre : null);
  const matchingBooks = previewMood
    ? books.filter((b) => previewMood === "Surprise me" || b.genres.includes(previewMood))
    : [];
  const floatingPool =
    matchingBooks.length >= 2
      ? matchingBooks.slice(0, 4)
      : [...matchingBooks, ...books.filter((b) => !matchingBooks.includes(b))].slice(0, 4);

  const select = (g: string) => {
    setActiveGenre(g);
    setTimeout(() => document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" }), 40);
  };

  return (
    <section
      className="genres-wrap"
      id="genres"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
        setPointerShift({ x: nx, y: ny });
      }}
      onMouseLeave={() => {
        setHoveredIndex(null);
        setPointerShift({ x: 0, y: 0 });
      }}
    >
      <div className="genres section">
        <p className="genres-script-note">
          We’ve got a story for
          <br />
          every kind of reader
        </p>

        <div className="genres-head">
          <p className="eyebrow">PICK YOUR PLOT</p>
          <p className="genres-subtitle">What are you in the mood for?</p>
        </div>

        <AnimatePresence>
          {previewMood && (
            <motion.div
              key={previewMood}
              className="genre-floating-covers"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              style={{
                x: pointerShift.x,
                y: pointerShift.y,
              }}
            >
              {floatingPool.map((b, idx) => (
                <div key={b.id} className={`genre-float-card gf-${idx}`}>
                  <Cover book={b} small />
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="genre-stack" role="list">
          {genres.map((g, idx) => {
            const isActive = activeGenre === g.name;
            const isHot = hoveredIndex === idx || isActive;
            const dist = hoveredIndex === null ? 0 : Math.abs(idx - hoveredIndex);
            const offset =
              hoveredIndex === null || hoveredIndex === idx
                ? 0
                : idx < hoveredIndex
                  ? -Math.round(18 / dist)
                  : Math.round(18 / dist);

            return (
              <button
                key={g.name}
                type="button"
                className={`genre-word ${isHot ? "is-hot" : ""} ${isActive ? "is-selected" : ""}`}
                style={{
                  transform: `translateY(${offset}px) ${isHot ? "scale(1.12) rotate(-2deg)" : ""}`,
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => select(g.name)}
              >
                <span>{g.name}</span>
              </button>
            );
          })}
        </div>

        <div className="genres-bottom-seal" aria-hidden="true">
          <ReadRiotMonogram />
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = [
    [
      "01",
      "The unexpected pick",
      "Discover the book you’d never spot alone—and can’t stop recommending.",
      "#ff008c",
    ],
    [
      "02",
      "Your box, your rules",
      "Pick what fits your taste. Skip the rest. Reading should never feel like homework.",
      "#f9a220",
    ],
    [
      "03",
      "People who get it",
      "Join a warm, welcoming community where every take has a seat at the table.",
      "#9982de",
    ],
    [
      "04",
      "A monthly bright spot",
      "A little parcel of possibility, waiting for you on the doormat.",
      "#1ce8ed",
    ],
  ];

  return (
    <section className="benefits-wrap">
      <div className="benefits section">
        <SoftSectionWaves color="#ffd24a" />
        <div className="benefit-left">
          <WhyEmblemWithBadges activeIndex={activeIndex} onSelectIndex={setActiveIndex} />
        </div>

        <div className="benefit-right">
          <SectionHeading
            kicker="WHY READ RIOT?"
            title={
              <>
                More than a book. It’s a <em>whole mood.</em>
              </>
            }
            copy="Because the best stories deserve more than an algorithm."
          />

          <div className="benefit-list">
            {items.map(([num, title, desc, color], idx) => (
              <article
                key={num}
                className={`benefit-row ${activeIndex === idx ? "is-highlighted" : ""}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <span className="benefit-num" style={{ backgroundColor: color }}>
                  {num}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
                <div className="benefit-star" aria-hidden="true">
                  <Star size={18} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Community() {
  const rail = useRef<HTMLDivElement>(null);
  const move = (d: number) => rail.current?.scrollBy({ left: d * 360, behavior: "smooth" });
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };

  return (
    <section className="community-section section">
      <div className="community-top">
        <SectionHeading
          kicker="SPOTTED IN THE GROUP CHAT"
          title={
            <>
              Readers have <em>thoughts</em>
            </>
          }
          copy="Hot takes, happy tears, and the occasional 2 a.m. voice note."
        />
        <div className="carousel-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous reactions">
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next reactions">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div
        className="reaction-rail"
        ref={rail}
        tabIndex={0}
        onKeyDown={keys}
        aria-label="Member reactions carousel"
      >
        {reactions.map((r, i) => {
          const refBook = books[[4, 2, 5, 0][i]];
          return (
            <article className="reaction" key={r.name}>
              <div className="reaction-top">
                <span className={`avatar av-${i}`}>{r.initials}</span>
                <div>
                  <b>{r.name}</b>
                  <small>Read Riot member</small>
                </div>
                <span className="quote" aria-hidden="true">
                  “
                </span>
              </div>
              <p>{r.text}</p>
              <div className="reaction-book">
                <Cover book={refBook} small />
                <span>
                  Currently obsessed with
                  <br />
                  <b>{r.book}</b>
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="community-cta">
        <p>
          <b>4,000+ curious readers</b> are already swapping notes.
        </p>
        <SplitButtonLink href="#membership" variant="dark">
          Join the conversation
        </SplitButtonLink>
      </div>

      <WinnersSection />
      <ClubExclusivesStage />
    </section>
  );
}

function Membership() {
  return (
    <section className="membership-wrap" id="membership">
      <div className="membership section">
        <HappyHeartSticker className="membership-heart" />
        <SectionHeading
          kicker="PICK YOUR KIND OF HAPPY MAIL"
          title={
            <>
              Ready to start a <em>reading riot?</em>
            </>
          }
          copy="Two ways to put better stories into the world."
          center
        />

        <div className="plan-grid">
          <article className="plan plan-main">
            <span className="plan-label">MOST POPULAR</span>
            <div className="plan-icon">
              <Box size={28} />
            </div>
            <h3>Join the club</h3>
            <p>Build a monthly box around your taste and unlock the reader community.</p>
            <div className="price">
              <strong>£—</strong>
              <span>
                / month
                <br />
                <i>sample price placeholder</i>
              </span>
            </div>
            <ul>
              <li>
                <Check size={17} /> One book credit each month
              </li>
              <li>
                <Check size={17} /> Add up to two extra titles
              </li>
              <li>
                <Check size={17} /> Reader-only chats and extras
              </li>
              <li>
                <Check size={17} /> Pause when life gets busy
              </li>
            </ul>
            <SplitButtonLink href="#signup" variant="yellow" className="plan-cta">
              Become a member
            </SplitButtonLink>
          </article>

          <article className="plan plan-gift">
            <div className="plan-icon">
              <Gift size={28} />
            </div>
            <h3>Gift a membership</h3>
            <p>
              Give them excellent mail and let them choose the stories. No shelf detective work
              required.
            </p>
            <div className="gift-art">
              <div className="gift-art-copy">
                <span>
                  TO: YOUR FAVOURITE
                  <br />
                  BOOKWORM
                </span>
                <b>READ RIOT!</b>
              </div>
              <ReadRiotBoxArt className="gift-box-mini" compact />
            </div>
            <SplitButtonLink href="/gifting" variant="white" className="plan-cta">
              Explore gift memberships
            </SplitButtonLink>
          </article>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="faq section" id="faq">
      <SoftSectionWaves color="#eefcfc" />
      <div className="faq-inner">
        <div className="faq-intro">
          <SectionHeading
            kicker="THE FINE PRINT, BUT FRIENDLY"
            title={
              <>
                Questions? We’ve got <em>bookmarks.</em>
              </>
            }
            copy="Everything you need to know before you choose your first read."
            center
          />
        </div>

        <FaqAccordion items={faqs} idPrefix="home-faq" />

        <div className="faq-footer-note">
          <p className="faq-script-link">
            Want the full archive? <TransitionLink href="/faq">See all 24 FAQs →</TransitionLink>
          </p>
          <SplitButtonLink href="/faq" variant="magenta">
            Explore full FAQ guide
          </SplitButtonLink>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageTheme("yellow");

  return (
    <main>
      <Hero />
      <Bookshelf />
      <HowItWorks />
      <BoxShowcaseSection />
      <GenreExplorer />
      <Benefits />
      <Community />
      <Membership />
      <PromoRibbons />
      <FAQ />
      <SignupSection />
    </main>
  );
}
