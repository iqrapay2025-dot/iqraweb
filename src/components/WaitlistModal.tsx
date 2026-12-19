import { useState, useRef, useEffect } from "react";
import { Loader2, X, Check, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { useLanguage } from "../contexts/LanguageContext";
import { toast } from "sonner";
import { GOOGLE_SHEETS_ENDPOINT } from "../config/waitlist";
import logoLight from "figma:asset/39ba4a0dd03e9a935003109f9573af3b0b10ff85.png";
import logoDark from "figma:asset/95c433e7c8d7b15a23b7736bc56fc1d657934d51.png";

interface WaitlistModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  source?: string;
}

export function WaitlistModal({
  open,
  onOpenChange,
  source = "hero",
}: WaitlistModalProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [referralAutoFilled, setReferralAutoFilled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [botField, setBotField] = useState(""); // honeypot
  const lastSubmitRef = useRef(0);

  const RATE_LIMIT_MS = 5000;

  useEffect(() => {
    if (!open) return;
    const params = new URLSearchParams(window.location.search);
    const utmContent = params.get("utm_content");
    if (utmContent && !referralCode) {
      setReferralCode(utmContent.toUpperCase());
      setReferralAutoFilled(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const isConfigured = !!(GOOGLE_SHEETS_ENDPOINT || "").trim();
  const resolvedEndpoint = isConfigured
    ? GOOGLE_SHEETS_ENDPOINT.startsWith("http")
      ? GOOGLE_SHEETS_ENDPOINT
      : `https://script.google.com/macros/s/${GOOGLE_SHEETS_ENDPOINT}/exec`
    : "";

  const resetForm = () => {
    setName("");
    setEmail("");
    setReferralCode("");
    setReferralAutoFilled(false);
    setSubmitted(false);
    setError("");
    setBotField("");
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      resetForm();
    }
    onOpenChange(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (botField.trim() !== "") return;

    const nowMs = Date.now();
    if (nowMs - lastSubmitRef.current < RATE_LIMIT_MS) {
      setError(t("waitlist.rateLimitError"));
      return;
    }

    if (!name.trim()) {
      setError(t("waitlist.nameRequired"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t("waitlist.emailInvalid"));
      return;
    }

    if (!isConfigured) {
      toast.error(t("common.error"), {
        description: t("waitlist.notConfigured"),
      });
      return;
    }

    setIsSubmitting(true);
    lastSubmitRef.current = Date.now();
    try {
      const payload = {
        fullName: name,
        email,
        source,
        referralCode: referralCode.trim(),
      };
      const response = await fetch(resolvedEndpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(payload),
      });

      let result: Record<string, unknown> = {};
      try {
        result = await response.json();
      } catch {
        result = {};
      }

      if (response.ok) {
        if (result.result === "duplicate_email") {
          setError(t("waitlist.duplicateEmail"));
          return;
        }
        if (result.result === "duplicate_name") {
          setError(`${t("waitlist.duplicateName")} support@iqrapay.com.ng`);
          return;
        }
        if (result.result === "success") {
          setSubmitted(true);
          if (typeof window !== "undefined" && (window as any).gtag) {
            (window as any).gtag("event", "waitlist_signup", {
              referral_code: referralCode.trim() || "none",
              source,
            });
          }
          toast.success(t("waitlist.successTitle"), {
            description: t("waitlist.successMessage"),
          });
          return;
        }
      } else {
        const detail =
          `${response.status} ${response.statusText}`.trim() ||
          String(response.status);
        console.error(
          "Waitlist submission failed:",
          response.status,
          response.statusText,
        );
        setError(`${t("waitlist.submitError")} (${detail})`);
        toast.error(t("common.error"), {
          description: `${t("waitlist.submitError")} (${detail})`,
        });
      }
    } catch (err: unknown) {
      const detail = err instanceof Error ? err.message : String(err);
      console.error("Waitlist submission error:", err);
      setError(`${t("waitlist.submitError")} (${detail})`);
      toast.error(t("common.error"), {
        description: `${t("waitlist.submitError")} (${detail})`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="w-[calc(100%-2rem)] sm:max-w-[460px] gap-0 overflow-hidden rounded-[24px] border border-border bg-card p-0 shadow-[0_24px_70px_rgba(26,26,26,0.16)]"
        hideDefaultCloseButton
      >
        <div className="p-6 sm:p-8">
          {/* Header row: dark-mode-aware logo + calm circular close button */}
          <div className="mb-6 flex items-center justify-between gap-4">
            <img
              src={logoLight}
              alt="IqraPay"
              className="h-8 w-auto dark:hidden"
            />
            <img
              src={logoDark}
              alt="IqraPay"
              className="hidden h-8 w-auto dark:block"
            />
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              aria-label={t("common.close")}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {!submitted ? (
            <>
              <div className="mb-6">
                <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-action dark:text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  Early Access
                </div>
                <DialogTitle className="font-display text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-foreground sm:text-[26px]">
                  {t("waitlist.title")}
                </DialogTitle>
                <DialogDescription className="mt-1.5 text-[14px] leading-[1.55] text-muted-foreground">
                  {t("waitlist.description")}
                </DialogDescription>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Honeypot */}
                <div
                  className="pointer-events-none fixed -left-[9999px] -top-[9999px]"
                  aria-hidden="true"
                >
                  <input
                    type="text"
                    name="website"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label
                    htmlFor="iqp-name"
                    className="mb-1.5 block text-[13px] font-medium text-foreground"
                  >
                    {t("waitlist.name")}
                  </label>
                  <input
                    id="iqp-name"
                    type="text"
                    placeholder={t("waitlist.namePlaceholder")}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-[14px] text-foreground placeholder:text-muted-foreground/80 transition-colors focus:border-[#00796b] focus:outline-none focus:ring-2 focus:ring-[#00796b]/15 dark:focus:border-primary dark:focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="iqp-email"
                    className="mb-1.5 block text-[13px] font-medium text-foreground"
                  >
                    {t("waitlist.email")}
                  </label>
                  <input
                    id="iqp-email"
                    type="email"
                    placeholder={t("waitlist.emailPlaceholder")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-[14px] text-foreground placeholder:text-muted-foreground/80 transition-colors focus:border-[#00796b] focus:outline-none focus:ring-2 focus:ring-[#00796b]/15 dark:focus:border-primary dark:focus:ring-primary/20"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="iqp-referral"
                      className="text-[13px] font-medium text-foreground"
                    >
                      Referral code
                    </label>
                    <span className="text-[11.5px] text-muted-foreground">
                      Optional
                    </span>
                  </div>
                  <input
                    id="iqp-referral"
                    type="text"
                    placeholder="e.g. IQP-OLK01"
                    value={referralCode}
                    onChange={(e) => {
                      setReferralCode(e.target.value.toUpperCase());
                      setReferralAutoFilled(false);
                    }}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-[14px] uppercase tracking-wide text-foreground placeholder:normal-case placeholder:tracking-normal placeholder:text-muted-foreground/80 transition-colors focus:border-[#00796b] focus:outline-none focus:ring-2 focus:ring-[#00796b]/15 dark:focus:border-primary dark:focus:ring-primary/20"
                  />
                  {referralAutoFilled ? (
                    <p className="mt-1.5 flex items-center gap-1 text-[12px] font-medium text-[#00796b] dark:text-primary">
                      <Check className="h-3.5 w-3.5" />
                      Referral code applied
                    </p>
                  ) : (
                    <p className="mt-1.5 text-[12px] text-muted-foreground">
                      If a Campus Ambassador referred you, enter their code here.
                    </p>
                  )}
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-destructive/25 bg-destructive/8 px-3.5 py-2.5 text-[13px] leading-[1.45] text-destructive"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#360400] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#240200] disabled:cursor-not-allowed disabled:opacity-70 dark:bg-primary dark:text-primary-foreground"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t("waitlist.submitting")}
                    </>
                  ) : (
                    <>
                      {t("waitlist.join")}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="pt-1 text-center text-[12px] leading-[1.5] text-muted-foreground">
                  {t("waitlist.privacy")}{" "}
                  <span className="font-semibold text-action dark:text-primary">
                    Read. Learn. Earn.
                  </span>
                </p>
              </form>
            </>
          ) : (
            <div className="py-4 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#DFECEA] text-[#00796b] dark:bg-primary/20 dark:text-primary">
                <Check className="h-7 w-7 stroke-[2.25]" />
              </div>

              <DialogTitle className="font-display text-[22px] font-semibold tracking-[-0.02em] text-foreground">
                {t("waitlist.successTitle")}
              </DialogTitle>
              <DialogDescription className="mx-auto mt-2 max-w-sm text-[14px] leading-[1.6] text-muted-foreground">
                {t("waitlist.successMessage")}
              </DialogDescription>

              <div className="mt-7 space-y-2.5">
                <a
                  href="https://chat.whatsapp.com/Ej08ZEjAnlyAS7vE6uY7W8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00796b] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#00695c]"
                >
                  <i className="fab fa-whatsapp text-base" aria-hidden="true" />
                  Join our WhatsApp Community
                </a>
                <button
                  type="button"
                  onClick={() => handleOpenChange(false)}
                  className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-border px-6 py-2.5 text-[13.5px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {t("common.close")}
                </button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function openWaitlist(source = "generic") {
  window.dispatchEvent(
    new CustomEvent("iqrapay:open-waitlist", { detail: { source } }),
  );
}
