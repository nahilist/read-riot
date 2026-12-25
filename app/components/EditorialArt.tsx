"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import React, { useEffect, useId, useRef, useState } from "react";

export function HeroWaves() {
  return (
    <svg
      className="hero-waves"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M1440,125 C1290,45 1230,275 1045,305 C835,340 770,190 580,270 C400,346 435,555 245,650 C120,712 45,785 0,900 L1440,900 Z"
        fill="#faed8f"
      />
      <path
        d="M1440,360 C1310,280 1190,425 1020,400 C855,375 760,465 655,610 C555,748 450,820 345,900 L1440,900 Z"
        fill="#f9a220"
        opacity="0.45"
      />
      <path
        d="M1440,490 C1320,465 1210,590 1075,540 C935,488 830,545 770,685 C725,790 650,855 585,900 L1440,900 Z"
        fill="#f9a220"
        opacity="0.92"
      />
    </svg>
  );
}

export function SoftSectionWaves({ color = "#ffeaff" }: { color?: string }) {
  return (
    <svg
      className="section-waves"
      viewBox="0 0 1440 760"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M-60,520 C160,360 320,580 540,460 C760,340 820,160 1100,210 C1290,245 1380,140 1500,80 L1500,800 L-60,800 Z"
        fill={color}
      />
      <circle cx="170" cy="145" r="120" fill={color} opacity="0.6" />
    </svg>
  );
}

export function ReadRiotMonogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="4.2" />
      <path
        d="M27 56V26h14c7.2 0 12 4 12 10.2 0 4.6-2.5 8-6.8 9.4L54 56h-9.2l-6.6-9.4H35V56h-8Zm8-16.2h5.2c2.8 0 4.5-1.4 4.5-3.6 0-2.3-1.7-3.6-4.5-3.6H35v7.2Z"
        fill="currentColor"
      />
      <path d="M55 18l5-8 2.8 9.2" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="24" cy="21" r="3.4" fill="currentColor" />
    </svg>
  );
}

export function ReadRiotBoxArt({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 420 420"
      className={className}
      role="img"
      aria-label="Read Riot patterned hardcover book club box"
    >
      <defs>
        <clipPath id={compact ? "boxFaceCompact" : "boxFaceMain"}>
          <polygon points="88,78 302,30 374,254 162,334" />
        </clipPath>
        <pattern id={compact ? "halftoneCompact" : "halftoneMain"} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill="#153bc3" opacity="0.52" />
        </pattern>
      </defs>

      <g transform="rotate(-4 210 210)">
        {/* Left spine / depth */}
        <polygon
          points="56,112 88,78 162,334 126,356"
          fill="#1b1c26"
          stroke="#111111"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon
          points="56,112 72,95 144,344 126,356"
          fill="#ff008c"
          opacity="0.88"
        />

        {/* Bottom flap edge */}
        <polygon
          points="126,356 162,334 374,254 342,276"
          fill="#111111"
          stroke="#111111"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Top edge highlight */}
        <polygon
          points="56,112 88,78 302,30 274,60"
          fill="#faed8f"
          stroke="#111111"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Front cover face */}
        <polygon
          points="88,78 302,30 374,254 162,334"
          fill="#ffd24a"
          stroke="#111111"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Clipped wavy graphic pattern inside front cover */}
        <g clipPath={`url(#${compact ? "boxFaceCompact" : "boxFaceMain"})`}>
          <rect x="70" y="20" width="330" height="330" fill="#153bc3" />
          <rect x="70" y="20" width="330" height="330" fill={`url(#${compact ? "halftoneCompact" : "halftoneMain"})`} />
          <path
            d="M68,90 C150,30 200,150 285,82 C335,40 365,95 390,145 L395,295 C315,245 270,155 180,220 C125,260 80,200 68,175 Z"
            fill="#ff008c"
          />
          <path
            d="M80,210 C155,155 215,245 295,180 C340,145 375,185 395,245 L395,350 L75,350 Z"
            fill="#ffd24a"
          />
          <path
            d="M115,285 C175,240 230,305 310,248 C345,222 375,250 390,295 L385,360 L110,360 Z"
            fill="#1ce8ed"
          />
          <path
            d="M170,25 C215,75 185,150 250,185 C305,215 350,145 375,120"
            fill="none"
            stroke="#111111"
            strokeWidth="28"
            strokeLinecap="round"
          />
          <path
            d="M170,25 C215,75 185,150 250,185 C305,215 350,145 375,120"
            fill="none"
            stroke="#ffdbfd"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>

        {/* Crisp border over cover */}
        <polygon
          points="88,78 302,30 374,254 162,334"
          fill="none"
          stroke="#111111"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Circular Black Brand Seal */}
        <g transform="translate(216 146) rotate(-11)">
          <circle cx="0" cy="0" r="46" fill="#111111" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="39" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" strokeDasharray="3 3" />
          <text
            x="0"
            y="-18"
            textAnchor="middle"
            fill="#faed8f"
            fontSize="8.5"
            fontWeight="800"
            letterSpacing="1.8"
          >
            READ RIOT CLUB
          </text>
          <text
            x="0"
            y="8"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="22"
            fontWeight="900"
            letterSpacing="-1"
          >
            RR!
          </text>
          <text
            x="0"
            y="24"
            textAnchor="middle"
            fill="#ff7ac6"
            fontSize="8"
            fontWeight="800"
            letterSpacing="1.4"
          >
            MONTHLY BOX
          </text>
        </g>

        {/* Spine tiny badges */}
        <circle cx="105" cy="240" r="8" fill="#ffffff" opacity="0.9" />
        <circle cx="114" cy="268" r="8" fill="#faed8f" opacity="0.95" />
        <text x="105" y="243" textAnchor="middle" fontSize="9" fontWeight="900" fill="#111">★</text>
        <text x="114" y="271" textAnchor="middle" fontSize="9" fontWeight="900" fill="#111">♥</text>
      </g>
    </svg>
  );
}

export function StepIllustration({ step }: { step: number }) {
  if (step === 0) {
    return (
      <svg viewBox="0 0 220 180" className="step-svg" aria-hidden="true">
        {/* Calendar & happy explorer figure */}
        <g stroke="#111" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="92" y="22" width="102" height="86" rx="10" fill="#fff" />
          <path d="M92 46h102" fill="none" />
          <path d="M112 16v14M132 16v14M152 16v14M172 16v14" fill="none" />
          <path d="M106 60h74M106 74h74M106 88h74M124 46v54M143 46v54M162 46v54" strokeWidth="1.6" opacity="0.7" />
          <circle cx="162" cy="74" r="9" fill="#ffd24a" />
          {/* Reader character */}
          <circle cx="62" cy="54" r="14" fill="#111" />
          <path d="M48 48c-14 4-18 18-10 26 8 6 15-4 15-10" fill="#111" />
          <path d="M44 74c18-6 36 2 48 16l22-14 6 10-28 20c-8 6-16 4-22-2l-2 32H46l-2-36-18 14-8-10 26-26Z" fill="#ffdbfd" />
          <path d="M46 126l-10 32h14l8-28M68 126l14 32h16l-14-32" fill="#111" />
          <circle cx="57" cy="94" r="4" fill="none" strokeWidth="1.8" />
          <circle cx="69" cy="106" r="4" fill="none" strokeWidth="1.8" />
        </g>
      </svg>
    );
  }
  if (step === 1) {
    return (
      <svg viewBox="0 0 220 180" className="step-svg" aria-hidden="true">
        {/* Lounge chair & book reader */}
        <g stroke="#111" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 98l44 36h104l18-20" fill="none" strokeWidth="3.2" />
          <path d="M62 134l-14 26M148 134l12 26" fill="none" strokeWidth="3" />
          {/* Person reclining */}
          <circle cx="68" cy="48" r="12" fill="#ffd24a" />
          <path d="M54 44c4-12 24-12 28 0l4 6H50l4-6Z" fill="#111" />
          <path d="M58 64l34 38 42-2 14-24 12 6-18 32-56 4-40-40Z" fill="#111" />
          {/* Open book */}
          <path d="M126 52l22-10 6 34-22 10-6-34Z" fill="#fff" />
          <path d="M132 62l12-5M134 70l10-4" strokeWidth="1.8" />
          {/* Book stack beside */}
          <rect x="44" y="138" width="44" height="12" rx="3" fill="#ffd24a" />
          <rect x="48" y="125" width="40" height="12" rx="3" fill="#1ce8ed" />
          <rect x="42" y="112" width="42" height="12" rx="3" fill="#fff" />
        </g>
      </svg>
    );
  }
  if (step === 2) {
    return (
      <svg viewBox="0 0 220 180" className="step-svg" aria-hidden="true">
        {/* Biplane dropping parachuting book parcels */}
        <g stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Plane */}
          <path d="M84 52l68-22c14-4 24 6 16 18l-14 18-56 8-14-22Z" fill="#fff" />
          <path d="M108 26l40-10-8 24-40 10 8-24Z" fill="#ff008c" />
          <circle cx="156" cy="40" r="8" fill="#111" />
          <path d="M168 28c6 10 6 22 0 32" fill="none" strokeWidth="2.2" />
          {/* Parachute 1 */}
          <path d="M36 96c0-18 38-18 38 0Z" fill="#ffdbfd" />
          <path d="M38 96l17 26M72 96l-17 26" strokeWidth="1.6" />
          <rect x="42" y="122" width="26" height="22" rx="3" fill="#fff" />
          <path d="M42 133h26M55 122v22" strokeWidth="1.6" />
          {/* Parachute 2 */}
          <path d="M98 110c0-20 42-20 42 0Z" fill="#1ce8ed" />
          <path d="M100 110l19 28M138 110l-19 28" strokeWidth="1.6" />
          <rect x="104" y="138" width="30" height="24" rx="4" fill="#fff" />
          <path d="M104 150h30M119 138v24" strokeWidth="1.6" />
          {/* Parachute 3 */}
          <path d="M158 92c0-16 34-16 34 0Z" fill="#9982de" />
          <path d="M160 92l15 24M190 92l-15 24" strokeWidth="1.6" />
          <rect x="163" y="116" width="24" height="20" rx="3" fill="#fff" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 180" className="step-svg" aria-hidden="true">
      {/* Two friends chatting over books */}
      <g stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Speech bubbles */}
        <rect x="116" y="16" width="68" height="34" rx="10" fill="#111" />
        <path d="M126 50l-6 12 16-12" fill="#111" />
        <circle cx="136" cy="33" r="3.2" fill="#fff" stroke="none" />
        <circle cx="150" cy="33" r="3.2" fill="#fff" stroke="none" />
        <circle cx="164" cy="33" r="3.2" fill="#fff" stroke="none" />

        <rect x="36" y="114" width="60" height="32" rx="10" fill="#111" />
        <path d="M84 114l8-10-18 10" fill="#111" />
        <circle cx="54" cy="130" r="3" fill="#ffd24a" stroke="none" />
        <circle cx="66" cy="130" r="3" fill="#ffd24a" stroke="none" />
        <circle cx="78" cy="130" r="3" fill="#ffd24a" stroke="none" />

        {/* Left character */}
        <circle cx="58" cy="46" r="12" fill="#faed8f" />
        <path d="M40 72c10-10 26-10 36 0l14-6 6 10-20 14v22H42V88l-16-8 14-8Z" fill="#ffd24a" />
        {/* Right character */}
        <circle cx="156" cy="78" r="12" fill="#ff008c" />
        <path d="M132 104c12-12 34-12 46 0l14-12 8 10-18 18v34h-48v-32l-18-8 16-10Z" fill="#1ce8ed" />
      </g>
    </svg>
  );
}

export function WhyEmblemWithBadges({
  activeIndex = null,
  onSelectIndex,
}: {
  activeIndex?: number | null;
  onSelectIndex?: (idx: number | null) => void;
}) {
  const pillLabels: [number, string][] = [
    [0, "The unexpected pick"],
    [1, "Your box, your rules"],
    [2, "People who get it"],
    [3, "A monthly bright spot"],
  ];

  return (
    <div className="why-visual" aria-label="Why Read Riot highlights">
      <svg viewBox="0 0 360 360" className="why-circle-svg" aria-hidden="true">
        <defs>
          <path id="whyArc" d="M 55,180 A 125,125 0 1,1 305,180" />
        </defs>
        <text fill="#670a2e" fontSize="34" fontWeight="800" letterSpacing="-1" className="why-arc-text">
          <textPath href="#whyArc" startOffset="50%" textAnchor="middle">
            Why Read Riot?
          </textPath>
        </text>
        <circle cx="180" cy="196" r="105" fill="none" stroke="#670a2e" strokeWidth="14" />
        <path
          d="M144 242V154h38c21 0 34 11 34 29 0 13-7 23-20 27l22 32h-27l-19-28h-10v28h-18Zm18-45h16c8 0 13-4 13-11 0-7-5-11-13-11h-16v22Z"
          fill="#670a2e"
        />
        <path d="M214 138l16-24 7 26" stroke="#670a2e" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>

      {pillLabels.map(([idx, label]) => (
        <button
          key={label}
          type="button"
          className={`why-pill why-pill-${idx + 1} ${activeIndex === idx ? "is-active" : ""}`}
          onMouseEnter={() => onSelectIndex?.(idx)}
          onMouseLeave={() => onSelectIndex?.(null)}
          onFocus={() => onSelectIndex?.(idx)}
          onBlur={() => onSelectIndex?.(null)}
        >
          {label}
        </button>
      ))}
      <div className="why-pill why-pill-5">Zero homework</div>
    </div>
  );
}

export function HappyHeartSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 100" className={className} aria-hidden="true">
      <path
        d="M55 92C55 92 10 64 10 34C10 18 22 8 36 8C45 8 52 13 55 20C58 13 65 8 74 8C88 8 100 18 100 34C100 64 55 92 55 92Z"
        fill="#ff008c"
      />
      <ellipse cx="40" cy="40" rx="8" ry="12" fill="#fff" />
      <ellipse cx="66" cy="40" rx="8" ry="12" fill="#fff" />
      <ellipse cx="38" cy="41" rx="4.2" ry="7.5" fill="#111" />
      <ellipse cx="64" cy="41" rx="4.2" ry="7.5" fill="#111" />
      <path d="M46 58c3 5 11 5 14 0" fill="none" stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function GooglyEyesSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 64" className={className} aria-hidden="true">
      <ellipse cx="26" cy="32" rx="18" ry="26" fill="#fff" stroke="#111" strokeWidth="2.5" />
      <ellipse cx="66" cy="32" rx="18" ry="26" fill="#fff" stroke="#111" strokeWidth="2.5" />
      <ellipse cx="22" cy="35" rx="8" ry="13" fill="#4f2a14" />
      <ellipse cx="62" cy="35" rx="8" ry="13" fill="#4f2a14" />
      <circle cx="24" cy="30" r="3" fill="#fff" />
      <circle cx="64" cy="30" r="3" fill="#fff" />
    </svg>
  );
}

export function StarRatingSticker({ rating, label }: { rating: string; label: string }) {
  return (
    <div className="star-sticker" aria-label={`${label} ${rating}`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <path
          d="M60 4L75 38L112 42L84 67L92 104L60 85L28 104L36 67L8 42L45 38Z"
          fill="#ffd24a"
          stroke="#e59b12"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
      <span>
        <small>{label}</small>
        <b>{rating}</b>
      </span>
    </div>
  );
}

const confettiPieces = [
  { left: "6%", top: "14%", bg: "#ff008c", rot: -22, w: 18, h: 9, delay: 0 },
  { left: "15%", top: "28%", bg: "#ffd24a", rot: 35, w: 14, h: 8, delay: 0.2 },
  { left: "24%", top: "11%", bg: "#1ce8ed", rot: -14, w: 16, h: 8, delay: 0.4 },
  { left: "72%", top: "16%", bg: "#3b308f", rot: 26, w: 18, h: 9, delay: 0.1 },
  { left: "84%", top: "24%", bg: "#ff008c", rot: -32, w: 15, h: 8, delay: 0.35 },
  { left: "91%", top: "12%", bg: "#ffffff", rot: 18, w: 16, h: 8, delay: 0.5 },
  { left: "11%", top: "68%", bg: "#9982de", rot: 40, w: 15, h: 8, delay: 0.25 },
  { left: "34%", top: "76%", bg: "#ffd24a", rot: -18, w: 18, h: 9, delay: 0.15 },
  { left: "66%", top: "72%", bg: "#1ce8ed", rot: 22, w: 14, h: 8, delay: 0.45 },
  { left: "88%", top: "66%", bg: "#ffffff", rot: -28, w: 17, h: 9, delay: 0.3 },
];

export function ConfettiBurst() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const animateConfetti = mounted && !reduced;

  return (
    <div className="confetti-layer" aria-hidden="true">
      {confettiPieces.map((c, idx) => (
        <motion.span
          key={idx}
          className="confetti-piece"
          style={{
            left: c.left,
            top: c.top,
            width: c.w,
            height: c.h,
            backgroundColor: c.bg,
          }}
          initial={false}
          animate={
            animateConfetti
              ? {
                  scale: 1,
                  rotate: [c.rot, c.rot + 8, c.rot],
                  y: [0, -8, 0],
                }
              : { scale: 1, rotate: c.rot, y: 0 }
          }
          transition={{
            scale: { duration: 0.55, delay: c.delay },
            rotate: { duration: 4.5 + idx * 0.2, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 4 + idx * 0.25, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      ))}
    </div>
  );
}

export function CurvedScrollHeading({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathId = useId();
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const offset = useTransform(scrollYProgress, [0, 1], ["38%", "62%"]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const animateHeading = mounted && !reduced;

  return (
    <div className="curved-heading-wrap" ref={ref}>
      <svg viewBox="0 0 1200 220" className="curved-heading-svg" role="heading" aria-level={2}>
        <defs>
          <path id={pathId} d="M 20,190 Q 600,18 1180,190" fill="none" />
        </defs>
        <text className="curved-heading-text" fill="#111111" textAnchor="middle">
          {animateHeading ? (
            <motion.textPath href={`#${pathId}`} startOffset={offset}>
              {text}
            </motion.textPath>
          ) : (
            <textPath href={`#${pathId}`} startOffset="50%">
              {text}
            </textPath>
          )}
        </text>
      </svg>
    </div>
  );
}
