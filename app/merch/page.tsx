"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { useState } from "react";
import { ConfettiBurst, CurvedScrollHeading } from "../components/EditorialArt";
import {
  BoxShowcaseSection,
  SectionHeading,
  SignupSection,
  SplitActionButton,
  SplitButtonLink,
  usePageTheme,
} from "../components/SiteShell";
import { faqCategories, merchFeatures } from "../data";

const merchFaqs = faqCategories.find((c) => c.id === "merch")?.items ?? [];

export default function MerchPage() {
  usePageTheme("merch-green");
  const [reserved, setReserved] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main>
      <section className="page-hero page-hero-green merch-confetti-hero">
        <ConfettiBurst />
        <div className="page-hero-inner">
          <p className="hero-script-eyebrow" style={{ justifyContent: "center" }}>
            <Sparkles size={15} /> Club Goods Drop
          </p>
          <h1>Celebrate with our limited-edition anniversary tote</h1>
          <p className="page-hero-sub">
            Heavyweight 16oz organic cotton canvas built to haul three fresh hardcovers, snacks, and
            very strong reading opinions.
          </p>
          <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
            <SplitButtonLink href="#tote-card" variant="magenta">
              Buy a tote!
            </SplitButtonLink>
          </div>
        </div>
      </section>

      <section className="merch-tote-showcase" id="tote-card">
        <div className="merch-price-card">
          <img
            src="/images/merch-tote.jpg"
            alt="Read Riot limited-edition natural canvas book club tote bag"
            width={600}
            height={600}
            className="merch-main-photo"
          />
          <div>
            <p className="eyebrow">
              <ShoppingBag size={14} /> LIMITED EDITION
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display), sans-serif",
                fontSize: "clamp(30px, 3.4vw, 44px)",
                fontWeight: 800,
                lineHeight: 0.96,
                margin: "0 0 12px",
              }}
            >
              Get your anniversary tote
            </h2>
            <div className="gift-tier-price" style={{ marginBottom: 8 }}>
              £— <small style={{ fontSize: 15, fontWeight: 600 }}>sample price placeholder</small>
            </div>
            <p style={{ color: "var(--muted)", lineHeight: 1.55, marginBottom: 20 }}>
              Available with or without a club membership. Features signature Read Riot color-block
              badges, a front book-pocket slip, and sturdy brass zip pocket inside.
            </p>

            <SplitActionButton
              variant={reserved ? "dark" : "magenta"}
              onClick={() => setReserved((v) => !v)}
            >
              {reserved ? "Reserved in sample cart" : "Buy a tote!"}
            </SplitActionButton>

            {reserved && (
              <div className="form-success" role="status" style={{ marginTop: 16 }}>
                <Check size={18} /> Tote reservation preview added (sample demo state).
              </div>
            )}
          </div>
        </div>
      </section>

      <CurvedScrollHeading text="Carry three hardcovers in style!" />

      <section className="merch-feature-rows">
        {merchFeatures.map((feat, idx) => (
          <article
            key={feat.id}
            className={`merch-feature-row ${idx % 2 === 1 ? "reversed" : ""}`}
          >
            <div className="merch-feature-art">
              <img src={feat.image} alt={feat.alt} width={600} height={480} />
            </div>
            <div className="merch-feature-copy">
              <p className="eyebrow">0{idx + 1} · CRAFT DETAILS</p>
              <h3>{feat.title}</h3>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--muted)" }}>
                {feat.description}
              </p>
            </div>
          </article>
        ))}
      </section>

      <BoxShowcaseSection />

      <section className="faq section">
        <div className="faq-inner">
          <SectionHeading
            kicker="MERCH DETAILS"
            title={
              <>
                Merch <em>FAQ</em>
              </>
            }
            center
          />
          <div className="accordion">
            {merchFaqs.map((f, i) => {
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

      <SignupSection />
    </main>
  );
}
