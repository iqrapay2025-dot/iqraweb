import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { IslamicPattern } from "./IslamicPattern";

import { useLanguage } from "../contexts/LanguageContext";
import toh11Photo from "../assets/ambassador-toh11.jpeg";
import aki18Photo from "../assets/ambassador-aki18.jpeg";
import ade06Photo from "../assets/ambassador-ade06.jpeg";
import law19Photo from "../assets/951948440012770967.jpeg";
import sekinahPhoto from "../assets/ambassador-sekinah.jpeg";
import balikisPhoto from "../assets/ambassador-balikis.jpeg";
import far21Photo from "../assets/download (5).jpeg";
import ssa23Photo from "../assets/🌙 Covered with Dignity, Blessed with Iman🖤🌷.jpeg";
import sofiyyahPhoto from "../assets/sofiyyah.jpg";
// Locally-imported uploads reused (cycled) across the cards that don't have a
// dedicated photo. (Remote hot-links were avoided so the images reliably render.)
import campus1 from "../assets/campus-photo-1.jpg";
import campus2 from "../assets/campus-photo-2.jpg";
import campus3 from "../assets/campus-photo-3.jpg";
import campus4 from "../assets/campus-photo-4.jpg";
import campus5 from "../assets/campus-photo-5.jpg";
import campus6 from "../assets/campus-photo-6.jpg";

interface CampusAmbassadorsPageProps {
  onNavigate?: (page: string) => void;
}

// Brand palette (per brief)
const DEEP_TEAL = "var(--primary)";
const COCOA = "var(--secondary)";
const CREAM = "var(--accent)";

const AMBASSADORS = [
  { name: "Olahan Khadijah", school: "University of Lagos", code: "IQP-OLK01" },
  {
    name: "Firdaous Ismail",
    school: "Lagos State University",
    code: "IQP-FIR02",
  },
  {
    name: "Sanni Faatimah Omotoyosi",
    school: "University of Ilorin",
    code: "IQP-SAN03",
  },
  {
    name: "Zaynab Adenike Hassan",
    school: "University of Lagos",
    code: "IQP-ZAY04",
  },
  {
    name: "Maimunah Mustapha",
    school: "University of Ilorin",
    code: "IQP-MAI05",
  },
  { name: "Adewuyi Abdulgafar", school: "FUHSI", code: "IQP-ADE06" },
  {
    name: "Hadiyyatullaah Ajibola",
    school: "University of Medical Sciences, Ondo",
    code: "IQP-HAD07",
  },
  {
    name: "Khadijah Adeniran",
    school: "College of Medicine UNILAG",
    code: "IQP-KHA08",
  },
  {
    name: "Rofiah Abdulganiyu",
    school: "College of Nursing Science NOH Igbobi",
    code: "IQP-ROF09",
  },
  {
    name: "Kamaldeen Uswat Hassanat",
    school: "Abiola Ajimobi Technical University",
    code: "IQP-KAM10",
  },
  {
    name: "Toheeb Ayomide Lawal",
    school: "Kwara State University, Malete",
    code: "IQP-TOH11",
  },
  { name: "Rodiyya Ismail", school: "University of Ilorin", code: "IQP-ROD12" },
  {
    name: "Sheu Salamot",
    school: "College of Nursing Sciences Eleyele Ibadan",
    code: "IQP-SHE13",
  },
  {
    name: "Abdulkareem Rodiyah Kehinde",
    school: "Lagos State University of Education",
    code: "IQP-ABD14",
  },
  {
    name: "Kareem Rokibah",
    school: "Lagos State University of Education",
    code: "IQP-KAR15",
  },
  {
    name: "Aderinoye Suliyat",
    school: "University of Ilorin",
    code: "IQP-ADR16",
  },
  {
    name: "Zainab MuhammadAwwal",
    school: "University of Ilorin",
    code: "IQP-ZAM17",
  },
  {
    name: "Akindele Abdur-Rahman Ayomide",
    school: "Adekunle Ajasin University Akungba",
    code: "IQP-AKI18",
  },
  {
    name: "Lawal Fawaz",
    school: "University of Lagos State Science and Technology",
    code: "IQP-LAW19",
  },
  {
    name: "Adebayo Sekinah Asabi",
    school: "University of Ibadan",
    code: "IQP-SEK20",
  },
  {
    name: "Amidu Balikis Omotoyosi",
    school: "University of Ilorin",
    code: "IQP-BAL21",
  },
  {
    name: "Sulayman Faridah Kehinde",
    school: "University of Ilorin",
    code: "IQP-FAR22",
  },
  {
    name: "Sanni Suliat Adeshubomi",
    school: "Federal University of Agriculture, Abeokuta",
    code: "IQP-SSA23",
  },
  {
    name: "Sofiyyah Ajibola Ibrahim",
    school: "Federal University of Technology, Akure",
    code: "IQP-SOF24",
  },
];

// Placeholder portrait photos for the carousel cards (one per ambassador,
// in the same order). Swap these for real ambassador photos at any time.
const STOCK_PHOTOS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1541823709867-1b206113eafd?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=400&h=400&fit=crop",
];

// Local campus photos cycled across cards that don't have a dedicated
// upload. They're explicitly assigned to the first batch of cards below; any
// card WITHOUT a mapped photo automatically cycles through this set so it
// still shows a real image. Kept as local imports (no remote hot-links) so
// every visitor sees the same photos reliably.
const AMBASSADOR_IMAGES = [
  campus1,
  campus2,
  campus3,
  campus4,
  campus5,
  campus6,
];

// Real ambassador photos, keyed by referral code. These override the stock
// images for matching cards. Any card WITHOUT a mapping falls back to the
// cycling local set (see photoForCard below) — never an out-of-bounds value.
const AMBASSADOR_PHOTOS: Record<string, string> = {
  "IQP-TOH11": toh11Photo,
  "IQP-AKI18": aki18Photo,
  "IQP-ADE06": ade06Photo,
  "IQP-OLK01": AMBASSADOR_IMAGES[0],
  "IQP-FIR02": AMBASSADOR_IMAGES[1],
  "IQP-SAN03": AMBASSADOR_IMAGES[2],
  "IQP-ZAY04": AMBASSADOR_IMAGES[3],
  "IQP-MAI05": AMBASSADOR_IMAGES[4],
  "IQP-HAD07": AMBASSADOR_IMAGES[5],
  "IQP-LAW19": law19Photo,
  "IQP-SEK20": sekinahPhoto,
  "IQP-BAL21": balikisPhoto,
  "IQP-FAR22": far21Photo,
  "IQP-SSA23": ssa23Photo,
  "IQP-SOF24": sofiyyahPhoto,
};

const STATS = [
  { value: "24", key: "campusPage.statAmbassadors" },
  { value: "14", key: "campusPage.statSchools" },
  { value: "1", key: "campusPage.statMission" },
];

// Published CSV export of the weekly leaderboard sheet.
// If this ever returns a 404, re-paste the sheet's "Publish to the web"
// CSV link here — the section then degrades to the fallback message.
const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vT06PfG2nQYj3CghPSOrOlc-rZ_yUCfVYKDI3ldeIvC6eOL7sfM1exxY5YB3-QNflgaLpr31Gawqipu/pub?gid=772222314&single=true&output=csv";

interface LeaderboardEntry {
  rank: number;
  name: string;
  school: string;
  code: string;
  posts: string;
  referrals: string;
  total: number;
  photo: string | null;
}

// Two-letter initials, shown only when an ambassador has no matched portrait.
function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

// Rank accent cycle for the avatar rings: 1st = gold, 2nd = teal, 3rd = cocoa
// (repeats for lower ranks). The rank-number badges reuse the original cycle
// (teal / cocoa / gold) to stay consistent with the rest of the page.
const RING_CLASS = ["gold", "teal", "cocoa"] as const;
const RING_HEX: Record<(typeof RING_CLASS)[number], string> = {
  gold: "var(--accent-foreground)",
  teal: "var(--primary)",
  cocoa: "var(--secondary)",
};
function ringForRank(rank: number): (typeof RING_CLASS)[number] {
  return RING_CLASS[(rank - 1) % 3];
}

// Resolve the exact portrait shown on the ambassador card for a referral code,
// so every leaderboard circle displays the same image as its card.
function photoForCode(code: string): string | null {
  const idx = AMBASSADORS.findIndex((a) => a.code === code);
  if (idx < 0) return null;
  return photoForCard(code, idx);
}

// Bounds-safe portrait for both the carousel cards and the leaderboard.
// An explicit mapping (by referral code) wins; otherwise a stable local photo
// is cycled. Every fallback is length-guarded, so adding ambassadors or
// swapping the photo set never yields a missing `src`.
function photoForCard(code: string, index: number): string | null {
  if (code) {
    const mapped = AMBASSADOR_PHOTOS[code];
    if (mapped) return mapped;
  }
  const safeIndex = Math.abs(index);
  if (AMBASSADOR_IMAGES.length > 0) {
    const campus = AMBASSADOR_IMAGES[safeIndex % AMBASSADOR_IMAGES.length];
    if (campus) return campus;
  }
  if (STOCK_PHOTOS.length > 0) {
    return STOCK_PHOTOS[safeIndex % STOCK_PHOTOS.length] ?? null;
  }
  return null;
}

// ——— Leaderboard fetch cache ———
// The published CSV is refetched on a fixed interval and again whenever the
// window regains focus. A thin in-memory guard stops rapid focus events from
// fanning out concurrent requests to the same URL, and reuses a recent result
// instead of re-parsing it (fewer hits, no redundant work for a static sheet).
const LEADERBOARD_TTL_MS = 15_000;
let leaderboardCache: {
  url: string;
  timestamp: number;
  data: LeaderboardEntry[] | null;
  inFlight: boolean;
} | null = null;

const LEADERBOARD_CSS = `
    .iqrapay-leaderboard {
    font-family: var(--font-sans), ui-sans-serif, system-ui, sans-serif;
    max-width: 840px;
    margin: 0 auto;
    padding: 0 8px;
  }
  .lb-empty,
  .lb-loading {
    text-align: center;
    color: var(--muted-foreground);
    padding: 2.5rem 1rem;
    font-size: 15px;
  }

  /* ===== Podium (top 3) ===== */
  .leaderboard-content {
    width: 100%;
  }
  .podium-row {
    display: flex;
    align-items: end;
    justify-content: center;
    gap: 22px;
    margin: 12px auto 18px;
    max-width: 660px;
  }
  .podium-spot {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }
  /* Stepped platform under each avatar: 1st tallest, then 2nd, then 3rd. */
  .podium-step {
    width: 130px;
    border-radius: 10px 10px 0 0;
    background: var(--muted);
  }
  .podium-spot.first  .podium-step { height: 48px; }
  .podium-spot.second .podium-step { height: 32px; }
  .podium-spot.third  .podium-step { height: 18px; }

  .avatar-ring {
    --ring: var(--border);
    --ring-w: 6px;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: var(--ring);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    box-sizing: border-box;
  }
  .podium-spot.first .avatar-ring {
    width: 108px;
    height: 108px;
    --ring-w: 7px;
  }
  .avatar-ring.gold   { --ring: var(--accent-foreground); }
  .avatar-ring.teal  { --ring: var(--primary); }
  .avatar-ring.cocoa { --ring: var(--secondary); }
  .avatar-ring img {
    width: calc(100% - var(--ring-w));
    height: calc(100% - var(--ring-w));
    object-fit: cover;
    object-position: center top;
    border-radius: 50%;
    display: block;
  }
  .avatar-ring .init {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 30px;
    letter-spacing: 1px;
    color: var(--secondary-foreground);
  }

  .crown {
    position: absolute;
    top: -11px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 26px;
    color: var(--accent-foreground);
    filter: drop-shadow(0 3px 6px color-mix(in srgb, var(--foreground) 18%, transparent));
    animation: crown-bob 2.4s ease-in-out infinite;
    z-index: 2;
  }
  .podium-spot.first .crown {
    font-size: 28px;
    top: -13px;
  }
  @keyframes crown-bob {
    0%, 100% { transform: translate(-50%, 0) scale(1); opacity: 0.92; }
    50% { transform: translate(-50%, -3px) scale(1.14); opacity: 1; }
  }

  .p-name {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 15px;
    color: var(--foreground);
    text-align: center;
    white-space: nowrap;
  }
  .p-xp {
    font-size: 13px;
    font-weight: 600;
    color: var(--muted-foreground);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 5px;
    /* Keep the full "posts · referrals · points" line on one row when
       there is room, but let it wrap onto a second line instead of
       clipping/overflowing when space runs out. */
    white-space: normal;
    line-height: 1.35;
    max-width: 100%;
    min-width: 0;
  }
  .podium-base {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 15px;
    letter-spacing: 0.6px;
    color: var(--muted-foreground);
  }
    /* ===== Full ranking list ===== */
  .rank-list {
    display: flex;
    flex-direction: column;
    gap: 9px;
    max-width: 660px;
    margin: 0 auto;
  }
  .rank-row {
    display: flex;
    align-items: center;
    gap: 13px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 10px 14px;
    box-shadow: 0 1px 6px color-mix(in srgb, var(--secondary) 4%, transparent);
    transition: box-shadow 0.18s ease;
  }
  .rank-row:hover {
    box-shadow: 0 8px 20px color-mix(in srgb, var(--secondary) 8%, transparent);
  }
  .r-num {
    --bg: var(--muted-foreground);
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 13px;
    color: var(--secondary-foreground);
    background: var(--bg);
    flex-shrink: 0;
  }
  .rank-1 .r-num { --bg: ${DEEP_TEAL}; }    /* teal */
  .rank-2 .r-num { --bg: ${COCOA}; }       /* cocoa */
  .rank-3 .r-num { --bg: ${RING_HEX.gold}; } /* gold */
  .r-avatar {
    --ring: var(--border);
    --ring-w: 2px;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: var(--ring);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    flex-shrink: 0;
  }
  .r-avatar.gold   { --ring: ${RING_HEX.gold}; }
  .r-avatar.teal  { --ring: ${RING_HEX.teal}; }
  .r-avatar.cocoa { --ring: ${RING_HEX.cocoa}; }
  .r-avatar img {
    width: calc(100% - var(--ring-w));
    height: calc(100% - var(--ring-w));
    object-fit: cover;
    object-position: center top;
    border-radius: 50%;
    display: block;
  }
  .r-avatar .init {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 15px;
    color: var(--secondary-foreground);
  }
  .r-info {
    flex: 1 1 auto;
    min-width: 0;
  }
  .r-name {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 14px;
    color: var(--foreground);
    /* Long names wrap instead of bleeding into the stats column. */
    overflow-wrap: anywhere;
  }
  .r-school {
    font-size: 12px;
    color: var(--muted-foreground);
    margin-top: 1px;
    overflow-wrap: anywhere;
  }
  .r-xp {
    font-weight: 600;
    font-size: 13px;
    color: var(--foreground);
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    text-align: right;
    gap: 4px;
    /* Let the longer "posts · referrals · points" line wrap onto further
       lines instead of forcing the name column off-screen. min-width: 0
       lets this flex item shrink so wrapped text breaks cleanly. */
    white-space: normal;
    line-height: 1.35;
    flex-shrink: 1;
    min-width: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .crown { animation: none; }
    .rank-row { transition: none; }
  }

  @media (max-width: 639px) {
    /* — Responsive podium —
       Each spot is pinned to exactly one third of the row (minus the gap),
       so the trio can never overflow the container or drift off-centre on
       narrow viewports. Steps and rings scale fluidly below their desktop
       caps instead of using fixed pixel widths. */
    .iqrapay-leaderboard { padding: 0 4px; }
    .podium-row {
      gap: clamp(6px, 2.5vw, 14px);
      max-width: 100%;
    }
    .podium-spot {
      flex: 1 1 0;
      min-width: 0;
      max-width: calc((100% - 2 * clamp(6px, 2.5vw, 14px)) / 3);
    }
    .podium-step {
      width: 100%;
      max-width: 110px;
    }
    .avatar-ring {
      width: clamp(58px, 20vw, 78px);
      height: clamp(58px, 20vw, 78px);
    }
    .podium-spot.first .avatar-ring {
      width: clamp(70px, 24vw, 94px);
      height: clamp(70px, 24vw, 94px);
    }
    .podium-spot.first  .podium-step { height: 36px; }
    .podium-spot.second .podium-step { height: 24px; }
    .podium-spot.third  .podium-step { height: 12px; }
    .crown { font-size: 18px; top: -8px; }
    .podium-spot.first .crown { font-size: 20px; top: -9px; }
    /* Long names ellipsize inside their spot instead of stretching the
       podium past the screen edge (base rule keeps white-space: nowrap). */
    .p-name {
      font-size: clamp(11.5px, 3.4vw, 14px);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .p-xp {
      font-size: clamp(10px, 2.9vw, 12px);
      /* Wrap onto a second line on mobile rather than clipping/overflowing,
         and keep the wrapped text centred under the avatar. */
      white-space: normal;
      line-height: 1.4;
      justify-content: center;
      text-align: center;
      max-width: 100%;
    }

    /* — Rank rows —
       Tighten the chrome so the name/school column keeps room to breathe
       next to the XP badge on small screens. */
    .rank-row { gap: 9px; padding: 9px 10px; }
    .r-num { width: 26px; height: 26px; font-size: 12px; }
    .r-avatar { width: 32px; height: 32px; }
    .r-xp { font-size: 11.5px; gap: 3px; white-space: normal; line-height: 1.4; justify-content: flex-end; text-align: right; }
  }

  /* Very narrow phones: shrink the podium further so nothing ever clips. */
  @media (max-width: 360px) {
    .podium-row { gap: 5px; }
    .podium-step { max-width: none; }
    .avatar-ring { width: 54px; height: 54px; }
    .podium-spot.first .avatar-ring { width: 66px; height: 66px; }
    .p-xp { font-size: clamp(8.5px,  2.7vw, 10px); }
  }
`;

const CAROUSEL_CSS = `
  .ambassador-carousel {
    position: relative;
    max-width: 1140px;
    margin: 0 auto;
  }
  .ambassador-track {
    display: flex;
    gap: 24px;
    overflow-x: auto;
    scroll-behavior: smooth;
    scroll-snap-type: x mandatory;
    padding: 8px 4px 12px;
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .ambassador-track::-webkit-scrollbar {
    display: none;
  }
  .ambassador-card {
    flex: 0 0 auto;
    width: 274px;
    scroll-snap-align: start;
    background: var(--card);
    border-radius: 20px;
    border: 1px solid var(--border);
    overflow: hidden;
    transition: border-color 0.2s ease, transform 0.2s ease;
  }
  .ambassador-card:hover {
    border-color: color-mix(in srgb, var(--primary) 40%, var(--border));
    transform: translateY(-2px);
  }
  .ambassador-card .photo {
    width: 100%;
    height: 240px;
    object-fit: cover;
    object-position: center top;
    display: block;
    background-color: color-mix(in srgb, var(--primary) 10%, var(--background));
  }
  .ambassador-card .card-body {
    padding: 18px 20px 20px;
    font-family: var(--font-sans);
  }
  .ambassador-card .quote-mark {
    display: none;
  }
  .ambassador-card .code-pill {
    display: inline-block;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: var(--action);
    background: color-mix(in srgb, var(--primary) 10%, var(--background));
    padding: 3px 10px;
    border-radius: 999px;
    margin-bottom: 10px;
  }
  .ambassador-card .code {
    font-size: 13px;
    color: var(--muted-foreground);
    line-height: 1.5;
    margin: 0 0 14px;
  }
  .ambassador-card .code strong {
    color: var(--foreground);
    font-weight: 600;
  }
  .ambassador-card .name {
    margin: 0;
    font-size: 13px;
    color: var(--muted-foreground);
    border-top: 1px solid var(--border);
    padding-top: 12px;
  }
  .ambassador-card .name strong {
    color: var(--foreground);
    font-weight: 600;
  }
  .ambassador-ctrls {
    display: flex;
    justify-content: center;
    gap: 14px;
    margin-top: 32px;
  }
  .ambassador-ctrl-btn {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    border: 1px solid var(--border);
    background: var(--card);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    transition: background 0.15s, border-color 0.15s;
  }
  .ambassador-ctrl-btn:hover {
    background: var(--primary);
    border-color: var(--primary);
  }
  .ambassador-ctrl-btn:hover svg path {
    stroke: var(--primary-foreground);
  }
  .ambassador-ctrl-btn svg path {
    stroke: ${COCOA};
    transition: stroke 0.15s;
  }
  .ambassador-dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-top: 18px;
    flex-wrap: wrap;
  }
  .ambassador-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--muted);
    border: none;
    padding: 0;
    cursor: pointer;
    transition: width 0.2s, background 0.2s, border-radius 0.2s;
  }
  .ambassador-dot.active {
    background: var(--primary);
    width: 18px;
    border-radius: 3px;
  }
  @media (max-width: 639px) {
    .ambassador-card .photo {
      height: 200px;
    }
    .ambassador-card .card-body {
      padding: 18px 18px 20px;
    }
    .ambassador-card .quote-mark {
      font-size: 32px;
    }
    .ambassador-card .code {
      font-size: 12px;
    }
    .ambassador-ctrls {
      margin-top: 24px;
    }
    .ambassador-ctrl-btn {
      width: 42px;
      height: 42px;
    }
  }
`;

// Dark-theme overrides for the Campus Ambassadors page.
// The page is driven by the global `.dark` class (toggled in App.tsx), so
// these rules only take effect when dark mode is active. Neutrals reference the
// theme variables defined in globals.css (already dark-aware) and the brand
// teal / cocoa map to the dark-aware --primary / --secondary. Gold is left
// untouched — it reads well on dark surfaces. These overrides are rendered
// AFTER the page's own style blocks so cascade order resolves correctly, and
// the rank-specific rules use higher specificity than the blanket ones so the
// 1st (teal) / 2nd (cocoa) / 3rd (gold) badge colours are preserved.
const DARK_MODE_CSS = `
  /* ===== Hero / stats ===== */
  .dark .hero .badge {
    border-color: color-mix(in srgb, var(--accent-foreground) 28%, var(--border));
    background: color-mix(in srgb, var(--accent) 60%, var(--background));
    color: var(--accent-foreground);
  }
  .dark .hero h1 { color: var(--foreground); }
  .dark .hero h1 .accent { color: var(--primary); }
  .dark .hero .lede { color: var(--muted-foreground); }
  .dark .stat-pill {
    background: color-mix(in srgb, var(--primary) 14%, var(--background));
    color: var(--primary);
  }
  .dark .stat-pill .num { color: var(--primary); }

  /* ===== Ambassador carousel ===== */
  .dark .ambassador-card {
    background: var(--card);
    border-color: var(--border);
    box-shadow: 0 4px 16px color-mix(in srgb, var(--foreground) 20%, transparent);
  }
  .dark .ambassador-card .photo { background-color: color-mix(in srgb, var(--primary) 15%, var(--background)); }
  .dark .ambassador-card .quote-mark { color: var(--primary); }
  .dark .ambassador-card .code { color: var(--foreground); }
  .dark .ambassador-card .name {
    color: var(--muted-foreground);
    border-top-color: var(--border);
  }
  .dark .ambassador-card .name strong { color: var(--foreground); }
  .dark .ambassador-ctrl-btn {
    border-color: var(--border);
    background: var(--card);
  }
  .dark .ambassador-ctrl-btn svg path { stroke: var(--foreground); }
  .dark .ambassador-dot { background: color-mix(in srgb, var(--foreground) 30%, transparent); }
  .dark .ambassador-dot.active { background: var(--primary); }

  /* ===== Leaderboard ===== */
  .dark .lb-empty,
  .dark .lb-loading { color: var(--muted-foreground); }
  .dark .podium-step {
    background: linear-gradient(180deg, color-mix(in srgb, var(--foreground) 7%, transparent) 0%, color-mix(in srgb, var(--foreground) 2%, transparent) 100%);
  }
  .dark .avatar-ring { --ring: var(--border); }
  .dark .avatar-ring.gold   { --ring: var(--accent-foreground); }
  .dark .avatar-ring.teal   { --ring: var(--primary); }
  .dark .avatar-ring.cocoa  { --ring: var(--secondary); }
  .dark .crown { filter: drop-shadow(0 3px 8px color-mix(in srgb, var(--foreground) 35%, transparent)); }
  .dark .p-name { color: var(--foreground); }
  .dark .p-xp { color: var(--muted-foreground); }
  .dark .podium-base { color: var(--muted-foreground); }
  .dark .rank-row {
    background: var(--card);
    border-color: var(--border);
    box-shadow: 0 1px 6px color-mix(in srgb, var(--foreground) 20%, transparent);
  }
  .dark .rank-row:hover { box-shadow: 0 8px 20px color-mix(in srgb, var(--foreground) 35%, transparent); }
  .dark .r-num { --bg: var(--muted-foreground); }
  .dark .rank-1 .r-num { --bg: var(--primary); }
  .dark .rank-2 .r-num { --bg: var(--secondary); }
  .dark .rank-3 .r-num { --bg: var(--accent-foreground); }
  .dark .r-avatar { --ring: var(--border); }
  .dark .r-avatar.gold   { --ring: var(--accent-foreground); }
  .dark .r-avatar.teal   { --ring: var(--primary); }
  .dark .r-avatar.cocoa  { --ring: var(--secondary); }
  .dark .r-name { color: var(--foreground); }
  .dark .r-school { color: var(--muted-foreground); }
  .dark .r-xp { color: var(--foreground); }
`;

const HERO_CSS = `
  .hero {
    max-width: 720px;
    margin: 0 auto;
    text-align: center;
    padding: 0 24px;
    margin-bottom: 56px;
  }
  .hero .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1px solid color-mix(in srgb, var(--accent-foreground) 25%, var(--border));
    background: color-mix(in srgb, var(--accent) 45%, var(--background));
    color: var(--accent-foreground);
    font-size: 13px;
    font-weight: 600;
    padding: 7px 16px;
    border-radius: 100px;
    margin-bottom: 26px;
    white-space: nowrap;
    font-family: var(--font-sans);
  }
  .hero h1 {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 52px;
    line-height: 1.12;
    margin: 0 0 22px;
    color: var(--foreground);
    letter-spacing: -1.2px;
  }
  .hero h1 .accent {
    color: var(--primary);
  }
  .hero .lede {
    max-width: 560px;
    margin: 0 auto 12px;
    color: var(--muted-foreground);
    font-size: 16px;
    line-height: 1.6;
    font-family: var(--font-sans);
  }
  .stats-row {
    display: flex;
    justify-content: center;
    gap: 14px;
    margin: 36px auto 20px;
    flex-wrap: wrap;
  }
  .stat-pill {
    background: color-mix(in srgb, var(--primary) 12%, var(--background));
    color: var(--primary);
    border-radius: 14px;
    padding: 18px 30px;
    text-align: center;
    min-width: 130px;
  }
  .stat-pill .num {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 26px;
    color: var(--primary);
    line-height: 1.1;
  }
  .stat-pill .label {
    font-family: var(--font-sans);
    font-size: 12.5px;
    font-weight: 600;
    color: var(--primary);
    opacity: 0.85;
    margin-top: 2px;
  }
  @media (max-width: 639px) {
    .hero {
      padding: 6px 8px 0;
      margin-bottom: 40px;
    }
    .hero h1 {
      font-size: clamp(30px, 8.5vw, 36px);
      letter-spacing: -0.6px;
      margin-bottom: 16px;
    }
    .hero .badge {
      font-size: 12px;
      margin-bottom: 18px;
    }
    .hero .lede {
      font-size: 15.5px;
    }
    .stats-row {
      gap: 10px;
      margin-top: 30px;
    }
    .stat-pill {
      min-width: 88px;
      padding: 14px 18px;
    }
    .stat-pill .num {
      font-size: 22px;
    }
    .stat-pill .label {
      font-size: 12px;
    }
  }
`;

function LeaderboardContent({
  leaderboard,
}: {
  leaderboard: LeaderboardEntry[];
}) {
  const reduced = useReducedMotion();
  const { t } = useLanguage();

  // Podium shows 2nd • 1st • 3rd (champion in the centre).
  const podiumOrder: ReadonlyArray<number> = [1, 0, 2];
  const podiumSlot: ReadonlyArray<string> = ["second", "first", "third"];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: reduced ? 0 : 0.1 },
    },
  };
  const podiumItem = {
    hidden: { opacity: 0, y: 26, scale: 0.84 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: "easeOut" as const },
    },
  };
  const listContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.07, delayChildren: reduced ? 0 : 0.5 },
    },
  };
  const listItem = {
    hidden: { opacity: 0, x: -30 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.45, ease: "easeOut" as const },
    },
  };

  return (
    <div className="leaderboard-content">
      <motion.div
        className="podium-row"
        variants={reduced ? undefined : container}
        initial={reduced ? undefined : "hidden"}
        animate={reduced ? undefined : "show"}
      >
        {podiumOrder.map((dataIdx, slotIdx) => {
          const a = leaderboard[dataIdx];
          if (!a) return null;
          const ring = ringForRank(a.rank);
          const isFirst = a.rank === 1;
          const label =
            a.rank === 1
              ? t("campusPage.first")
              : a.rank === 2
                ? t("campusPage.second")
                : t("campusPage.third");
          return (
            <motion.div
              className={`podium-spot ${podiumSlot[slotIdx]}`}
              key={`pod-${a.rank}`}
              variants={reduced ? undefined : podiumItem}
              whileHover={reduced ? undefined : { scale: 1.08 }}
            >
              <div className={`avatar-ring ${ring}`}>
                {a.photo ? (
                  <img src={a.photo} alt={a.name} loading="eager" />
                ) : (
                  <span className="init">{initials(a.name)}</span>
                )}
                {isFirst && (
                  <i
                    className="fas fa-crown crown"
                    role="img"
                    aria-label={t("campusPage.champion")}
                    title={`${a.name} — ${t("campusPage.first")}`}
                  />
                )}
              </div>
              <div className="podium-step" aria-hidden="true" />
              <div className="p-name">{a.name}</div>
              <div className="p-xp">
                <i className="fas fa-star" aria-hidden="true" />
                {a.posts} {t("campusPage.posts")} · {a.referrals}{" "}
                {t("campusPage.referrals")} · {a.total} {t("campusPage.points")}
              </div>
              <div className="podium-base">{label}</div>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        className="rank-list"
        variants={reduced ? undefined : listContainer}
        initial={reduced ? undefined : "hidden"}
        animate={reduced ? undefined : "show"}
      >
        {leaderboard.map((a) => {
          const ring = ringForRank(a.rank);
          return (
            <motion.div
              className={`rank-row rank-${a.rank}`}
              key={a.code || `row-${a.rank}`}
              variants={reduced ? undefined : listItem}
              whileHover={reduced ? undefined : { x: 6 }}
            >
              <div className="r-num">{a.rank}</div>
              <div className={`r-avatar ${ring}`}>
                {a.photo ? (
                  <img src={a.photo} alt={a.name} loading="lazy" />
                ) : (
                  <span className="init">{initials(a.name)}</span>
                )}
              </div>
              <div className="r-info">
                <div className="r-name">{a.name}</div>
                <div className="r-school">{a.school}</div>
              </div>
              <div className="r-xp">
                <i className="fas fa-star" aria-hidden="true" />
                {a.posts} {a.posts === "1" ? t("campusPage.posts").replace(/s$/i, "") : t("campusPage.posts")} ·{" "}
                {a.referrals} {a.referrals === "1" ? t("campusPage.referrals").replace(/s$/i, "") : t("campusPage.referrals")} ·{" "}
                {a.total} {a.total === 1 ? t("campusPage.points").replace(/s$/i, "") : t("campusPage.points")}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export function CampusAmbassadorsPage({
  onNavigate,
}: CampusAmbassadorsPageProps) {
  const { t } = useLanguage();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[] | null>(
    null,
  );
  // Remembers the data instance the leaderboard UI is currently showing, so
  // TTL cache hits don't replay the same animation on every focus event.
  const appliedLeaderboardRef = useRef<LeaderboardEntry[] | null>(null);

  // Load the weekly leaderboard from the published Google Sheet.
  useEffect(() => {
    let cancelled = false;
    async function loadLeaderboard() {
      const now = Date.now();

      // Reuse a freshly fetched result instead of re-hitting the CSV. This
      // stops rapid focus / repeat events from fanning out duplicate requests
      // to the same URL (and avoids re-parsing a static sheet).
      if (
        leaderboardCache &&
        leaderboardCache.url === SHEET_URL &&
        now - leaderboardCache.timestamp < LEADERBOARD_TTL_MS &&
        leaderboardCache.data
      ) {
        if (
          !cancelled &&
          appliedLeaderboardRef.current !== leaderboardCache.data
        ) {
          appliedLeaderboardRef.current = leaderboardCache.data;
          setLeaderboard(leaderboardCache.data);
        }
        return;
      }

      // Never stack concurrent fetches for the same URL. While one is in
      // flight, later calls reuse the last-known value until it lands.
      if (leaderboardCache?.inFlight) return;

      leaderboardCache = {
        url: SHEET_URL,
        timestamp: now,
        data: leaderboardCache?.data ?? null,
        inFlight: true,
      };

      try {
        const response = await fetch(SHEET_URL);
        const csv = await response.text();
        const rows = csv.trim().split("\n").slice(1);

        const parseCsvRow = (line: string): string[] => {
          const out: string[] = [];
          let cur = "";
          let inQuotes = false;
          for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"') {
              if (inQuotes && line[i + 1] === '"') {
                cur += '"';
                i++;
              } else {
                inQuotes = !inQuotes;
              }
            } else if (ch === "," && !inQuotes) {
              out.push(cur);
              cur = "";
            } else {
              cur += ch;
            }
          }
          out.push(cur);
          return out;
        };

        const data: LeaderboardEntry[] = rows
          .map((row, index) => {
            const cols = parseCsvRow(row);
            const code = cols[3]?.trim() || "";
            const name = cols[1]?.trim() || "—";
            const posts = parseInt(cols[4], 10) || 0;
            const referrals = parseInt(cols[5], 10) || 0;
            const parsedRank = parseInt(cols[0], 10);
            return {
              // Rank comes directly from the sheet's Rank column — the Ops Lead's
              // manual entry is the source of truth, never recalculated here.
              rank:
                Number.isFinite(parsedRank) && parsedRank > 0
                  ? parsedRank
                  : index + 1,
              name,
              school: cols[2]?.trim() || "—",
              code,
              posts: String(posts),
              referrals: String(referrals),
              total: posts + referrals, // shown for context only, not used for ordering
              photo: code ? photoForCode(code) : null,
            };
          })
          // Drop blank/placeholder rows (e.g. the trailing editor note).
          .filter((a) => a.name && a.name !== "—")
          // Display order follows the sheet's Rank column exactly.
          .sort((a, b) => a.rank - b.rank);

        leaderboardCache = {
          url: SHEET_URL,
          timestamp: Date.now(),
          data,
          inFlight: false,
        };
        if (!cancelled) {
          appliedLeaderboardRef.current = data;
          setLeaderboard(data);
        }
      } catch (error) {
        console.error("Leaderboard error:", error);
        leaderboardCache = {
          url: SHEET_URL,
          timestamp: Date.now(),
          data: null,
          inFlight: false,
        };
        if (!cancelled) setLeaderboard([]);
      }
    }

    void loadLeaderboard();
    // Re-read the sheet every minute and on window focus so this section
    // always reflects the published CSV (the sheet is republished every Monday).
    const interval = window.setInterval(() => {
      void loadLeaderboard();
    }, 60000);
    const onFocus = () => {
      void loadLeaderboard();
    };
    window.addEventListener("focus", onFocus);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  // ——— Campus Ambassador carousel ———
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);
  const CARD_STEP = 270 + 24; // card width + track gap
  const AUTO_PLAY_DELAY = 4500; // ms between auto-swipes (not too fast)

  const scrollCarousel = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * CARD_STEP, behavior: "smooth" });
  };

  const handleCarouselScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const idx = Math.round(track.scrollLeft / CARD_STEP);
    setActiveCard(Math.max(0, Math.min(AMBASSADORS.length - 1, idx)));
  };

  const handleDotClick = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * CARD_STEP, behavior: "smooth" });
  };

  // ——— Auto-swipe ———
  const autoplayPausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // Respect the user's reduced-motion preference.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      if (autoplayPausedRef.current) return;
      const currentIndex = Math.round(track.scrollLeft / CARD_STEP);
      const nextIndex = (currentIndex + 1) % AMBASSADORS.length;
      const wrapsToStart = nextIndex === 0 && currentIndex !== 0;
      track.scrollTo({
        left: nextIndex * CARD_STEP,
        // Instant reset when looping back to the first card, smooth otherwise.
        behavior: wrapsToStart ? "auto" : "smooth",
      });
    }, AUTO_PLAY_DELAY);

    return () => window.clearInterval(id);
  }, []);

  const pauseAutoplay = () => {
    autoplayPausedRef.current = true;
  };

  const resumeAutoplay = () => {
    autoplayPausedRef.current = false;
  };

  return (
    <div className="min-h-screen bg-transparent pb-16">
      {/* ===== Section 1 — Our Campus Ambassadors ===== */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-16 sm:pb-20 bg-transparent overflow-hidden">
        <IslamicPattern />
        <div className="max-w-7xl mx-auto relative z-10">
          {/* ===== Hero ===== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero"
          >
            <div className="badge">
              <span aria-hidden="true"></span>
              {t("campusPage.badge")}
            </div>
            <h1>
              {t("campusPage.title1")} <br className="hidden sm:block" />
              {t("campusPage.title2Before")}
              <span className="accent">{t("campusPage.title2Accent")}</span>
              {t("campusPage.title2After")}
            </h1>
            <p className="lede">{t("campusPage.subtitle1")}</p>
            <p className="lede">{t("campusPage.subtitle2")}</p>

            {/* Stats — pills beside each other */}
            <div className="stats-row">
              {STATS.map((stat) => (
                <div className="stat-pill" key={stat.key}>
                  <div className="num">{stat.value}</div>
                  <div className="label">{t(stat.key)}</div>
                </div>
              ))}
            </div>
          </motion.div>
          {/* Ambassador carousel — swipable cards with arrows + dots */}
          <div className="ambassador-carousel">
            <div
              className="ambassador-track"
              ref={trackRef}
              onScroll={handleCarouselScroll}
              onMouseEnter={pauseAutoplay}
              onMouseLeave={resumeAutoplay}
              onPointerDown={pauseAutoplay}
              onPointerUp={resumeAutoplay}
              onPointerLeave={resumeAutoplay}
            >
              {AMBASSADORS.map((ambassador, index) => (
                <div className="ambassador-card" key={ambassador.code}>
                  <img
                    className="photo"
                    src={photoForCard(ambassador.code, index) || undefined}
                    alt={ambassador.name}
                    loading="lazy"
                  />
                  <div className="card-body">
                    <span className="code-pill">{ambassador.code}</span>
                    <p className="code">
                      {t("campusPage.cardBefore")}{" "}
                      <strong>{ambassador.school}</strong>.{" "}
                      {t("campusPage.cardAfter")}
                    </p>
                    <div className="name">
                      <strong>{ambassador.name}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="ambassador-ctrls">
              <button
                type="button"
                className="ambassador-ctrl-btn"
                onClick={() => scrollCarousel(-1)}
                aria-label={t("campusPage.prevAmbassadors")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15 18l-6-6 6-6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="ambassador-ctrl-btn"
                onClick={() => scrollCarousel(1)}
                aria-label={t("campusPage.nextAmbassadors")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 18l6-6-6-6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="ambassador-dots">
              {AMBASSADORS.map((ambassador, index) => (
                <button
                  key={ambassador.code}
                  type="button"
                  className={`ambassador-dot${
                    index === activeCard ? " active" : ""
                  }`}
                  onClick={() => handleDotClick(index)}
                  aria-label={`${t("campusPage.goTo")} ${ambassador.name}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 2 — Leaderboard ===== */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 sm:py-20 bg-[#F8F7F4] dark:bg-muted/20 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <div className="mb-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Weekly Rankings
            </div>
            <h2 className="font-display font-semibold tracking-[-0.025em] text-foreground text-3xl sm:text-4xl mb-3">
              {t("campusPage.leaderboardTitle")}
            </h2>
            <p className="font-sans text-[15px] text-muted-foreground">
              {t("campusPage.leaderboardSubtitle")}
            </p>
          </div>

          <div
            id="iqrapay-leaderboard"
            className="iqrapay-leaderboard rounded-[24px] border border-border bg-white p-5 sm:p-8 dark:bg-card"
          >
            {leaderboard === null && (
              <p className="lb-loading">{t("campusPage.loading")}</p>
            )}
            {leaderboard !== null && leaderboard.length === 0 && (
              <p className="lb-empty">{t("campusPage.empty")}</p>
            )}
            {leaderboard !== null && leaderboard.length > 0 && (
              <LeaderboardContent leaderboard={leaderboard} />
            )}
          </div>
        </div>
      </section>

      <style>{LEADERBOARD_CSS}</style>
      <style>{HERO_CSS}</style>
      <style>{CAROUSEL_CSS}</style>
      <style>{DARK_MODE_CSS}</style>
    </div>
  );
}
