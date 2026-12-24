"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Gift, Minus, Plus, Sparkles } from "lucide-react";
import { useState } from "react";
import {
  ConfettiBurst,
  CurvedScrollHeading,
  ReadRiotBoxArt,
} from "../components/EditorialArt";
import {
  BoxShowcaseSection,
  SectionHeading,
  SignupSection,
  SplitActionButton,
  SplitButtonLink,
  usePageTheme,
} from "../components/SiteShell";
import { faqCategories, giftRegions } from "../data";

const giftingFaqs = faqCategories.find((c) => c.id === "gifting")?.items ?? [];

export default function GiftingPage() {
  usePageTheme("pale-pink");
  const [region, setRegion] = useState<keyof typeof giftRegions>("USA");
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState(0);

  const activeRegion = giftRegions[region];

  return (
    <main>
      <section className="page-hero page-hero-pink">
        <ConfettiBurst />
        <div className="page-hero-inner">
          <p className="hero-script-eyebrow" style={{ justifyContent: "center" }}>
            <Sparkles size={15} /> Happy mail without guesswork
          </p>
          <h1>A gift so good you’re going to want to borrow it</h1>
          <p className="page-hero-sub">
            Gift a Read Riot membership and let your favourite reader pick every single title. Instant
            digital gift card, zero shelf detective work.
          </p>

          <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
            <SplitButtonLink href="#gift-tiers" variant="magenta">
              Shop gifts!
            </SplitButtonLink>
          </div>

          <div style={{ maxWidth: 270, margin: "34px auto -50px" }}>
            <ReadRiotBoxArt />
          </div>
        </div>
      </section>

      <section className="section" id="gift-tiers" style={{ textAlign: "center" }}>
        <SectionHeading
          kicker="CHOOSE YOUR GIFT"
          title={
            <>
              Our <em>subscriptions</em>
            </>
          }
          copy="Select a region to preview gift bundles. All prices shown are sample placeholders."
          center
        />

        <div className="region-tabs-bar" role="tablist" aria-label="Gift region selector">
          {(Object.keys(giftRegions) as (keyof typeof giftRegions)[]).map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={region === r}
              className={`region-tab-btn ${region === r ? "active" : ""}`}
              onClick={() => {
                setRegion(r);
                setSelectedTier(null);
              }}
            >
              {r}
            </button>
          ))}
        </div>

        <div key={region} className="gift-tiers-grid" style={{ marginTop: 34 }}>
          {activeRegion.tiers.map((tier, idx) => (
            <article
              key={tier.duration}
              className={`gift-tier-card ${idx === 1 ? "featured" : ""}`}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  <Gift size={14} /> {tier.books}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display), sans-serif",
                    fontSize: 26,
                    fontWeight: 800,
                    margin: "10px 0 6px",
                  }}
                >
                  {tier.duration}
                </h3>
                <div className="gift-tier-price">{tier.price}</div>
                <small style={{ color: "var(--muted)" }}>{tier.note}</small>
              </div>

              <SplitActionButton
                variant={selectedTier === tier.duration ? "dark" : "magenta"}
                onClick={() => setSelectedTier(tier.duration)}
              >
                {selectedTier === tier.duration ? "Gift preview ready" : "Buy gift!"}
              </SplitActionButton>
            </article>
          ))}
        </div>

        {selectedTier && (
          <div
            className="form-success"
            role="status"
            style={{ maxWidth: 560, margin: "26px auto 0", justifyContent: "center" }}
          >
            <Check size={18} /> Selected {selectedTier} ({region} placeholder). Connect checkout here
            before launch!
          </div>
        )}

        <CurvedScrollHeading text="A gift outside of the box" />

        <div className="gift-perks-grid" style={{ textAlign: "left" }}>
          <article className="gift-perk-card">
            <h3>They pick their own books</h3>
            <p>
              No guessing whether they already own a bestseller—your recipient logs in on the 1st and
              builds their dream box.
            </p>
          </article>
          <article className="gift-perk-card" style={{ background: "var(--pale-yellow)" }}>
            <h3>Exclusive hardcovers</h3>
            <p>
              Curated club editions, custom foil-style motifs, and themed bookmarks arrive tucked in
              every Read Riot parcel.
            </p>
          </article>
          <article className="gift-perk-card" style={{ background: "var(--soft-pink)" }}>
            <h3>Join the community!</h3>
            <p>
              Every gift unlocks reader-led threads, reaction chats, and seasonal Members’ Choice
              voting.
            </p>
          </article>
        </div>
      </section>

      <BoxShowcaseSection />

      <section className="faq section">
        <div className="faq-inner">
          <SectionHeading
            kicker="GIFTING DETAILS"
            title={
              <>
                Gifting <em>FAQ</em>
              </>
            }
            center
          />
          <div className="accordion">
            {giftingFaqs.map((f, i) => {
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
              See all FAQ
            </SplitButtonLink>
          </div>
        </div>
      </section>

      <SignupSection />
    </main>
  );
}
