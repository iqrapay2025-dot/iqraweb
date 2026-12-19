import { useState } from "react";
import {
  UserPlus,
  BookOpen,
  Award,
  Wallet,
  Shield,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { openWaitlist } from "./WaitlistModal";
import howItWorksBanner from "../assets/iqra-card-read.jpg";
import courtyardPhoto from "../assets/iqra-card-courtyard.jpg";

interface HowItWorksPageProps {
  onNavigate?: (page: string) => void;
}

export function HowItWorksPage({ onNavigate }: HowItWorksPageProps) {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqItems = [
    { question: t("howItWorks.faq1Q"), answer: t("howItWorks.faq1A") },
    { question: t("howItWorks.faq2Q"), answer: t("howItWorks.faq2A") },
    { question: t("howItWorks.faq3Q"), answer: t("howItWorks.faq3A") },
    { question: t("howItWorks.faq4Q"), answer: t("howItWorks.faq4A") },
    { question: t("howItWorks.faq5Q"), answer: t("howItWorks.faq5A") },
    { question: t("howItWorks.faq6Q"), answer: t("howItWorks.faq6A") },
  ];

  const steps = [
    {
      icon: UserPlus,
      title: t("howItWorks.step1Title"),
      description: t("howItWorks.step1Desc"),
      details: [t("howItWorks.step1Detail1"), t("howItWorks.step1Detail2"), t("howItWorks.step1Detail3")],
    },
    {
      icon: BookOpen,
      title: t("howItWorks.step2Title"),
      description: t("howItWorks.step2Desc"),
      details: [t("howItWorks.step2Detail1"), t("howItWorks.step2Detail2"), t("howItWorks.step2Detail3")],
    },
    {
      icon: BookOpen,
      title: t("howItWorks.step3Title"),
      description: t("howItWorks.step3Desc"),
      details: [t("howItWorks.step3Detail1"), t("howItWorks.step3Detail2"), t("howItWorks.step3Detail3")],
    },
    {
      icon: CheckCircle2,
      title: t("howItWorks.step4Title"),
      description: t("howItWorks.step4Desc"),
      details: [t("howItWorks.step4Detail1"), t("howItWorks.step4Detail2"), t("howItWorks.step4Detail3")],
    },
    {
      icon: Shield,
      title: t("howItWorks.step5Title"),
      description: t("howItWorks.step5Desc"),
      details: [t("howItWorks.step5Detail1"), t("howItWorks.step5Detail2"), t("howItWorks.step5Detail3")],
    },
    {
      icon: Award,
      title: t("howItWorks.step6Title"),
      description: t("howItWorks.step6Desc"),
      details: [t("howItWorks.step6Detail1"), t("howItWorks.step6Detail2"), t("howItWorks.step6Detail3")],
    },
    {
      icon: Wallet,
      title: t("howItWorks.step7Title"),
      description: t("howItWorks.step7Desc"),
      details: [t("howItWorks.step7Detail1"), t("howItWorks.step7Detail2"), t("howItWorks.step7Detail3")],
    },
  ];

  const rewards = [
    {
      icon: BookOpen,
      title: t("howItWorks.reward1Title"),
      description: t("howItWorks.reward1Desc"),
    },
    {
      icon: CheckCircle2,
      title: t("howItWorks.reward2Title"),
      description: t("howItWorks.reward2Desc"),
    },
    {
      icon: Wallet,
      title: t("howItWorks.reward3Title"),
      description: t("howItWorks.reward3Desc"),
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      {/* 1. Split Editorial Hero */}
      <section className="mx-auto max-w-[1220px] px-4 pt-12 pb-16 sm:px-6 md:px-8 md:pt-16 md:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              How It Works
            </div>
            <h1 className="font-display text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[48px] lg:text-[52px]">
              {t("howItWorks.title")}
            </h1>
            <p className="mt-5 max-w-lg text-[16px] leading-[1.65] text-muted-foreground">
              {t("howItWorks.subtitle")}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openWaitlist("how-it-works-hero")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#360400] px-6 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#240200] dark:bg-primary dark:text-primary-foreground"
              >
                {t("waitlist.join")}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.("sponsors")}
                className="inline-flex cursor-pointer items-center rounded-full border border-border px-6 py-2.5 text-[13.5px] font-medium text-foreground transition-colors hover:bg-muted"
              >
                {t("nav.sponsors")}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[24px] border border-border bg-[#DFECEA]">
              <img
                src={howItWorksBanner}
                alt="Curated Islamic learning book"
                className="h-[220px] w-full object-cover object-right-bottom sm:h-[300px] md:h-[340px]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. 7-Step Process Grid */}
      <section className="mx-auto max-w-[1220px] px-4 py-10 sm:px-6 md:px-8 md:py-16">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              The Journey
            </div>
            <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-foreground sm:text-[38px]">
              From Registration to Payout Day
            </h2>
          </div>
          <span className="text-[13.5px] text-muted-foreground">7 verified stages</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="flex flex-col justify-between rounded-[22px] border border-border bg-white p-6 transition-colors hover:border-foreground/20 sm:p-7 dark:bg-card"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DFECEA] text-[#00796b] dark:bg-muted dark:text-primary">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className="text-[12.5px] font-semibold tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-[19px] font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-muted-foreground">
                  {step.description}
                </p>
              </div>
              <ul className="mt-5 space-y-2 border-t border-border pt-4">
                {step.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2 text-[13px] text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00796b] dark:text-primary" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Why We Verify + Rewards Split Showcase */}
      <section className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 md:px-8 md:py-20">
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-border md:grid-cols-12">
          <div className="flex flex-col justify-between bg-[#F8F7F4] p-8 sm:p-10 md:col-span-7 dark:bg-card">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                Integrity First
              </div>
              <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[34px]">
                {t("howItWorks.whyVerifyTitle")}
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-[1.65] text-muted-foreground">
                {t("howItWorks.whyVerifyBody")}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {rewards.map((item) => (
                <div
                  key={item.title}
                  className="min-w-0 rounded-2xl border border-border bg-white p-4 dark:bg-background"
                >
                  <item.icon className="mb-3 h-5 w-5 text-[#00796b] dark:text-primary" />
                  <h3 className="break-words text-[14.5px] font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.5] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="min-h-[260px] md:col-span-5">
            <img
              src={courtyardPhoto}
              alt="Peaceful Islamic library courtyard"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 4. Dark Sponsors Callout */}
      <section className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#1A1615] p-8 text-white sm:p-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFF9C4]">
              • For Donors &amp; Sponsors
            </div>
            <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em] sm:text-[32px]">
              {t("howItWorks.donorsTitle")}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-white/75">
              {t("howItWorks.donorsBody")}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (onNavigate) {
                onNavigate("sponsors");
                window.scrollTo({ top: 0, behavior: "smooth" });
              } else {
                window.history.pushState({ page: "sponsors" }, "", "/sponsors");
                window.dispatchEvent(new PopStateEvent("popstate"));
              }
            }}
            className="w-full sm:w-auto shrink-0 whitespace-nowrap cursor-pointer rounded-full bg-white px-6 py-3 text-[13px] sm:text-[13.5px] font-semibold text-[#1A1615] transition-colors hover:bg-[#FFF9C4]"
          >
            {t("howItWorks.donorsButton")}
          </button>
        </div>
      </section>

      {/* 5. Numbered FAQ Accordion */}
      <section className="mx-auto max-w-[920px] px-4 py-16 sm:px-6 md:py-24">
        <div className="mb-12 text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            FAQ
          </div>
          <h2 className="font-display text-[32px] font-semibold tracking-[-0.025em] text-foreground sm:text-[40px]">
            {t("howItWorks.faqTitle")}
          </h2>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-[16px] border border-border bg-white dark:bg-card"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 text-[12px] font-semibold tabular-nums text-muted-foreground">
                      0{index + 1}
                    </span>
                    <span className="font-display text-[15px] font-semibold text-foreground sm:text-[16px]">
                      {item.question}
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
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Clean Closing CTA */}
      <section className="mx-auto max-w-[1220px] px-4 pb-20 sm:px-6 md:px-8">
        <div className="rounded-[24px] border border-border bg-[#F8F7F4] px-6 py-14 text-center sm:px-10 dark:bg-card">
          <h2 className="font-display text-[30px] font-semibold tracking-[-0.025em] text-foreground sm:text-[38px]">
            {t("howItWorks.ctaTitle")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted-foreground">
            {t("howItWorks.ctaDesc")}
          </p>
          <button
            type="button"
            onClick={() => openWaitlist("how-it-works")}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#360400] px-7 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-[#240200] dark:bg-primary dark:text-primary-foreground"
          >
            Join Waitlist Now
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
