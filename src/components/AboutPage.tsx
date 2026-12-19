import { Target, Eye, ShieldCheck, CheckCircle, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import aboutHeroImage from "../assets/rawdah3.jpg";
import courtyardImage from "../assets/iqra-card-courtyard.jpg";
import founderSilhouette from "../assets/founder-silhouette.jpg";
import { motion } from "motion/react";
import { TeamCarousel, TeamMember } from "./TeamCarousel";
import { useLanguage } from "../contexts/LanguageContext";
import { openWaitlist } from "./WaitlistModal";

interface AboutPageProps {
  onNavigate?: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { t } = useLanguage();

  const values = [
    {
      icon: CheckCircle,
      title: t("about.authenticityTitle"),
      description: t("about.authenticityDesc"),
    },
    {
      icon: ShieldCheck,
      title: t("about.accountabilityTitle"),
      description: t("about.accountabilityDesc"),
    },
    {
      icon: Target,
      title: t("about.dignityTitle"),
      description: t("about.dignityDesc"),
    },
    {
      icon: Eye,
      title: t("about.communityTitle"),
      description: t("about.communityDesc"),
    },
  ];

  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Muhammad Jumah",
      role: t("about.member1Role"),
      location: "Ibadan, Nigeria",
      description: t("about.member1Bio"),
    },
    {
      id: 2,
      name: "Fatiah Badmus",
      role: t("about.member2Role"),
      location: "Osun, Nigeria",
      description: t("about.member2Bio"),
    },
    {
      id: 3,
      name: "Yusuf Olosan",
      role: t("about.member3Role"),
      location: "Ilorin, Nigeria",
      description: t("about.member3Bio"),
    },
    {
      id: 4,
      name: "Fasasi Zaynab Adeola",
      role: t("about.member4Role"),
      location: "Oyo, Nigeria",
      description: t("about.member4Bio"),
    },
    {
      id: 5,
      name: "Najeemdeen Zulqarnain",
      role: t("about.member5Role"),
      location: "Medina, Saudi Arabia",
      description: t("about.member5Bio"),
    },
    {
      id: 6,
      name: "Aderemi Fathia",
      role: t("about.member6Role"),
      location: "Ilorin, Nigeria",
      description: t("about.member6Bio"),
    },
    {
      id: 7,
      name: "Sule Jamiu Fātimah",
      role: t("about.member7Role"),
      location: "Kogi, Nigeria",
      description: t("about.member7Bio"),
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
            className="lg:col-span-7"
          >
            <div className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              About IqraPay
            </div>
            <h1 className="max-w-2xl font-display text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[46px] lg:text-[52px]">
              {t("about.title")}
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.65] text-muted-foreground">
              {t("about.subtitle")}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openWaitlist("about-hero")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#360400] px-6 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#240200] dark:bg-primary dark:text-primary-foreground"
              >
                {t("waitlist.join")}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.("how-it-works")}
                className="inline-flex cursor-pointer items-center rounded-full border border-border px-6 py-2.5 text-[13.5px] font-medium text-foreground transition-colors hover:bg-muted"
              >
                {t("nav.howItWorks")}
              </button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5 text-[13px] text-muted-foreground">
              <span>Est. 2025</span>
              <span>Certified Halal</span>
              <span>Ibadan &amp; Ilorin, Nigeria</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-[24px] border border-border bg-muted">
              <ImageWithFallback
                src={aboutHeroImage}
                alt={t("about.heroImageAlt")}
                className="h-[340px] w-full object-cover object-center sm:h-[420px]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. How IqraPay Started (Split Showcase Card) */}
      <section className="mx-auto max-w-[1220px] px-4 py-8 sm:px-6 md:px-8 md:py-12">
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-border md:grid-cols-12">
          <div className="min-h-[260px] md:col-span-5 md:min-h-[360px]">
            <img
              src={courtyardImage}
              alt="Peaceful Islamic learning courtyard"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="flex flex-col justify-center bg-[#F8F7F4] p-8 sm:p-10 md:col-span-7 md:p-12 dark:bg-card">
            <div className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Our Story
            </div>
            <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[34px]">
              {t("about.storyTitle")}
            </h2>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.7] text-muted-foreground">
              {t("about.storyBody")}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission Cards */}
      <section className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-[24px] bg-[#00695c] p-8 text-white sm:p-10">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Eye className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em]">
                {t("about.visionTitle")}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-white/85">
                {t("about.visionDesc")}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[24px] bg-[#360400] p-8 text-white sm:p-10">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Target className="h-6 w-6 text-[#FFF9C4]" />
              </div>
              <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em]">
                {t("about.missionTitle")}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-white/80">
                {t("about.missionDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="mx-auto max-w-[1220px] px-4 py-10 sm:px-6 md:px-8 md:py-16">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Principles
            </div>
            <h2 className="font-display text-[32px] font-semibold tracking-[-0.025em] text-foreground sm:text-[38px]">
              {t("about.valuesTitle")}
            </h2>
          </div>
          <p className="max-w-md text-[15px] text-muted-foreground">
            {t("about.valuesSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, idx) => (
            <div
              key={value.title}
              className="flex flex-col justify-between rounded-[20px] border border-border bg-white p-6 dark:bg-card"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DFECEA] text-[#00796b] dark:bg-muted dark:text-primary">
                    <value.icon className="h-5 w-5" />
                  </div>
                  <span className="text-[12px] font-semibold tabular-nums text-muted-foreground">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-[18px] font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-muted-foreground">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Where We Are Now Band */}
      <section className="mx-auto max-w-[1220px] px-4 py-12 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-6 rounded-[24px] bg-[#DFECEA] p-8 sm:p-10 md:grid-cols-12 dark:bg-[#192826]">
          <div className="md:col-span-5">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00796b] dark:text-[#4dd0c4]">
              • Current Stage
            </div>
            <h2 className="font-display text-[28px] font-semibold tracking-[-0.02em] text-foreground sm:text-[34px]">
              {t("about.whereWeAreTitle")}
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-[15.5px] leading-[1.65] text-foreground/80">
              {t("about.whereWeAreBody")}
            </p>
          </div>
        </div>
      </section>

      {/* 6. Founder Section */}
      <section className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 md:px-8 md:py-20">
        <div className="grid grid-cols-1 items-start gap-8 rounded-[26px] border border-border bg-white p-8 sm:p-10 md:grid-cols-12 md:p-12 dark:bg-card">
          <div className="flex flex-col items-start md:col-span-4">
            <img
              src={founderSilhouette}
              alt={t("about.founderName")}
              className="h-24 w-24 rounded-2xl border border-border object-cover object-top"
            />
            <div className="mt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
              {t("about.founderTitle")}
            </div>
            <h2 className="mt-1 font-display text-[24px] font-semibold text-foreground">
              {t("about.founderName")}
            </h2>
            <p className="text-[14px] text-muted-foreground">
              {t("about.founderRole")}
            </p>
          </div>

          <div className="md:col-span-8">
            <p className="text-[15.5px] leading-[1.7] text-muted-foreground">
              {t("about.founderBio")}
            </p>
            <blockquote className="mt-6 border-l-2 border-[#00796b] pl-5 text-[17px] font-medium leading-[1.55] text-foreground">
              {t("about.founderQuote")}
            </blockquote>
          </div>
        </div>
      </section>

      {/* 7. Team Section */}
      <section className="mx-auto max-w-[1220px] px-4 pt-6 pb-20 sm:px-6 md:px-8 md:pb-24">
        <TeamCarousel
          teamMembers={teamMembers}
          badge="OUR TEAM"
          title={t("about.teamTitle")}
          subtitle={t("about.teamSubtitle")}
        />
      </section>
    </div>
  );
}
