"use client";

import { SoftSectionWaves } from "../components/EditorialArt";
import { SignupSection, usePageTheme } from "../components/SiteShell";

export default function PrivacyPolicyPage() {
  usePageTheme("pale-blue");

  return (
    <main>
      <section className="page-hero page-hero-cyan">
        <SoftSectionWaves color="#ddfcfc" />
        <div className="page-hero-inner">
          <h1>Privacy Policy</h1>
          <p className="page-hero-sub">
            What we collect, why we collect it, and what we never share.
          </p>
        </div>
      </section>

      <article className="legal-richtext">
        <div className="legal-callout">
          Fictional Demo Placeholder: Read Riot stores your temporary box selections locally in your
          browser (<code>localStorage</code>) for preview convenience and does not transmit form
          entries to an external backend.
        </div>

        <h2>1. Local Storage &amp; Box State</h2>
        <p>
          Your chosen monthly picks (<code>read-riot-box</code>) are saved locally inside your
          browser so your selections stay intact as you explore All Books, book pages, Gifting,
          Merch, and FAQs.
        </p>

        <h2>2. Newsletter &amp; Account Previews</h2>
        <p>
          Submitting the newsletter or sign-in preview forms validates email formatting in-browser
          and displays confirmation states without storing personal data on external servers.
        </p>

        <h2>3. Updating Before Launch</h2>
        <p>
          Before launching a live service, update this page with your data controller contact
          details, analytics disclosures, and regional privacy rights notices.
        </p>
      </article>

      <SignupSection />
    </main>
  );
}
