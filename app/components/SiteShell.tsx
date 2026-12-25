"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Box,
  Check,
  CircleUserRound,
  Instagram,
  Menu,
  Minus,
  Plus,
  Smartphone,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, {
  createContext,
  FormEvent,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Book, books, genreColors } from "../data";
import { ReadRiotBoxArt, ReadRiotMonogram } from "./EditorialArt";

export type PageTheme =
  | "yellow"
  | "periwinkle"
  | "soft-orange"
  | "pale-pink"
  | "merch-green"
  | "pale-blue";

interface SiteContextValue {
  selected: number[];
  toggleBook: (id: number) => void;
  clearBox: () => void;
  modalBook: Book | null;
  setModalBook: (b: Book | null) => void;
  boxOpen: boolean;
  setBoxOpen: (v: boolean) => void;
  signInOpen: boolean;
  setSignInOpen: (v: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (v: boolean) => void;
  boxToast: string | null;
  setBoxToast: (msg: string | null) => void;
  activeGenre: string;
  setActiveGenre: (g: string) => void;
  announcementVisible: boolean;
  setAnnouncementVisible: (v: boolean) => void;
  pageTheme: PageTheme;
  setPageTheme: (t: PageTheme) => void;
  navigateWithTransition: (href: string) => void;
  isTransitioning: boolean;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function getThemeForPath(pathname: string | null): PageTheme {
  if (!pathname) return "yellow";
  if (pathname.startsWith("/books")) return "soft-orange";
  if (pathname.startsWith("/allbooks")) return "periwinkle";
  if (pathname.startsWith("/gifting")) return "pale-pink";
  if (pathname.startsWith("/merch")) return "merch-green";
  if (
    pathname.startsWith("/faq") ||
    pathname.startsWith("/privacy-policy") ||
    pathname.startsWith("/terms-of-service")
  ) {
    return "pale-blue";
  }
  return "yellow";
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}

export function SplitChars({ text }: { text: string }) {
  return (
    <span className="split-chars" aria-label={text}>
      {text.split("").map((ch, idx) => (
        <span
          key={`${idx}-${ch}`}
          className="split-char"
          style={{ "--char-i": idx } as React.CSSProperties}
          aria-hidden="true"
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  const pathname = usePathname();
  const { navigateWithTransition } = useSite();

  return (
    <Link
      href="/"
      onClick={(e) => {
        if (pathname !== "/") {
          e.preventDefault();
          navigateWithTransition("/");
        }
      }}
      className={`logo ${light ? "logo-light" : ""}`}
      aria-label="Read Riot home"
    >
      <span>READ</span>
      <b>RIOT!</b>
    </Link>
  );
}

export function SplitButtonLink({
  href,
  children,
  variant = "magenta",
  onClick,
  className = "",
  target,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "magenta" | "orange" | "yellow" | "white" | "dark";
  onClick?: () => void;
  className?: string;
  target?: string;
}) {
  const pathname = usePathname();
  const { navigateWithTransition } = useSite();
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const isHash = href.startsWith("#") || href.includes("#");

  const inner = (
    <>
      <span className="split-btn-label">
        {typeof children === "string" ? <SplitChars text={children} /> : children}
      </span>
      <span className="split-btn-arrow" aria-hidden="true">
        <ArrowRight size={17} />
      </span>
    </>
  );

  if (isExternal || isHash) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noreferrer" : undefined}
        onClick={onClick}
        className={`split-btn split-btn-${variant} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.();
        if (href !== pathname) {
          e.preventDefault();
          navigateWithTransition(href);
        }
      }}
      className={`split-btn split-btn-${variant} ${className}`}
    >
      {inner}
    </Link>
  );
}

export function SplitActionButton({
  children,
  variant = "magenta",
  onClick,
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  variant?: "magenta" | "orange" | "yellow" | "white" | "dark";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`split-btn split-btn-${variant} ${className}`}
    >
      <span className="split-btn-label">
        {typeof children === "string" ? <SplitChars text={children} /> : children}
      </span>
      <span className="split-btn-arrow" aria-hidden="true">
        <ArrowRight size={17} />
      </span>
    </button>
  );
}

export function SectionHeading({
  kicker,
  title,
  copy,
  center = false,
  light = false,
}: {
  kicker: string;
  title: React.ReactNode;
  copy?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${center ? "centered" : ""} ${light ? "light" : ""}`}>
      <p className="eyebrow">{kicker}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

export function Cover({
  book,
  small = false,
}: {
  book: Book;
  small?: boolean;
}) {
  return (
    <div
      className={`cover ${small ? "cover-small" : ""}`}
      style={
        {
          "--cover": book.palette,
          "--accent": book.accent,
          "--cover-ink": book.coverTextColor,
        } as React.CSSProperties
      }
    >
      <img
        src={book.image}
        alt=""
        width={400}
        height={600}
        loading="eager"
        className="cover-img"
      />
      <div className="cover-scrim" aria-hidden="true" />
      <div className="cover-typography">
        <span className="cover-author">{book.author}</span>
        <strong>{book.title}</strong>
      </div>
      <span className="cover-seal" aria-hidden="true">
        RR!
      </span>
    </div>
  );
}

export function TransitionLink({
  href,
  children,
  className = "",
  onClick,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof Link>, "href"> & { href: string }) {
  const pathname = usePathname();
  const { navigateWithTransition } = useSite();
  const isHash = href.includes("#");
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        onClick?.(e);
        if (!isExternal && !isHash && href.startsWith("/") && href !== pathname) {
          e.preventDefault();
          navigateWithTransition(href);
        }
      }}
      {...props}
    >
      {children}
    </Link>
  );
}

export function FaqAccordion({
  items,
  defaultOpen = 0,
  idPrefix = "faq",
  openKey: controlledKey,
  onSelectKey,
  expandAll = false,
}: {
  items: { q: string; a: string }[];
  defaultOpen?: number;
  idPrefix?: string;
  openKey?: string;
  onSelectKey?: (key: string) => void;
  expandAll?: boolean;
}) {
  const [internalOpen, setInternalOpen] = useState<number>(defaultOpen);
  const isControlled = controlledKey !== undefined && onSelectKey !== undefined;

  return (
    <div className="accordion" style={{ marginTop: isControlled ? 0 : undefined }}>
      {items.map((item, idx) => {
        const key = `${idPrefix}-${idx}`;
        const isOpen = expandAll || (isControlled ? controlledKey === key : internalOpen === idx);
        return (
          <article key={item.q} className={`faq-item ${isOpen ? "open" : ""}`}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                if (isControlled) {
                  onSelectKey(isOpen ? "" : key);
                } else {
                  setInternalOpen(isOpen ? -1 : idx);
                }
              }}
            >
              <span className="faq-num">{String(idx + 1).padStart(2, "0")}</span>
              <b>{item.q}</b>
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
                  transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
                >
                  <p>{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}

export function BookCard({
  book,
  index,
  selected,
  onOpen,
  onToggle,
}: {
  book: Book;
  index: number;
  selected: boolean;
  onOpen: () => void;
  onToggle: () => void;
}) {
  return (
    <article
      className={`book-card book-card-tilt-${index % 3}`}
      style={
        {
          "--card-bg": book.cardBg,
          "--card-text": book.cardText,
        } as React.CSSProperties
      }
    >
      <button
        type="button"
        className="cover-button"
        onClick={onOpen}
        aria-label={`Open details for ${book.title}`}
      >
        <span className="card-ears" aria-hidden="true">
          <span className="card-ear card-ear-left" />
          <span className="card-ear card-ear-right" />
        </span>
        {book.badge && (
          <span
            className="card-release-badge"
            style={{ backgroundColor: book.badgeBg, color: book.badgeText }}
          >
            {book.badge}
          </span>
        )}
        <Cover book={book} />
        <span className="peek-pill">
          PEEK INSIDE <ArrowRight size={13} />
        </span>
      </button>

      <div className="book-meta">
        <div className="tag-row">
          {book.genres.map((g) => {
            const c = genreColors[g] ?? { bg: "#111111", text: "#ffffff" };
            return (
              <span key={g} style={{ backgroundColor: c.bg, color: c.text }}>
                {g}
              </span>
            );
          })}
        </div>
        <h3>
          <TransitionLink href={`/books/${book.slug}`} className="book-title-link">
            {book.title}
          </TransitionLink>
        </h3>
        <p className="author">by {book.author}</p>
        <p className="book-hook">{book.hook}</p>
        <div className="card-actions">
          <TransitionLink href={`/books/${book.slug}`} className="details-btn">
            Details
          </TransitionLink>
          <button
            type="button"
            className={`add-box-btn ${selected ? "selected" : ""}`}
            onClick={onToggle}
          >
            {selected ? (
              <>
                <Check size={16} /> In my box
              </>
            ) : (
              <>
                <Plus size={16} /> Add to my box
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function Announcement() {
  const { announcementVisible, setAnnouncementVisible } = useSite();
  const messages = [
    "Your next favourite book is waiting 📚",
    "New monthly picks are here",
    "Build your 3-book reading box",
  ];
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % messages.length), 3500);
    return () => clearInterval(t);
  }, [messages.length]);

  if (!announcementVisible) return null;

  return (
    <div className="announcement">
      <div className="announcement-ticker">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={i}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
          >
            {messages[i]}
          </motion.span>
        </AnimatePresence>
      </div>
      <button type="button" onClick={() => setAnnouncementVisible(false)} aria-label="Close announcement">
        <X size={15} />
      </button>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const {
    selected,
    setBoxOpen,
    setBoxToast,
    setSignInOpen,
    mobileMenuOpen: open,
    setMobileMenuOpen: setOpen,
    announcementVisible,
    pageTheme,
    navigateWithTransition,
  } = useSite();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const navItems = [
    { label: "All Books", href: "/allbooks", activeOn: ["/allbooks", "/books"] },
    { label: "How It Works", href: pathname === "/" ? "#how" : "/#how", activeOn: [] },
    { label: "Genres", href: pathname === "/" ? "#genres" : "/#genres", activeOn: [] },
    { label: "Gifting", href: "/gifting", activeOn: ["/gifting"] },
    { label: "Merch", href: "/merch", activeOn: ["/merch"] },
    { label: "FAQ", href: "/faq", activeOn: ["/faq"] },
  ];

  const ctaVariant =
    pageTheme === "yellow" || pageTheme === "soft-orange" ? "orange" : "magenta";

  const onNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/") && !href.includes("#")) {
      e.preventDefault();
      navigateWithTransition(href);
    }
    setOpen(false);
  };

  return (
    <header
      data-theme={pageTheme}
      className={`header header-theme-${pageTheme} ${scrolled ? "scrolled" : ""} ${
        announcementVisible ? "has-banner" : ""
      } ${open ? "menu-open" : ""}`}
    >
      <div className="header-inner" aria-hidden={open || undefined}>
        <div className="header-brand">
          <Logo />
        </div>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = item.activeOn.some((prefix) => pathname?.startsWith(prefix));
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={(e) => onNavClick(e, item.href)}
                className={`nav-pill ${isActive ? "is-active-pill" : ""} ${
                  item.activeOn.length === 0 ? "nav-pill-anchor" : ""
                }`}
              >
                <span className="pill-ears" aria-hidden="true">
                  <span className="pill-ear pill-ear-left" />
                  <span className="pill-ear pill-ear-right" />
                </span>
                <SplitChars text={item.label} />
              </Link>
            );
          })}
          <button
            type="button"
            className="box-button nav-pill"
            onClick={() => {
              setBoxToast(null);
              setBoxOpen(true);
            }}
          >
            <Box size={16} />
            My box
            <span>{selected.length}</span>
          </button>
          <SplitActionButton
            variant={ctaVariant}
            className="nav-cta"
            onClick={() => setSignInOpen(true)}
          >
            Join the club
          </SplitActionButton>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="signin nav-pill"
            onClick={() => setSignInOpen(true)}
          >
            <CircleUserRound size={16} />
            Sign in
          </button>
          <a
            className="social-circle"
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Instagram size={16} />
          </a>
          <a
            className="social-circle"
            href="mailto:hello@readriot.example"
            aria-label="Email Read Riot"
          >
            @
          </a>
        </div>

        <div className="mobile-header-controls">
          <button
            type="button"
            className="mobile-box-btn nav-pill"
            onClick={() => {
              setBoxToast(null);
              setBoxOpen(true);
            }}
            aria-label={`Open my box (${selected.length} books)`}
          >
            <Box size={16} />
            <span>{selected.length}</span>
          </button>
          <button
            type="button"
            className="menu-button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="menu-button-label">Menu</span>
            <span className="menu-button-icon" aria-hidden="true">
              {open ? <X size={18} /> : <Menu size={18} />}
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <div className="mobile-nav-blob" aria-hidden="true" />
          <div className="mobile-nav-top">
            <Logo />
            <button
              type="button"
              className="mobile-nav-close"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mobile-nav-links">
            {navItems.map((item) => {
              const isActive = item.activeOn.some((prefix) => pathname?.startsWith(prefix));
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={isActive ? "is-active-mobile-link" : undefined}
                  onClick={(e) => onNavClick(e, item.href)}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="mobile-nav-socials">
            <a
              className="social-circle"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              className="social-circle"
              href="mailto:hello@readriot.example"
              aria-label="Email Read Riot"
            >
              @
            </a>
          </div>

          <div className="mobile-nav-footer">
            <SplitActionButton
              variant="white"
              onClick={() => {
                setOpen(false);
                setSignInOpen(true);
              }}
              className="mobile-nav-cta"
            >
              Join the club
            </SplitActionButton>
            <button
              type="button"
              className="mobile-nav-box-btn"
              onClick={() => {
                setBoxOpen(true);
                setOpen(false);
              }}
            >
              My box ({selected.length}/3)
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

export function BoxShowcaseSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [badgeOpen, setBadgeOpen] = useState(false);
  const { setSignInOpen } = useSite();

  useEffect(() => {
    setMounted(true);
  }, []);

  const enableParallax = mounted && !reduced;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lidLift = useTransform(scrollYProgress, [0.15, 0.55], [8, -22]);
  const lidRotate = useTransform(scrollYProgress, [0.15, 0.55], [-1, -5]);
  const bookRise1 = useTransform(scrollYProgress, [0.2, 0.6], [18, -24]);
  const bookRise2 = useTransform(scrollYProgress, [0.2, 0.6], [12, -32]);
  const bookRise3 = useTransform(scrollYProgress, [0.2, 0.6], [20, -16]);

  return (
    <section className="box-showcase-wrap" ref={ref} aria-labelledby="box-showcase-heading">
      <div className="box-showcase section">
        <div className="box-showcase-copy">
          <p className="eyebrow">THE UNBOXING RITUAL</p>
          <h2 id="box-showcase-heading">
            The brightest box on your <em>doorstep.</em>
          </h2>
          <p className="box-showcase-script">Made for readers by readers</p>
          <p className="box-showcase-desc">
            Every month, up to three hardcover stories arrive tucked beside collectible book
            plates, spoiler-free reading challenge cards, and club chatter in the companion app.
          </p>

          <div className="app-download-row">
            <button
              type="button"
              className="app-store-badge"
              onClick={() => setSignInOpen(true)}
            >
              <Smartphone size={18} />
              <span>
                <small>Coming soon on</small>
                <b>App Store</b>
              </span>
            </button>
            <button
              type="button"
              className="app-store-badge"
              onClick={() => setSignInOpen(true)}
            >
              <Sparkles size={18} />
              <span>
                <small>Preview on</small>
                <b>Google Play</b>
              </span>
            </button>
          </div>
        </div>

        <div className="box-showcase-stage">
          <div className="box-sequence-cards" aria-hidden="true">
            <motion.div
              className="seq-book seq-book-1"
              style={enableParallax ? { y: bookRise1 } : undefined}
            >
              <Cover book={books[0]} small />
            </motion.div>
            <motion.div
              className="seq-book seq-book-2"
              style={enableParallax ? { y: bookRise2 } : undefined}
            >
              <Cover book={books[2]} small />
            </motion.div>
            <motion.div
              className="seq-book seq-book-3"
              style={enableParallax ? { y: bookRise3 } : undefined}
            >
              <Cover book={books[6]} small />
            </motion.div>
          </div>

          <motion.div
            className="box-sequence-lid-pill"
            style={enableParallax ? { y: lidLift, rotate: lidRotate } : undefined}
          >
            <span>MONTHLY READING RIOT! ★ CHALLENGE CARD INSIDE</span>
          </motion.div>

          <div className="box-sequence-hero-art">
            <ReadRiotBoxArt />
          </div>

          <div className="corner-badge-wrap showcase-corner-badge">
            {badgeOpen && (
              <div className="corner-popover" role="status">
                <strong>Monthly Reading Challenge</strong>
                <span>Pick 3 titles, earn stamps, unlock bonus club rewards.</span>
              </div>
            )}
            <button
              type="button"
              className="corner-monogram-btn"
              onClick={() => setBadgeOpen((v) => !v)}
              aria-expanded={badgeOpen}
              aria-label="Toggle monthly reading challenge tip"
            >
              <ReadRiotMonogram />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PromoRibbons() {
  return (
    <div className="promo-ribbons" aria-hidden="true">
      <div className="promo-strip promo-strip-pink">
        <div className="promo-track promo-track-left">
          <span>BUILD YOUR 3-BOOK BOX • CURATED MONTHLY PICKS • NO BORING HOMEWORK • </span>
          <span>BUILD YOUR 3-BOOK BOX • CURATED MONTHLY PICKS • NO BORING HOMEWORK • </span>
          <span>BUILD YOUR 3-BOOK BOX • CURATED MONTHLY PICKS • NO BORING HOMEWORK • </span>
        </div>
      </div>
      <div className="promo-strip promo-strip-cyan">
        <div className="promo-track promo-track-right">
          <span>READER-LED CONVERSATIONS • GIFT A READING RIOT • UNBOX BETTER STORIES • </span>
          <span>READER-LED CONVERSATIONS • GIFT A READING RIOT • UNBOX BETTER STORIES • </span>
          <span>READER-LED CONVERSATIONS • GIFT A READING RIOT • UNBOX BETTER STORIES • </span>
        </div>
      </div>
    </div>
  );
}

export function SignupSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setStatus(/^\S+@\S+\.\S+$/.test(email.trim()) ? "success" : "error");
  };

  return (
    <section className="signup-wrap" id="signup">
      <div className="signup">
        <div className="mail-art" aria-hidden="true">
          <span className="mail-star">✦</span>
          <span className="envelope">
            RR!<i>♥</i>
          </span>
          <span className="mail-line">⌁⌁⌁</span>
        </div>

        <div className="signup-copy">
          <p className="eyebrow">NO SPAM. JUST PLOT.</p>
          <h2>
            Good books in your <em>inbox?</em>
          </h2>
          <p>Get reading recommendations, club updates, and the occasional bookish surprise.</p>

          {status === "success" ? (
            <div className="form-success" role="status">
              <Check size={18} /> You’re on the list! Check your imaginary inbox.
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label className="sr-only" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus("idle");
                }}
                placeholder="you@yourinbox.com"
                aria-invalid={status === "error"}
              />
              <button type="submit" className="signup-submit-btn">
                <span>
                  <SplitChars text="Send me the good stuff" />
                </span>
                <span className="signup-submit-arrow" aria-hidden="true">
                  <ArrowRight size={17} />
                </span>
              </button>
              {status === "error" && (
                <p className="form-error" role="alert">
                  Pop in a valid email address and try again.
                </p>
              )}
            </form>
          )}
          <small>
            By subscribing, you agree to receive Read Riot updates. Unsubscribe whenever.
          </small>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const { navigateWithTransition } = useSite();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const enableParallax = mounted && !reduced;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [54, 0]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/") && !href.includes("#") && href !== pathname) {
      e.preventDefault();
      navigateWithTransition(href);
    }
  };

  return (
    <footer className="site-footer" ref={ref}>
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand-col">
            <Logo light />
            <p>
              A colourful book club for curious readers, dramatic plot twists, and much better group
              chats.
            </p>
            <div className="socials">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a href="mailto:hello@readriot.example" aria-label="Email Read Riot">
                @
              </a>
            </div>
          </div>

          <div className="footer-box-col" aria-hidden="true">
            <motion.div
              className="footer-box-parallax"
              style={enableParallax ? { rotate, y } : undefined}
            >
              <ReadRiotBoxArt className="footer-box-svg" />
            </motion.div>
          </div>

          <div className="footer-links-col">
            <div>
              <h3>Discover</h3>
              <Link href="/allbooks" onClick={(e) => go(e, "/allbooks")}>All monthly picks</Link>
              <Link href="/#genres">Mood explorer</Link>
              <Link href="/#how">How it works</Link>
              <Link href="/merch" onClick={(e) => go(e, "/merch")}>Club Merch</Link>
            </div>
            <div>
              <h3>Help</h3>
              <Link href="/faq" onClick={(e) => go(e, "/faq")}>FAQs</Link>
              <a href="mailto:hello@readriot.example">Contact</a>
              <Link href="/gifting" onClick={(e) => go(e, "/gifting")}>Gift memberships</Link>
              <Link href="/#signup">Delivery updates</Link>
            </div>
            <div>
              <h3>Follow the plot</h3>
              <p>Fresh recs and very strong opinions, once a month.</p>
              <Link className="footer-signup" href="/#signup">
                Join the reading list <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Read Riot. Fictional brand, real love of books.</span>
        <div>
          <Link href="/privacy-policy" onClick={(e) => go(e, "/privacy-policy")}>Privacy placeholder</Link>
          <Link href="/terms-of-service" onClick={(e) => go(e, "/terms-of-service")}>Terms placeholder</Link>
        </div>
      </div>
    </footer>
  );
}

function BookModal({
  book,
  selected,
  close,
  toggle,
}: {
  book: Book;
  selected: boolean;
  close: () => void;
  toggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: globalThis.KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", fn);
    ref.current?.focus();
    return () => {
      window.removeEventListener("keydown", fn);
    };
  }, [close]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={close}
    >
      <motion.div
        className="modal"
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        initial={{ y: 30, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 30, scale: 0.96 }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={close}
          aria-label="Close book details"
        >
          <X size={20} />
        </button>

        <div className="modal-cover" style={{ backgroundColor: book.cardBg }}>
          <Cover book={book} />
        </div>

        <div className="modal-copy">
          <div className="tag-row">
            {book.genres.map((g) => {
              const c = genreColors[g] ?? { bg: "#111", text: "#fff" };
              return (
                <span key={g} style={{ backgroundColor: c.bg, color: c.text }}>
                  {g}
                </span>
              );
            })}
          </div>
          <h2 id="modal-title">{book.title}</h2>
          <p className="author">by {book.author}</p>
          <div className="rating">
            <span aria-hidden="true">★★★★★</span> Reader rating {book.rating}
          </div>
          <p>{book.synopsis}</p>
          <blockquote>“{book.hook}”</blockquote>
          <div className="modal-cta-row">
            <button
              type="button"
              className={`modal-add ${selected ? "selected" : ""}`}
              onClick={toggle}
            >
              {selected ? (
                <>
                  <Minus size={17} /> Remove from my box
                </>
              ) : (
                <>
                  <Plus size={17} /> Add to my box
                </>
              )}
            </button>
            <TransitionLink
              href={`/books/${book.slug}`}
              onClick={close}
              className="modal-fullpage-link"
            >
              <BookOpen size={16} /> Read excerpt & notes
            </TransitionLink>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function BoxPanel({
  selected,
  close,
  toggle,
}: {
  selected: number[];
  close: () => void;
  toggle: (id: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const fn = (e: globalThis.KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", fn);
    ref.current?.focus();
    return () => {
      window.removeEventListener("keydown", fn);
    };
  }, [close]);

  return (
    <motion.div
      className="modal-backdrop box-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={close}
    >
      <motion.aside
        ref={ref}
        className="box-panel"
        role="dialog"
        aria-modal="true"
        aria-label="My monthly book box"
        tabIndex={-1}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 280 }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={close}
          aria-label="Close my box"
        >
          <X size={20} />
        </button>
        <p className="eyebrow">YOUR MONTHLY HAUL</p>
        <h2>
          My box <span>({selected.length}/3)</span>
        </h2>

        <div className="box-slots" aria-hidden="true">
          {[0, 1, 2].map((slot) => (
            <span key={slot} className={slot < selected.length ? "filled" : ""} />
          ))}
        </div>

        {selected.length ? (
          <div className="box-items">
            {selected.map((id) => {
              const b = books.find((x) => x.id === id);
              if (!b) return null;
              return (
                <article key={id}>
                  <Cover book={b} small />
                  <div>
                    <b>{b.title}</b>
                    <span>{b.author}</span>
                    <button type="button" onClick={() => toggle(id)}>
                      Remove
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-box">
            <Box size={48} />
            <h3>Your box is feeling light.</h3>
            <p>Add up to three stories that make you want to cancel your plans.</p>
          </div>
        )}

        <SplitButtonLink
          href="/#membership"
          variant="magenta"
          onClick={close}
          className="box-continue-btn"
        >
          Continue with {selected.length} {selected.length === 1 ? "book" : "books"}
        </SplitButtonLink>
      </motion.aside>
    </motion.div>
  );
}

function SignInModal({ close }: { close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"join" | "signin">("join");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fn = (e: globalThis.KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", fn);
    ref.current?.focus();
    return () => {
      window.removeEventListener("keydown", fn);
    };
  }, [close]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (/^\S+@\S+\.\S+$/.test(email.trim())) {
      setSubmitted(true);
    }
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={close}
    >
      <motion.div
        ref={ref}
        className="modal signin-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="signin-title"
        tabIndex={-1}
        initial={{ y: 26, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 26, scale: 0.96 }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={close}
          aria-label="Close sign in dialog"
        >
          <X size={20} />
        </button>

        <div className="signin-modal-left">
          <div className="signin-monogram">
            <ReadRiotMonogram />
          </div>
          <h3>{mode === "join" ? "Start your Read Riot" : "Welcome back"}</h3>
          <p>
            Sample account preview — join the club or preview how members customize up to three
            monthly hardcovers.
          </p>
          <div className="signin-stars">
            <Star size={14} fill="currentColor" />
            <span>4,000+ readers swapping picks</span>
          </div>
        </div>

        <div className="signin-modal-right">
          <div className="signin-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "join"}
              className={mode === "join" ? "active" : ""}
              onClick={() => {
                setMode("join");
                setSubmitted(false);
              }}
            >
              Join the club
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signin"}
              className={mode === "signin" ? "active" : ""}
              onClick={() => {
                setMode("signin");
                setSubmitted(false);
              }}
            >
              Sign in
            </button>
          </div>

          <h2 id="signin-title">
            {mode === "join" ? "Pick your first book box" : "Member sign in"}
          </h2>

          {submitted ? (
            <div className="form-success" role="status">
              <Check size={18} /> Demo invitation prepared for {email}! Browse picks in All Books.
            </div>
          ) : (
            <form className="signin-form" onSubmit={handleSubmit}>
              <label htmlFor="member-email">Email address</label>
              <input
                id="member-email"
                type="email"
                required
                placeholder="reader@readriot.example"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="signin-submit-btn">
                {mode === "join" ? "Continue to box preview" : "Send magic login link"}
                <ArrowRight size={16} />
              </button>
            </form>
          )}

          <p className="signin-footnote">
            Fiction club preview · <Link href="/terms-of-service" onClick={close}>Terms placeholder</Link> ·{" "}
            <Link href="/privacy-policy" onClick={close}>Privacy placeholder</Link>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function PageTransitionOverlay({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="page-transition-overlay"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="page-transition-wipe"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: [0, 1, 1, 0] }}
            transition={{ duration: 0.58, times: [0, 0.38, 0.62, 1], ease: [0.32, 0.72, 0, 1] }}
          />
          <motion.div
            className="page-transition-logo"
            initial={{ scale: 0.4, rotate: -45, opacity: 0 }}
            animate={{ scale: [0.4, 1.08, 1, 0.5], rotate: [-45, 0, 0, 35], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.58, times: [0, 0.38, 0.62, 1], ease: [0.32, 0.72, 0, 1] }}
          >
            <ReadRiotMonogram />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [selected, setSelected] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [modalBook, setModalBook] = useState<Book | null>(null);
  const [boxOpen, setBoxOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [boxToast, setBoxToast] = useState<string | null>(null);
  const [activeGenre, setActiveGenre] = useState("All");
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [pageTheme, setPageTheme] = useState<PageTheme>(() => getThemeForPath(pathname));
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setPageTheme(getThemeForPath(pathname));
  }, [pathname]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("read-riot-box");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setSelected(parsed.filter((n) => typeof n === "number").slice(0, 3));
        }
      }
    } catch {
      // Ignore storage restrictions
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem("read-riot-box", JSON.stringify(selected));
    } catch {
      // Ignore storage restrictions
    }
  }, [selected, hydrated]);

  const toggleBook = useCallback((id: number) => {
    setSelected((s) => {
      if (s.includes(id)) return s.filter((x) => x !== id);
      if (s.length >= 3) {
        setBoxToast("Your box is full (3/3 books). Open My box to swap a pick.");
        return s;
      }
      return [...s, id];
    });
  }, []);

  const clearBox = useCallback(() => setSelected([]), []);

  useEffect(() => {
    if (!boxToast) return;
    const t = setTimeout(() => setBoxToast(null), 3200);
    return () => clearTimeout(t);
  }, [boxToast]);

  useEffect(() => {
    const locked = Boolean(modalBook || boxOpen || signInOpen || mobileMenuOpen);
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalBook, boxOpen, signInOpen, mobileMenuOpen]);

  const navigateWithTransition = useCallback(
    (href: string) => {
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        router.push(href);
        return;
      }
      setIsTransitioning(true);
      setTimeout(() => {
        router.push(href);
        window.scrollTo({ top: 0, behavior: "auto" });
      }, 220);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 600);
    },
    [router]
  );

  return (
    <SiteContext.Provider
      value={{
        selected,
        toggleBook,
        clearBox,
        modalBook,
        setModalBook,
        boxOpen,
        setBoxOpen,
        signInOpen,
        setSignInOpen,
        mobileMenuOpen,
        setMobileMenuOpen,
        boxToast,
        setBoxToast,
        activeGenre,
        setActiveGenre,
        announcementVisible,
        setAnnouncementVisible,
        pageTheme,
        setPageTheme,
        navigateWithTransition,
        isTransitioning,
      }}
    >
      <Announcement />
      <Header />
      {children}
      <Footer />

      <PageTransitionOverlay active={isTransitioning} />

      <AnimatePresence>
        {boxToast && (
          <motion.div
            className="box-toast"
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <span>{boxToast}</span>
            <button type="button" onClick={() => setBoxOpen(true)}>
              Open box
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modalBook && (
          <BookModal
            book={modalBook}
            selected={selected.includes(modalBook.id)}
            close={() => setModalBook(null)}
            toggle={() => toggleBook(modalBook.id)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {boxOpen && (
          <BoxPanel
            selected={selected}
            close={() => setBoxOpen(false)}
            toggle={toggleBook}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {signInOpen && <SignInModal close={() => setSignInOpen(false)} />}
      </AnimatePresence>
    </SiteContext.Provider>
  );
}

export function usePageTheme(theme: PageTheme) {
  const { setPageTheme } = useSite();
  useEffect(() => {
    setPageTheme(theme);
  }, [theme, setPageTheme]);
}
