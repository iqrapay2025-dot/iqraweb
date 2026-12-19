import { useState } from "react";
import {
  BookOpen,
  Brain,
  Wallet,
  Check,
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Award,
  Clock,
  Users,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { openWaitlist } from "./WaitlistModal";
import { TestimonialCarousel } from "./TestimonialCarousel";
import featuredBook from "../assets/home-hero.png";
import courtyardPhoto from "../assets/iqra-card-courtyard.jpg";
import campusPhoto1 from "../assets/campus-photo-1.jpg";
import campusPhoto2 from "../assets/campus-photo-2.jpg";

interface HomePageProps {
  onNavigate?: (page: string) => void;
}

const disciplines = [
  "Fiqh",
  "Aqeedah",
  "Seerah",
  "Hadith",
  "Tafseer",
  "Adab & Ethics",
];

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number>(1);
  const [emailInput, setEmailInput] = useState("");

  const steps = [
    {
      icon: BookOpen,
      title: t("home.readTitle"),
      description: t("home.readDesc"),
    },
    {
      icon: Brain,
      title: t("home.learnTitle"),
      description: t("home.learnDesc"),
    },
    {
      icon: Wallet,
      title: t("home.earnTitle"),
      description: t("home.earnDesc"),
    },
  ];

  const sponsorshipPlans = [
    {
      name: t("sponsorship.tierSadaqahName"),
      price: t("sponsorship.tierSadaqahPrice"),
      period: "one-time or monthly",
      tagline: t("sponsorship.tierSadaqahTagline"),
      headerBg: "bg-[#DFECEA] text-[#1a1a1a]",
      ctaStyle: "bg-[#360400] text-white hover:bg-[#240200]",
      cta: t("sponsorship.tierSadaqahCta"),
      features: [
        t("sponsorship.tierSadaqahFeat0"),
        t("sponsorship.tierSadaqahFeat1"),
        t("sponsorship.tierSadaqahFeat2"),
      ],
    },
    {
      name: t("sponsorship.tierKnowledgeName"),
      price: t("sponsorship.tierKnowledgePrice"),
      period: "per sponsored book",
      tagline: t("sponsorship.tierKnowledgeTagline"),
      headerBg: "bg-[#FFF9C4] text-[#360400]",
      ctaStyle: "bg-white text-[#1a1a1a] hover:bg-[#FFF9C4]",
      cta: t("sponsorship.tierKnowledgeCta"),
      featured: true,
      features: [
        t("sponsorship.tierKnowledgeFeat0"),
        t("sponsorship.tierKnowledgeFeat1"),
        t("sponsorship.tierKnowledgeFeat2"),
        t("sponsorship.tierKnowledgeFeat3"),
        t("sponsorship.tierKnowledgeFeat4"),
      ],
    },
    {
      name: t("sponsorship.tierWaqfName"),
      price: t("sponsorship.tierWaqfPrice"),
      period: "partnership",
      tagline: t("sponsorship.tierWaqfTagline"),
      headerBg: "bg-[#E6EFEA] text-[#1a1a1a]",
      ctaStyle: "bg-[#00796b] text-white hover:bg-[#00695c]",
      cta: t("sponsorship.tierWaqfCta"),
      features: [
        t("sponsorship.tierWaqfFeat1"),
        t("sponsorship.tierWaqfFeat2"),
        t("sponsorship.tierWaqfFeat3"),
        t("sponsorship.tierWaqfFeat4"),
        t("sponsorship.tierWaqfFeat5"),
      ],
    },
  ];

  const faqs = [
    {
      q: "How do I earn halal rewards on IqraPay?",
      a: "Read curated, authenticated Islamic books on the platform, complete the comprehension assessment, and pass verification with an anonymous Islamic scholar. Verified completions unlock halal rewards in your wallet.",
    },
    {
      q: t("sponsorship.faq1Q"),
      a: t("sponsorship.faq1A"),
    },
    {
      q: "Is joining the IqraPay waitlist free?",
      a: "Yes. Registration is completely free for learners, students, reverts, and anyone who loves seeking Islamic knowledge.",
    },
    {
      q: t("sponsorship.faq2Q"),
      a: t("sponsorship.faq2A"),
    },
    {
      q: t("sponsorship.faq3Q"),
      a: t("sponsorship.faq3A"),
    },
  ];

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWaitlist("hero");
  };

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      {/* 1. Asymmetric 2-Column Hero with Inline Waitlist Bar + Realistic App Preview */}
      <section className="relative overflow-hidden bg-transparent">
        <div className="mx-auto max-w-[1220px] px-4 pt-12 pb-24 sm:px-6 md:px-8 md:pt-16 md:pb-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy + Inline Email Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <h1 className="max-w-xl font-display text-[42px] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[52px] lg:text-[58px]">
                {t("home.tagline")}{" "}
                <span className="text-muted-foreground font-medium">
                  Halal Rewards for Verified Learning
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-[16px] leading-[1.6] text-muted-foreground">
                {t("home.heroDescription")}
              </p>

              {/* Mofin-style inline email + CTA pill */}
              <form
                onSubmit={handleHeroSubmit}
                className="mt-8 flex max-w-md flex-col gap-2 rounded-2xl border border-border bg-white p-2 shadow-[0_6px_28px_rgba(26,26,26,0.06)] sm:flex-row sm:items-center sm:rounded-full sm:p-1.5 dark:bg-card"
              >
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-4 py-2 text-[14px] text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-full bg-[#360400] px-6 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#240200] dark:bg-primary dark:text-primary-foreground"
                >
                  {t("home.getStarted")}
                </button>
              </form>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
                <span>{t("home.trustLine")}</span>
                <a
                  href="https://chat.whatsapp.com/Ej08ZEjAnlyAS7vE6uY7W8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-action hover:underline dark:text-primary"
                >
                  Join WhatsApp Community
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            {/* Right Clean Mobile App Preview Frame (Mofin signature hero visual) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="relative flex justify-center lg:col-span-5 lg:justify-end"
            >
              {/* Crisp dark smartphone frame showing authentic IqraPay UI */}
              <div className="relative z-10 w-[290px] sm:w-[305px] rounded-[40px] border-[8px] border-[#1a1a1a] bg-white p-4 shadow-[0_24px_60px_rgba(26,26,26,0.16)] dark:border-[#2d2927] dark:bg-[#1f1c1a]">
                {/* Notch */}
                <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-[#1a1a1a] dark:bg-[#2d2927]" />

                {/* Wallet summary card inside phone */}
                <div className="rounded-2xl bg-[#360400] p-4 text-white">
                  <div className="flex items-center justify-between text-[11px] text-white/70">
                    <span>Halal Wallet</span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] text-[#FFF9C4]">
                      Verified
                    </span>
                  </div>
                  <div className="mt-1.5 text-[24px] font-semibold tracking-tight">
                    ₦12,500
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] text-white/75">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#4dd0c4]" />
                    3 books completed
                  </div>
                </div>

                {/* Current reading card inside phone */}
                <div className="mt-3 rounded-2xl border border-border bg-[#F8F7F4] p-3 dark:bg-background/60">
                  <div className="flex items-center gap-3">
                    <img
                      src={featuredBook}
                      alt="The Garden of Manners"
                      className="h-14 w-11 shrink-0 rounded-lg object-cover shadow-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.5px] font-semibold text-foreground">
                        The Garden of Manners
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        Adab · Chapter 4 of 6
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
                        <div className="h-full w-2/3 rounded-full bg-[#00796b]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Verified quiz activity rows */}
                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5 text-[12px]">
                    <span className="flex items-center gap-2 font-medium text-foreground">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DFECEA] text-[#00796b]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      Assessment Passed
                    </span>
                    <span className="font-semibold text-[#00796b]">+₦2,500</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5 text-[12px]">
                    <span className="flex items-center gap-2 font-medium text-foreground">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFF9C4] text-[#360400]">
                        <Award className="h-3.5 w-3.5" />
                      </span>
                      Scholar Verified
                    </span>
                    <span className="text-[11px] text-muted-foreground">Payout Ready</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Overlapping Floating White 3-Column Feature Strip */}
      <section className="relative z-20 mx-auto -mt-14 max-w-[1220px] px-4 sm:px-6 md:px-8">
        <div className="rounded-[24px] border border-border bg-white p-7 shadow-[0_14px_44px_rgba(26,26,26,0.06)] sm:p-10 dark:bg-card">
          <div className="grid grid-cols-1 items-start gap-6 border-b border-border pb-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                How It Works
              </div>
              <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[32px]">
                Essential Steps for Verified Learning
              </h2>
            </div>
            <div className="md:col-span-6 md:flex md:justify-end">
              <p className="max-w-sm text-[14.5px] leading-[1.6] text-muted-foreground">
                {t("home.whatIsBody")}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="flex flex-col gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-[#F8F7F4] text-[#00796b] dark:bg-muted dark:text-primary">
                  <step.icon className="h-5 w-5" />
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-[17px] font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.55] text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Centered 2x2 Bento Grid ("Discover Who IqraPay Is For") */}
      <section className="mx-auto max-w-[1220px] px-4 py-20 sm:px-6 md:px-8 md:py-24">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <div className="mb-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            Built For Every Muslim
          </div>
          <h2 className="font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-[42px]">
            Discover Who{" "}
            <span className="text-muted-foreground font-medium">IqraPay Serves</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card A — Watermark Brand Card (5 cols) */}
          <div className="relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#DFECEA] p-7 sm:p-8 md:col-span-5 dark:bg-[#1a2b29]">
            <div
              className="pointer-events-none absolute inset-x-0 top-6 select-none text-center font-display text-[68px] font-bold tracking-tight text-[#00796b]/15 sm:text-[78px] dark:text-white/10"
              aria-hidden="true"
            >
              IQRAPAY
            </div>
            <div className="relative z-10">
              <h3 className="font-display text-[22px] font-semibold text-[#1a1a1a] dark:text-white">
                {t("home.howItWorksCta")}
              </h3>
              <button
                type="button"
                onClick={() => openWaitlist("bento-cta")}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#360400] px-6 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#240200] dark:bg-primary dark:text-primary-foreground"
              >
                {t("waitlist.join")}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Card B — Students of Knowledge + UI mini-card (7 cols) */}
          <div className="grid min-h-[260px] grid-cols-1 items-center gap-6 overflow-hidden rounded-[22px] border border-border bg-white p-7 sm:grid-cols-12 sm:p-8 md:col-span-7 dark:bg-card">
            <div className="sm:col-span-6">
              <h3 className="font-display text-[21px] font-semibold text-foreground">
                {t("home.studentTitle")}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-muted-foreground">
                {t("home.studentDesc")}
              </p>
              <button
                type="button"
                onClick={() => onNavigate?.("how-it-works")}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-action hover:underline dark:text-primary"
              >
                Learn how <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="sm:col-span-6">
              <div className="rounded-2xl border border-border bg-[#F8F7F4] p-4 dark:bg-background/60">
                <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Learning Progress
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-[22px] font-semibold text-foreground">14 Days</span>
                  <span className="whitespace-nowrap shrink-0 rounded-full bg-[#DFECEA] px-2.5 py-0.5 text-[11px] font-medium text-[#00796b]">
                    Active Streak
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-border">
                  <div className="h-full w-4/5 rounded-full bg-[#00796b]" />
                </div>
                <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
                  <span>Fiqh & Adab</span>
                  <span>80% complete</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card C — University Students + Reward mini-card (6 cols) */}
          <div className="flex flex-col justify-between gap-6 overflow-hidden rounded-[22px] border border-border bg-[#F3F2EE] p-7 sm:p-8 md:col-span-6 dark:bg-card">
            <div>
              <h3 className="font-display text-[21px] font-semibold text-foreground">
                {t("home.universityTitle")}
              </h3>
              <p className="mt-2 max-w-md text-[14px] leading-[1.6] text-muted-foreground">
                {t("home.universityDesc")}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-4 shadow-sm dark:bg-background/60">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF9C4] text-[#360400]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-foreground">Flexible Study</div>
                    <div className="text-[11px] text-muted-foreground">Campus-friendly pace</div>
                  </div>
                </div>
                <span className="text-[13px] font-semibold text-[#00796b]">₦12,500</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px] text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" />
                  Campus Ambassadors Program
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate?.("ambassadors")}
                  className="cursor-pointer font-medium text-action hover:underline dark:text-primary"
                >
                  Explore →
                </button>
              </div>
            </div>
          </div>

          {/* Card D — Reverts & Lifelong Learners + Featured Book Photo (6 cols) */}
          <div className="flex flex-col justify-between gap-6 overflow-hidden rounded-[22px] border border-[#00796b]/10 bg-[#E6F1EF] p-7 sm:p-8 md:col-span-6 dark:bg-[#192826]">
            <div>
              <h3 className="font-display text-[21px] font-semibold text-foreground">
                {t("home.revertTitle")} & Lifelong Learners
              </h3>
              <p className="mt-2 max-w-md text-[14px] leading-[1.6] text-muted-foreground">
                {t("home.revertDesc")}
              </p>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm dark:bg-card">
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-3.5">
                <img
                  src={featuredBook}
                  alt="The Garden of Manners"
                  className="h-20 w-16 shrink-0 rounded-xl object-cover shadow-sm"
                />
                <div className="min-w-0">
                  <span className="inline-flex whitespace-nowrap items-center gap-1 rounded-full bg-[#DFECEA] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#00796b]">
                    <ShieldCheck className="h-3 w-3 shrink-0" />
                    Authenticated
                  </span>
                  <div className="mt-1.5 text-[14px] font-semibold text-foreground">
                    The Garden of Manners
                  </div>
                  <div className="text-[12px] text-muted-foreground">
                    A Guide to Noble Character
                  </div>
                </div>
              </div>
              <ArrowRight className="hidden h-5 w-5 shrink-0 text-action sm:block dark:text-primary" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Monochrome Disciplines Marquee */}
      <section className="mx-auto max-w-[1220px] px-4 py-10 sm:px-6 md:px-8">
        <p className="mb-7 text-center text-[13px] font-semibold text-foreground/75">
          Curated Islamic Sciences
        </p>
        <div
          className="iqra-marquee-wrap relative overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <div className="iqra-marquee-track items-center">
            {[...disciplines, ...disciplines, ...disciplines, ...disciplines].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="mx-10 sm:mx-14 shrink-0 select-none whitespace-nowrap font-display text-[24px] sm:text-[30px] lg:text-[34px] font-semibold tracking-[-0.02em] text-foreground/45 transition-colors hover:text-action dark:hover:text-primary"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* 5. Split Feature Showcase ("Simplify Your Learning Journey Today") */}
      <section className="mx-auto max-w-[1220px] px-4 py-20 sm:px-6 md:px-8">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            Our Mission
          </div>
          <h2 className="font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[40px]">
            Simplify Your{" "}
            <span className="text-muted-foreground font-medium">
              Learning Journey Today
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-border md:grid-cols-12">
          <div className="flex flex-col justify-between bg-[#DFECEA] p-8 sm:p-10 md:col-span-5 dark:bg-[#192826]">
            <div>
              <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00796b] dark:text-[#4dd0c4]">
                • Purposeful Education
              </div>
              <h3 className="font-display text-[26px] font-semibold leading-[1.2] text-foreground sm:text-[30px]">
                {t("home.problemTitle")}
              </h3>
              <p className="mt-4 text-[14.5px] leading-[1.6] text-foreground/75">
                {t("home.problemBody")}
              </p>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate?.("about")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#360400] px-6 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#240200] dark:bg-primary dark:text-primary-foreground"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="relative min-h-[280px] bg-[#1f1c1a] md:col-span-7 md:min-h-[380px]">
            <img
              src={courtyardPhoto}
              alt="Peaceful Islamic library courtyard"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 6. Clean 3-Column Testimonials Grid */}
      <section className="mx-auto max-w-[1220px] px-4 py-12 pb-20 sm:px-6 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Community
            </div>
            <h2 className="font-display text-[32px] font-semibold tracking-[-0.025em] text-foreground sm:text-[38px]">
              {t("home.testimonialsTitle")}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <img
              src={campusPhoto1}
              alt="Campus community"
              className="h-9 w-9 rounded-full border-2 border-background object-cover"
            />
            <img
              src={campusPhoto2}
              alt="Campus community"
              className="-ml-5 h-9 w-9 rounded-full border-2 border-background object-cover"
            />
            <span className="text-[13px] text-muted-foreground">
              Trusted by growing Muslim campuses
            </span>
          </div>
        </div>

        <TestimonialCarousel />
      </section>

      {/* 7. Dark Sponsorship Tiers Section (Exact Mofin "Select a Plan" structure) */}
      <section className="bg-[#1A1615] py-20 text-white md:py-24">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-8">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFF9C4]">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Sponsorship
            </div>
            <h2 className="font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] sm:text-[42px]">
              Fund a Reader’s{" "}
              <span className="font-medium text-white/60">Learning Journey</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {sponsorshipPlans.map((plan) => (
              <div
                key={plan.name}
                className="flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/10 bg-[#25201F] p-2.5"
              >
                <div>
                  {/* Soft-tinted header cap */}
                  <div className={`rounded-[16px] p-5 ${plan.headerBg}`}>
                    <div className="text-[12.5px] font-semibold">{plan.name}</div>
                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span className="font-display text-[28px] font-bold tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-[12px] opacity-70">/ {plan.period}</span>
                    </div>
                  </div>

                  {/* Feature checklist */}
                  <ul className="space-y-3 px-4 pt-6 pb-4">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[13.5px] text-white/80"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4dd0c4]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-4 pt-3 pb-4">
                  <button
                    type="button"
                    onClick={() => onNavigate?.("sponsors")}
                    className={`w-full cursor-pointer rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors ${plan.ctaStyle}`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Clean Numbered FAQ Accordion (Mofin signature FAQ section) */}
      <section className="mx-auto max-w-[920px] px-4 py-20 sm:px-6 md:py-24">
        <div className="mb-12 text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            FAQ
          </div>
          <h2 className="font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-[42px]">
            Frequently{" "}
            <span className="font-medium text-muted-foreground">Asked Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-[16px] border border-border bg-white transition-colors dark:bg-card"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 text-[12px] font-semibold tabular-nums text-muted-foreground">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-[15px] font-semibold text-foreground sm:text-[16px]">
                      Q: {item.q}
                    </span>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isOpen
                        ? "bg-[#DFECEA] text-[#00796b] dark:bg-primary/20 dark:text-primary"
                        : "bg-muted text-foreground/70"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pl-14 text-[14px] leading-[1.65] text-muted-foreground sm:px-6 sm:pb-6 sm:pl-[60px]">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
