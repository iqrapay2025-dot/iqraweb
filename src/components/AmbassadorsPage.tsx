import {
  Users,
  Gift,
  TrendingUp,
  Award,
  Heart,
  Globe,
  Star,
  Zap,
  ArrowRight,
  Download,
} from "lucide-react";
import { motion } from "motion/react";
import { AmbassadorCarousel } from "./AmbassadorCarousel";
import { mockAmbassadors } from "../data/mockAmbassadors";
import { useLanguage } from "../contexts/LanguageContext";
import ambassadorImage from "figma:asset/95bf0964463b9370401c4f83c40caaa6f395ec74.png";
import courtyardPhoto from "../assets/iqra-card-courtyard.jpg";

const publicPdfPath = "/documents/IqraPay-Campus-Ambassadorship-Program.pdf";
const ambassadorPdf = new URL(
  "../documents/IqraPay Campus Ambassadorship Program.pdf",
  import.meta.url
).href;

interface AmbassadorsPageProps {
  onNavigate?: (page: string) => void;
}

export function AmbassadorsPage({ onNavigate }: AmbassadorsPageProps) {
  const { t } = useLanguage();

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    const tryFetchPdf = async (url: string) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return null;
        const ct = (res.headers.get("content-type") || "").toLowerCase();
        if (!ct.includes("pdf")) return null;
        return await res.blob();
      } catch {
        return null;
      }
    };

    let blob = await tryFetchPdf(publicPdfPath);
    if (!blob) blob = await tryFetchPdf(ambassadorPdf);

    if (blob) {
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = "Ambassador-Info.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
      return;
    }

    try {
      window.open(ambassadorPdf, "_blank");
    } catch {
      alert(t("ambassadors.downloadError"));
    }
  };

  const benefits = [
    {
      icon: Gift,
      title: t("ambassadors.benefit1Title"),
      description: t("ambassadors.benefit1Desc"),
    },
    {
      icon: TrendingUp,
      title: t("ambassadors.benefit2Title"),
      description: t("ambassadors.benefit2Desc"),
    },
    {
      icon: Award,
      title: t("ambassadors.benefit3Title"),
      description: t("ambassadors.benefit3Desc"),
    },
    {
      icon: Globe,
      title: t("ambassadors.benefit4Title"),
      description: t("ambassadors.benefit4Desc"),
    },
    {
      icon: Star,
      title: t("ambassadors.benefit5Title"),
      description: t("ambassadors.benefit5Desc"),
    },
    {
      icon: Zap,
      title: t("ambassadors.benefit6Title"),
      description: t("ambassadors.benefit6Desc"),
    },
  ];

  const requirements = [
    t("ambassadors.req1"),
    t("ambassadors.req2"),
    t("ambassadors.req3"),
    t("ambassadors.req4"),
    t("ambassadors.req5"),
  ];

  const goToCampus = () => {
    if (onNavigate) {
      onNavigate("ambassadors/campus");
    } else {
      window.history.pushState(
        { page: "ambassadors/campus" },
        "",
        "/ambassadors/campus"
      );
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
              {t("ambassadors.eyebrow")}
            </div>
            <h1 className="font-display text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[48px] lg:text-[52px]">
              {t("ambassadors.title")}
            </h1>
            <p className="mt-5 max-w-lg text-[16px] leading-[1.65] text-muted-foreground">
              {t("ambassadors.subtitle")}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="https://bit.ly/IqraPayCampusAmbassador–ApplicationForm"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#360400] px-5 py-3 text-[13px] sm:px-7 sm:text-[13.5px] font-medium text-white transition-colors hover:bg-[#240200] dark:bg-primary dark:text-primary-foreground"
              >
                {t("ambassadors.applyNow")}
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </a>
              <a
                href={publicPdfPath}
                onClick={handleDownload}
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-[13.5px] font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Download className="h-3.5 w-3.5" />
                {t("ambassadors.downloadInfo")}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[24px] border border-border bg-muted">
              <img
                src={ambassadorImage}
                alt={t("ambassadors.imageAlt")}
                className="h-[340px] w-full object-cover object-center sm:h-[420px]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-6 text-white">
                <h3 className="font-display text-[20px] font-semibold">
                  {t("ambassadors.imageTitle")}
                </h3>
                <p className="mt-1 text-[13.5px] text-white/85">
                  {t("ambassadors.imageSubtitle")}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. What is the Program + Highlights Split */}
      <section className="mx-auto max-w-[1220px] px-4 py-10 sm:px-6 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              About the Program
            </div>
            <h2 className="font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[38px]">
              {t("ambassadors.whatIsTitle")}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-muted-foreground">
              <p>{t("ambassadors.whatIsPara1")}</p>
              <p>{t("ambassadors.whatIsPara2")}</p>
              <p>{t("ambassadors.whatIsPara3")}</p>
            </div>
            <div className="mt-6 flex items-start gap-3.5 rounded-[18px] border border-[#00796b]/15 bg-[#DFECEA]/60 p-5 dark:bg-[#192826]">
              <Heart className="mt-0.5 h-5 w-5 shrink-0 text-[#00796b] dark:text-[#4dd0c4]" />
              <p className="text-[14px] leading-[1.6] text-foreground/85">
                {t("ambassadors.journeyQuote")}
              </p>
            </div>
          </div>

          <div className="rounded-[24px] border border-border bg-[#F8F7F4] p-7 sm:p-8 lg:col-span-5 dark:bg-card">
            <h3 className="font-display text-[21px] font-semibold text-foreground">
              {t("ambassadors.highlightsTitle")}
            </h3>
            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00796b] text-white">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[15px] font-semibold text-foreground">
                    {t("ambassadors.communityHighlightTitle")}
                  </h4>
                  <p className="mt-1 text-[13.5px] leading-[1.55] text-muted-foreground">
                    {t("ambassadors.communityHighlightDesc")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-border pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#360400] text-[#FFF9C4]">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[15px] font-semibold text-foreground">
                    {t("ambassadors.commissionHighlightTitle")}
                  </h4>
                  <p className="mt-1 text-[13.5px] leading-[1.55] text-muted-foreground">
                    {t("ambassadors.commissionHighlightDesc")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-border pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00796b] text-white">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[15px] font-semibold text-foreground">
                    {t("ambassadors.bonusHighlightTitle")}
                  </h4>
                  <p className="mt-1 text-[13.5px] leading-[1.55] text-muted-foreground">
                    {t("ambassadors.bonusHighlightDesc")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dedicated Campus Track Funnel */}
      <section className="mx-auto max-w-[1220px] px-4 py-10 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-border md:grid-cols-12">
          <div className="flex flex-col justify-center bg-[#DFECEA] p-8 sm:p-10 md:col-span-7 dark:bg-[#192826]">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00796b] dark:text-[#4dd0c4]">
              • University Track
            </div>
            <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[34px]">
              {t("ambassadors.campusFunnelTitle")}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-[1.6] text-foreground/75">
              {t("ambassadors.campusFunnelDesc")}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={goToCampus}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#360400] px-6 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#240200] dark:bg-primary dark:text-primary-foreground"
              >
                {t("ambassadors.campusFunnelCta")}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="min-h-[220px] md:col-span-5">
            <img
              src={courtyardPhoto}
              alt="Campus learning community"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 4. Benefits Grid */}
      <section className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 md:px-8 md:py-20">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Benefits
            </div>
            <h2 className="font-display text-[32px] font-semibold tracking-[-0.025em] text-foreground sm:text-[38px]">
              {t("ambassadors.benefitsTitle")}
            </h2>
          </div>
          <p className="max-w-md text-[15px] text-muted-foreground">
            {t("ambassadors.benefitsSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-[20px] border border-border bg-white p-6 transition-colors hover:border-foreground/20 dark:bg-card"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#DFECEA] text-[#00796b] dark:bg-muted dark:text-primary">
                <benefit.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-[18px] font-semibold text-foreground">
                {benefit.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Meet Our Ambassadors Carousel */}
      <section className="mx-auto max-w-[1220px] px-4 py-10 sm:px-6 md:px-8 md:py-16">
        <AmbassadorCarousel
          ambassadors={mockAmbassadors}
          badge="COMMUNITY LEADERS"
          title={t("ambassadors.meetTitle")}
          subtitle={t("ambassadors.meetSubtitle")}
        />
      </section>

      {/* 6. Requirements */}
      <section className="mx-auto max-w-[920px] px-4 py-14 sm:px-6 md:py-20">
        <div className="mb-10 text-center">
          <h2 className="font-display text-[32px] font-semibold tracking-[-0.025em] text-foreground sm:text-[38px]">
            {t("ambassadors.whoCanApply")}
          </h2>
          <p className="mt-2.5 text-[15px] text-muted-foreground">
            {t("ambassadors.whoCanApplySubtitle")}
          </p>
        </div>

        <div className="rounded-[24px] border border-border bg-white p-7 sm:p-9 dark:bg-card">
          <h3 className="mb-6 font-display text-[20px] font-semibold text-foreground">
            {t("ambassadors.requirementsTitle")}
          </h3>
          <div className="space-y-4">
            {requirements.map((requirement, index) => (
              <div
                key={requirement}
                className="flex items-start gap-4 border-b border-border pb-4 last:border-b-0 last:pb-0"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DFECEA] text-[12px] font-semibold text-[#00796b] dark:bg-muted dark:text-primary">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-[14.5px] leading-[1.6] text-muted-foreground">
                  {requirement}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Dark Framed Closing CTA */}
      <section className="mx-auto max-w-[1220px] px-4 pb-20 sm:px-6 md:px-8">
        <div className="rounded-[26px] bg-[#1A1615] px-6 py-16 text-center text-white sm:px-12">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-[32px] font-semibold tracking-[-0.025em] sm:text-[42px]">
              {t("ambassadors.ctaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.6] text-white/75">
              {t("ambassadors.ctaDesc")}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="https://bit.ly/IqraPayCampusAmbassador–ApplicationForm"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-[13px] sm:px-7 sm:text-[13.5px] font-semibold text-[#1A1615] transition-colors hover:bg-[#FFF9C4]"
              >
                {t("ambassadors.applyNow")}
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </a>
              <a
                href={publicPdfPath}
                onClick={handleDownload}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-white/10"
              >
                <Download className="h-3.5 w-3.5" />
                {t("ambassadors.downloadInfo")}
              </a>
            </div>
            <p className="mt-6 text-[13px] text-white/60">
              {t("ambassadors.contactPrompt")}{" "}
              <a
                href="mailto:support@iqrapay.com.ng"
                className="text-white underline underline-offset-2"
              >
                support@iqrapay.com.ng
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
