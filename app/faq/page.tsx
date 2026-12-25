"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Search, X } from "lucide-react";
import { useState } from "react";
import { SoftSectionWaves } from "../components/EditorialArt";
import {
  BoxShowcaseSection,
  PromoRibbons,
  SignupSection,
  usePageTheme,
} from "../components/SiteShell";
import { faqCategories } from "../data";

export default function FaqPage() {
  usePageTheme("pale-blue");
  const [activeCat, setActiveCat] = useState(faqCategories[0].id);
  const [openKey, setOpenKey] = useState<string>(`${faqCategories[0].id}-0`);
  const [query, setQuery] = useState("");

  const qNorm = query.trim().toLowerCase();
  const visibleCategories = faqCategories
    .map((cat) => ({
      ...cat,
      items: qNorm
        ? cat.items.filter(
            (item) =>
              item.q.toLowerCase().includes(qNorm) ||
              item.a.toLowerCase().includes(qNorm) ||
              cat.title.toLowerCase().includes(qNorm)
          )
        : cat.items,
    }))
    .filter((cat) => cat.items.length > 0);

  const jumpTo = (id: string) => {
    setActiveCat(id);
    document.getElementById(`faq-${id}`)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <section className="page-hero page-hero-cyan">
        <SoftSectionWaves color="#ddfcfc" />
        <div className="page-hero-inner">
          <p className="eyebrow" style={{ justifyContent: "center" }}>
            HELP ARCHIVE
          </p>
          <h1>Common questions</h1>
          <p className="page-hero-sub">
            The complete guide to Read Riot boxes, shipping coverage, gifting, merch, and reader
            chats.
          </p>
        </div>
      </section>

      <div className="faq-search-band">
        <label className="search" htmlFor="faq-search">
          <Search size={18} />
          <span className="sr-only">Search frequently asked questions</span>
          <input
            id="faq-search"
            name="faq-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any question (e.g., shipping, tote, gifting)..."
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear FAQ search"
              style={{
                border: 0,
                background: "transparent",
                display: "grid",
                placeItems: "center",
                padding: 4,
              }}
            >
              <X size={16} />
            </button>
          )}
        </label>
      </div>

      <div className="faq-page-shell">
        <aside className="faq-sidebar" aria-label="FAQ categories">
          <p className="eyebrow" style={{ marginBottom: 6 }}>
            Categories
          </p>
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              data-color={cat.colorKey}
              className={`faq-cat-pill ${activeCat === cat.id ? "active" : ""}`}
              onClick={() => jumpTo(cat.id)}
            >
              <span>
                <span className="faq-cat-emoji">{cat.emoji}</span> {cat.title}
              </span>
              <span>{cat.items.length}</span>
            </button>
          ))}
        </aside>

        <div>
          <div className="faq-mobile-strip" role="navigation" aria-label="Mobile FAQ categories">
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                data-color={cat.colorKey}
                className={`faq-cat-pill ${activeCat === cat.id ? "active" : ""}`}
                style={{ flexShrink: 0 }}
                onClick={() => jumpTo(cat.id)}
              >
                <span className="faq-cat-emoji">{cat.emoji}</span> {cat.title}
              </button>
            ))}
          </div>

          {visibleCategories.length === 0 ? (
            <div className="empty" style={{ padding: "64px 20px" }}>
              <h3>No matching questions found.</h3>
              <p>Try searching another keyword or reset to view every category.</p>
              <button type="button" className="reset-search-btn" onClick={() => setQuery("")}>
                Reset search
              </button>
            </div>
          ) : (
            visibleCategories.map((cat) => (
              <section
                key={cat.id}
                id={`faq-${cat.id}`}
                data-color={cat.colorKey}
                className="faq-cat-group"
              >
                <div className="faq-cat-group-head">
                  <span className="faq-cat-emoji" style={{ fontSize: 28 }}>
                    {cat.emoji}
                  </span>
                  <h2>{cat.title}</h2>
                </div>

                <div className="accordion" style={{ marginTop: 0 }}>
                  {cat.items.map((item, idx) => {
                    const key = `${cat.id}-${idx}`;
                    const isOpen = Boolean(qNorm) || openKey === key;
                    return (
                      <article key={item.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => {
                            setActiveCat(cat.id);
                            setOpenKey(isOpen ? "" : key);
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
                              transition={{ duration: 0.22 }}
                            >
                              <p>{item.a}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </div>

      <PromoRibbons />
      <BoxShowcaseSection />
      <SignupSection />
    </main>
  );
}
