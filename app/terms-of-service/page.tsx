"use client";

import { SoftSectionWaves } from "../components/EditorialArt";
import { SignupSection, usePageTheme } from "../components/SiteShell";

export default function TermsOfServicePage() {
  usePageTheme("pale-blue");

  return (
    <main>
      <section className="page-hero page-hero-cyan">
        <SoftSectionWaves color="#ddfcfc" />
        <div className="page-hero-inner">
          <h1>Terms of Service</h1>
          <p className="page-hero-sub">
            The fine print. Worth a read even if you’d rather be reading something else.
          </p>
        </div>
      </section>

      <article className="legal-richtext">
        <div className="legal-callout">
          Fictional Demo Placeholder: Read Riot is a fictional sample book club project. Replace
          these placeholder terms with your verified legal documentation before production launch.
        </div>

        <h2>1. Overview</h2>
        <p>
          These placeholder Terms of Service govern your access to the Read Riot web experience,
          including browsing monthly picks, previewing boxes, and testing gift or merch flows.
        </p>

        <h2>2. Sample Memberships &amp; Credits</h2>
        <p>
          Monthly box selections allow up to three sample titles per box in this interactive demo.
          No real payment processing, billing cycle, or physical shipment is triggered on this site.
        </p>

        <h2>3. Gifts &amp; Club Goods</h2>
        <p>
          Gift bundles and anniversary merch items display sample placeholder pricing. Availability,
          shipping regions, and refund schedules should be populated prior to launch.
        </p>

        <h2>4. Contact</h2>
        <p>
          Questions about Read Riot placeholder copy? Reach out to{" "}
          <a href="mailto:hello@readriot.example" style={{ textDecoration: "underline" }}>
            hello@readriot.example
          </a>
          .
        </p>
      </article>

      <SignupSection />
    </main>
  );
}
