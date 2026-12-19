import { useState, useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import sponsorshipBanner from "../assets/iqra-hero-banner.jpg";

/* ------------------------------------------------------------------
 * Sponsorship Page
 *
 * Rendered inside the app shell in App.tsx, which supplies the shared
 * Navigation (navbar) and Footer components — the same way every other
 * public page is wired up. This page intentionally renders NO inline
 * <header>/<footer> of its own to avoid duplicating the shared
 * Navbar/Footer.
 *
 * Brand tokens are defined below and reused consistently. The page uses
 * inline styles (matching the reference design and the rendered
 * behaviour of the committed Tailwind snapshot) rather than arbitrary
 * Tailwind utilities, which are NOT compiled by this project's current
 * CSS pipeline (no `@import "tailwindcss"`, so the @tailwindcss/vite
 * plugin does not regenerate the committed src/index.css snapshot).
 * This guarantees the styling renders in both dev and production.
 * ------------------------------------------------------------------ */

/* ---------------- Brand tokens ---------------- */
const C = {
  teal: "var(--primary)",
  tealDark: "color-mix(in srgb, var(--primary) 88%, var(--secondary))",
  tealTint: "color-mix(in srgb, var(--primary) 12%, var(--background))",
  cocoa: "var(--secondary)",
  white: "var(--card)",
  snow: "var(--background)",
  border: "var(--border)",
  textMuted: "var(--muted-foreground)",
};
const FONT_HEAD = "var(--font-display)";
const FONT_BODY = "var(--font-sans)";

// Real IqraPay WhatsApp number, international format, no "+" or leading "0".
const WHATSAPP_NUMBER = "2349043609339";
const GOOGLE_SHEET_WEBHOOK = "https://script.google.com/macros/s/AKfycbxmz1LFfnQFCdPVR6P9nv1QgfmtVKj24cYttCo2x-F_LxqDgKaVDLeeI-hr2q8jvhltag/exec";

/* ---------------- Theme (light/dark) ---------------- */
interface Theme {
  pageBg: string;
  cardBg: string;
  cardBorder: string;
  ink: string; // primary headings/text
  inkMuted: string; // muted/secondary text
  softBg: string; // light button / surface background
  tint: string; // teal tint hover (FAQ rows)
  inputBg: string; // form input background
}

function buildTheme(): Theme {
  return {
    pageBg: "transparent",
    cardBg: "var(--card)",
    cardBorder: "var(--border)",
    ink: "var(--foreground)",
    inkMuted: "var(--muted-foreground)",
    softBg: "var(--muted)",
    tint: C.tealTint,
    inputBg: "var(--background)",
  };
}

/* ---------------- Types ---------------- */
interface Tier {
  id: string;
  name: string;
  price: string;
  tagline: string;
  features: string[];
  cta: string;
  badge: string | null;
}

interface Step {
  title: string;
  text: string;
}

interface Stat {
  value: string;
  label: string;
}

interface Faq {
  q: string;
  a: string;
}

/* ---------------- Helpers ---------------- */
function useReveal(): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => setVisible(e.isIntersecting)),
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({
  children,
  delay = 0,
  style,
}: {
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
}) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity .55s ease ${delay}ms, transform .55s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return isMobile;
}

/* ---------------- Illustrations (inline SVG, brand-colored) ---------------- */
function IllustrationBook() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill={C.tealTint} />
      <path
        d="M30 38c0 0 22-7 30 4 8-11 30-4 30-4v46c0 0-22-7-30 4-8-11-30-4-30-4Z"
        fill="none"
        stroke={C.teal}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <line x1="60" y1="42" x2="60" y2="88" stroke={C.cocoa} strokeWidth="2" opacity="0.35" />
    </svg>
  );
}

function IllustrationCoin() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill={C.tealTint} />
      <circle cx="60" cy="60" r="28" fill="none" stroke={C.teal} strokeWidth="3" />
      <circle cx="60" cy="60" r="19" fill="none" stroke={C.teal} strokeWidth="2" opacity="0.5" />
      <text
        x="60"
        y="68"
        textAnchor="middle"
        fontFamily={FONT_HEAD}
        fontSize="20"
        fill={C.teal}
        fontWeight="700"
      >
        ₦
      </text>
    </svg>
  );
}

function IllustrationChart() {
  return (
    <svg width="64" height="64" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill={C.tealTint} />
      <rect x="38" y="60" width="10" height="24" rx="2" fill={C.teal} />
      <rect x="55" y="48" width="10" height="36" rx="2" fill={C.teal} opacity="0.75" />
      <rect x="72" y="38" width="10" height="46" rx="2" fill={C.teal} />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill={C.teal} opacity="0.12" />
      <path
        d="M4.5 8.2L6.7 10.4L11.3 5.6"
        stroke={C.teal}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------------- Pricing card ---------------- */
function Card({ tier, onOpen, theme }: { tier: Tier; onOpen: (tier: Tier) => void; theme: Theme }) {
  const [ref, visible] = useReveal();
  const [hover, setHover] = useState(false);
  const featured = !!tier.badge;

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? (hover ? "translateY(-6px)" : "translateY(0)") : "translateY(16px)",
        transition: "opacity .5s ease, transform .2s ease, box-shadow .2s ease",
        background: featured
          ? "var(--action)"
          : theme.cardBg,
        color: featured ? "var(--action-foreground)" : theme.ink,
        border: featured ? "none" : `1px solid ${theme.cardBorder}`,
        borderRadius: 20,
        padding: "28px 26px",
        display: "flex",
        flexDirection: "column",
        boxShadow: featured
          ? hover
            ? "0 20px 40px color-mix(in srgb, var(--primary) 35%, transparent)"
            : "0 12px 28px color-mix(in srgb, var(--primary) 22%, transparent)"
          : hover
          ? "0 12px 24px color-mix(in srgb, var(--foreground) 8%, transparent)"
          : "0 2px 8px color-mix(in srgb, var(--foreground) 3%, transparent)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 0.4,
            textTransform: "uppercase",
            color: featured ? "var(--action-foreground)" : theme.inkMuted,
          }}
        >
          {tier.name}
        </span>
        {tier.badge && (
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 11,
              fontWeight: 700,
              whiteSpace: "nowrap",
              flexShrink: 0,
              background: "color-mix(in srgb, var(--action-foreground) 20%, transparent)",
              color: "var(--action-foreground)",
              padding: "4px 10px",
              borderRadius: 999,
            }}
          >
            {tier.badge}
          </span>
        )}
      </div>

      <div style={{ marginBottom: 6 }}>
        <span style={{ fontFamily: FONT_HEAD, fontSize: 34, fontWeight: 700 }}>{tier.price}</span>
      </div>

      <p
        style={{
          fontFamily: FONT_BODY,
          fontSize: 13.5,
          lineHeight: 1.5,
          margin: "8px 0 22px",
          color: featured ? "var(--action-foreground)" : theme.inkMuted,
        }}
      >
        {tier.tagline}
      </p>

      <div style={{ height: 1, background: featured ? "color-mix(in srgb, var(--action-foreground) 20%, transparent)" : theme.cardBorder, margin: "0 0 22px" }} />

      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 26px", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        {tier.features.map((f, i) => (
          <li key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_BODY, fontSize: 13.5 }}>
            {featured ? (
              <span
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: "color-mix(in srgb, var(--action-foreground) 90%, transparent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="9" height="9" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4.5 8.2L6.7 10.4L11.3 5.6"
                    stroke={C.teal}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            ) : (
              <CheckIcon />
            )}
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => onOpen(tier)}
        style={{
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 14,
          padding: "13px 0",
          borderRadius: 12,
          border: featured ? "none" : `1px solid ${theme.cardBorder}`,
          cursor: "pointer",
          background: featured ? C.white : theme.softBg,
          color: featured ? C.teal : theme.ink,
          transition: "opacity .2s ease, transform .15s ease",
        }}
      >
        {tier.cta}
      </button>
    </div>
  );
}
/* ---------------- Modal ---------------- */
function SponsorModal({ tier, onClose, theme, t }: { tier: Tier; onClose: () => void; theme: Theme; t: (key: string) => string }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [amountError, setAmountError] = useState("");
  const [submitState, setSubmitState] = useState<"idle" | "success" | "blocked">("idle");
  const [copyError, setCopyError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [closeHover, setCloseHover] = useState(false);
  const [submitHover, setSubmitHover] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const accountDetails = [
    { label: "accountNumber", labelKey: "sponsorship.accountNumber", value: "8155956187" },
    { label: "bankName", labelKey: "sponsorship.bankName", value: "OPAY" },
    { label: "accountName", labelKey: "sponsorship.accountName", value: "MUHAMMED JUMAH" },
  ];
  const isAmountTier = tier.id === "sadaqah" || tier.id === "knowledge";

  useEffect(() => {
    inputRef.current && inputRef.current.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const copyAccountDetail = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setCopyError(null);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        setCopiedField(label);
        setCopyError(null);
        window.setTimeout(() => setCopiedField(null), 1800);
      } catch {
        setCopyError(label);
        window.setTimeout(() => setCopyError(null), 2000);
      }
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isAmountTier) {
      if (!name.trim() || !amount.trim()) return;

      const isValidAmount = /^\d+(\.\d+)?$/.test(amount.trim());
      if (!isValidAmount) {
        setAmountError(t("sponsorship.invalidAmount"));
        return;
      }
      setAmountError("");

      if (GOOGLE_SHEET_WEBHOOK) {
        fetch(GOOGLE_SHEET_WEBHOOK, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            timestamp: new Date().toISOString(),
            name: name.trim(),
            amount: amount.trim(),
          }),
        }).catch(() => {});
      }

      const message = `I sent ${amount.trim()} from ${name.trim()}, Baarakallahu Fiikum!`;
      const newWindow = window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
        "_blank"
      );

      if (newWindow === null) {
        setSubmitState("blocked");
        window.setTimeout(() => {
          setSubmitState("idle");
          onClose();
        }, 3000);
      } else {
        setSubmitState("success");
        window.setTimeout(() => onClose(), 2000);
      }
      return;
    }

    if (!name.trim()) return;
    const verb =
      tier.id === "waqf"
        ? t("sponsorship.modalVerbWaqf")
        : `${t("sponsorship.modalVerbTier")} ${tier.name}`;
    const message = `${t("sponsorship.modalMessagePrefix")} ${name.trim()} ${t("sponsorship.modalMessageSuffix")} ${verb}.`;
    const newWindow = window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
    if (newWindow === null) {
      setSubmitState("blocked");
      window.setTimeout(() => {
        setSubmitState("idle");
        onClose();
      }, 3000);
    } else {
      setSubmitState("success");
      window.setTimeout(() => onClose(), 2000);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(24,24,22,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        zIndex: 50,
      }}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-label={tier.name}
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        style={{
          background: theme.cardBg,
          borderRadius: 18,
          padding: 24,
          width: "100%",
          maxWidth: 400,
          maxHeight: "90vh",
          overflowY: "auto",
          scrollbarWidth: "thin",
          boxShadow: "0 24px 48px rgba(0,0,0,0.25)",
          position: "relative",
          animation: "sponsorModalEnter .32s ease-out both",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 4,
          }}
        >
          <h3 style={{ fontFamily: FONT_HEAD, fontSize: 19, color: theme.ink, margin: 0 }}>
            {tier.name}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            onMouseEnter={() => setCloseHover(true)}
            onMouseLeave={() => setCloseHover(false)}
            style={{
              flexShrink: 0,
              background: closeHover ? theme.tint : "none",
              border: "none",
              fontSize: 18,
              color: theme.inkMuted,
              cursor: "pointer",
              width: 30,
              height: 30,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background .2s ease, color .2s ease, transform .2s ease",
              transform: closeHover ? "rotate(90deg)" : "rotate(0deg)",
            }}
          >
            ✕
          </button>
        </div>
        <p style={{ fontFamily: FONT_BODY, fontSize: 13.5, color: theme.inkMuted, margin: "0 0 18px" }}>
          {t("sponsorship.modalInstruction")}
        </p>
        <div
          style={{
            background: theme.tint,
            border: "1px solid color-mix(in srgb, var(--primary) 20%, transparent)",
            borderRadius: 14,
            padding: "14px 16px",
            marginBottom: 22,
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontSize: 11, fontWeight: 700, color: C.teal, letterSpacing: 0.5, marginBottom: 10 }}>
            {t("sponsorship.paymentDetails")}
          </div>
          {accountDetails.map((detail) => (
            <button
              key={detail.label}
              type="button"
              onClick={() => copyAccountDetail(detail.label, detail.value)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                gap: 12,
                padding: "8px 0",
                background: "none",
                border: "none",
                borderBottom: detail.label === "accountName" ? "none" : "1px solid color-mix(in srgb, var(--primary) 13%, transparent)",
                color: theme.ink,
                cursor: "pointer",
                textAlign: "left",
                transition: "color .2s ease, transform .2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = C.tealDark;
                e.currentTarget.style.transform = "translateX(3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = theme.ink;
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <span>
                <span style={{ display: "block", fontFamily: FONT_BODY, fontSize: 10, color: theme.inkMuted, letterSpacing: 0.35 }}>
                  {t(detail.labelKey)}
                </span>
                <span style={{ display: "block", fontFamily: FONT_HEAD, fontSize: 14, fontWeight: 700, marginTop: 2 }}>
                  {detail.value}
                </span>
              </span>
              <span style={{ fontFamily: FONT_BODY, fontSize: 11, fontWeight: 700, color: C.teal, whiteSpace: "nowrap" }}>
                {copyError === detail.label
                  ? <span style={{ color: "var(--destructive)" }}>{t("sponsorship.copyFailed")}</span>
                  : copiedField === detail.label
                  ? t("sponsorship.copied")
                  : t("sponsorship.copy")}
              </span>
            </button>
          ))}
          <div
            style={{
              marginTop: 14,
              paddingTop: 12,
              borderTop: "1px solid color-mix(in srgb, var(--primary) 13%, transparent)",
              fontFamily: FONT_BODY,
              fontSize: 11.5,
              lineHeight: 1.6,
              color: theme.inkMuted,
            }}
          >
            <strong style={{ color: C.teal, fontWeight: 700 }}>{t("sponsorship.paymentNoteLabel")}</strong> {t("sponsorship.paymentNote")}
          </div>
        </div>
        {isAmountTier ? (
          <>
            <label style={{ fontFamily: FONT_BODY, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.4, color: theme.inkMuted }}>
              {t("sponsorship.enterName")}
            </label>
            <input
              ref={inputRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              type="text"
              placeholder={t("sponsorship.modalNamePlaceholder")}
              style={{
                width: "100%",
                marginTop: 6,
                marginBottom: 16,
                border: `1px solid ${theme.cardBorder}`,
                borderRadius: 10,
                padding: "10px 12px",
                fontFamily: FONT_BODY,
                fontSize: 14,
                boxSizing: "border-box",
                background: theme.inputBg,
                color: theme.ink,
              }}
            />
            <label style={{ fontFamily: FONT_BODY, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.4, color: theme.inkMuted }}>
              {t("sponsorship.amountTransferred")}
            </label>
            <input
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (amountError) setAmountError("");
              }}
              required
              type="text"
              inputMode="decimal"
              placeholder={t("sponsorship.amountPlaceholder")}
              style={{
                width: "100%",
                marginTop: 6,
                marginBottom: 14,
                border: `1px solid ${theme.cardBorder}`,
                borderRadius: 10,
                padding: "10px 12px",
                fontFamily: FONT_BODY,
                fontSize: 14,
                boxSizing: "border-box",
                background: theme.inputBg,
                color: theme.ink,
              }}
            />
            {amountError && (
              <p style={{
                fontFamily: FONT_BODY,
                fontSize: 12,
                color: "var(--destructive)",
                margin: "-4px 0 14px",
              }}>
                {amountError}
              </p>
            )}
          </>
        ) : (
          <>
            <label style={{ fontFamily: FONT_BODY, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.4, color: theme.inkMuted }}>
              {t("sponsorship.modalNameLabel")}
            </label>
            <input
              ref={inputRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              type="text"
              placeholder={t("sponsorship.modalNamePlaceholder")}
              style={{
                width: "100%",
                marginTop: 6,
                marginBottom: 22,
                border: `1px solid ${theme.cardBorder}`,
                borderRadius: 10,
                padding: "10px 12px",
                fontFamily: FONT_BODY,
                fontSize: 14,
                boxSizing: "border-box",
                background: theme.inputBg,
                color: theme.ink,
              }}
            />
          </>
        )}
        {submitState === "success" && (
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "12px 0",
            marginBottom: 12,
            fontFamily: FONT_BODY,
            fontSize: 14,
            color: C.teal,
            fontWeight: 600,
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="9" fill={C.teal} opacity="0.12" />
              <path d="M5 9.2L7.5 11.7L13 6" stroke={C.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t("sponsorship.redirecting")}
          </div>
        )}

        {submitState === "blocked" && (
          <p style={{
            fontFamily: FONT_BODY,
            fontSize: 13,
            color: "var(--destructive)",
            textAlign: "center",
            marginBottom: 12,
            lineHeight: 1.5,
          }}>
            {t("sponsorship.whatsappBlocked")}{" "}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: C.teal, fontWeight: 700 }}
            >
              {WHATSAPP_NUMBER}
            </a>
          </p>
        )}

        {submitState === "idle" && (
          <button
            type="submit"
            onMouseEnter={() => setSubmitHover(true)}
            onMouseLeave={() => setSubmitHover(false)}
            style={{
              width: "100%",
              background: submitHover ? "color-mix(in srgb, var(--action) 90%, black)" : "var(--action)",
              color: "var(--action-foreground)",
              border: "none",
              borderRadius: 12,
              padding: "13px 0",
              fontFamily: FONT_BODY,
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              transform: submitHover ? "translateY(-2px)" : "translateY(0)",
              boxShadow: submitHover ? "0 8px 18px color-mix(in srgb, var(--primary) 28%, transparent)" : "none",
              transition: "background .2s ease, transform .2s ease, box-shadow .2s ease",
            }}
          >
            {isAmountTier ? t("sponsorship.paid") : t("sponsorship.modalContinue")}
          </button>
        )}
      </form>
      <style>{`@keyframes sponsorModalEnter { from { opacity: 0; transform: translateY(14px) scale(.97); } to { opacity: 1; transform: translateY(0) scale(1); } }`}</style>
    </div>
  );
}
/* ---------------- Step card ---------------- */
function StepCard({ step, index, theme }: { step: Step; index: number; theme: Theme }) {
  const [ref, visible] = useReveal();
  const [hover, setHover] = useState(false);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        textAlign: "center",
        background: theme.cardBg,
        border: `1px solid ${theme.cardBorder}`,
        borderRadius: 20,
        padding: "24px 20px",
        opacity: visible ? 1 : 0,
        transform: visible ? (hover ? "translateY(-6px)" : "translateY(0)") : "translateY(16px)",
        transition: `opacity .55s ease ${index * 120}ms, transform .25s ease, box-shadow .25s ease`,
        boxShadow: hover ? "0 14px 28px color-mix(in srgb, var(--foreground) 8%, transparent)" : "0 2px 8px color-mix(in srgb, var(--foreground) 3%, transparent)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
        {index === 0 && <IllustrationCoin />}
        {index === 1 && <IllustrationBook />}
        {index === 2 && <IllustrationChart />}
      </div>
      <h3 style={{ fontFamily: FONT_HEAD, fontSize: 16.5, color: theme.ink, margin: "0 0 8px" }}>{step.title}</h3>
      <p style={{ fontFamily: FONT_BODY, fontSize: 13.5, lineHeight: 1.6, color: theme.inkMuted, margin: 0 }}>
        {step.text}
      </p>
    </div>
  );
}

/* ---------------- Stat cell ---------------- */
function StatCell({ stat, isFirst, theme }: { stat: Stat; isFirst: boolean; theme: Theme }) {
  const [hover, setHover] = useState(false);
  const isMobile = useIsMobile();
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        textAlign: "center",
        borderLeft: !isFirst && !isMobile ? `1px solid ${theme.cardBorder}` : "none",
        transform: hover ? "translateY(-4px)" : "translateY(0)",
        transition: "transform .2s ease",
        cursor: "default",
      }}
    >
      <div style={{ fontFamily: FONT_HEAD, fontSize: 26, color: C.teal, fontWeight: 700 }}>{stat.value}</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: theme.inkMuted, marginTop: 4 }}>{stat.label}</div>
    </div>
  );
}

/* ---------------- FAQ item ---------------- */
function FaqItem({ faq, theme }: { faq: Faq; theme: Theme }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderBottom: `1px solid ${theme.cardBorder}`,
        padding: "18px 14px",
        margin: "0 -14px",
        borderRadius: 12,
        background: hover ? theme.tint : "transparent",
        transition: "background .2s ease",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 0,
          textAlign: "left",
        }}
      >
        <span style={{ fontFamily: FONT_HEAD, fontSize: 15.5, color: theme.ink, fontWeight: 600 }}>{faq.q}</span>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 18,
            color: C.teal,
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            transition: "transform .2s ease",
          }}
        >
          +
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? 1000 : 0,
          overflow: "hidden",
          transition: "max-height .3s ease",
        }}
      >
        <p style={{ fontFamily: FONT_BODY, fontSize: 14, lineHeight: 1.6, color: theme.inkMuted, margin: "12px 0 0" }}>
          {faq.a}
        </p>
      </div>
    </div>
  );
}

/* ---------------- Closing CTA button ---------------- */
function CtaButton({ onClick, t }: { onClick: () => void; t: (key: string) => string }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: FONT_BODY,
        fontWeight: 700,
        fontSize: 14,
        padding: "13px 28px",
        borderRadius: 12,
        border: "none",
        cursor: "pointer",
        background: C.white,
        color: C.teal,
        transform: hover ? "translateY(-2px)" : "translateY(0)",
        boxShadow: hover ? "0 10px 24px color-mix(in srgb, var(--foreground) 18%, transparent)" : "0 2px 8px color-mix(in srgb, var(--foreground) 10%, transparent)",
        transition: "transform .2s ease, box-shadow .2s ease",
      }}
    >
      {t("sponsorship.ctaButton")}
    </button>
  );
}
/* ---------------- Page ---------------- */
export function SponsorshipPage({
  onNavigate,
}: {
  darkMode?: boolean;
  onNavigate?: (page: string) => void;
}) {
  const [activeTier, setActiveTier] = useState<Tier | null>(null);
  const theme = buildTheme();
  const { t } = useLanguage();

  // Build translated data from the language context.
  const tiers: Tier[] = [
    {
      id: "sadaqah",
      name: t("sponsorship.tierSadaqahName"),
      price: t("sponsorship.tierSadaqahPrice"),
      tagline: t("sponsorship.tierSadaqahTagline"),
      features: [
        t("sponsorship.tierSadaqahFeat0"),
        t("sponsorship.tierSadaqahFeat1"),
        t("sponsorship.tierSadaqahFeat2"),
      ],
      cta: t("sponsorship.tierSadaqahCta"),
      badge: null,
    },
    {
      id: "knowledge",
      name: t("sponsorship.tierKnowledgeName"),
      price: t("sponsorship.tierKnowledgePrice"),
      tagline: t("sponsorship.tierKnowledgeTagline"),
      features: [
        t("sponsorship.tierKnowledgeFeat0"),
        t("sponsorship.tierKnowledgeFeat1"),
        t("sponsorship.tierKnowledgeFeat2"),
        t("sponsorship.tierKnowledgeFeat3"),
        t("sponsorship.tierKnowledgeFeat4"),
      ],
      cta: t("sponsorship.tierKnowledgeCta"),
      badge: t("sponsorship.tierKnowledgeBadge"),
    },
    {
      id: "waqf",
      name: t("sponsorship.tierWaqfName"),
      price: t("sponsorship.tierWaqfPrice"),
      tagline: t("sponsorship.tierWaqfTagline"),
      features: [
        t("sponsorship.tierWaqfFeat0"),
        t("sponsorship.tierWaqfFeat1"),
        t("sponsorship.tierWaqfFeat2"),
        t("sponsorship.tierWaqfFeat3"),
        t("sponsorship.tierWaqfFeat4"),
        t("sponsorship.tierWaqfFeat5"),
      ],
      cta: t("sponsorship.tierWaqfCta"),
      badge: null,
    },
  ];

  const steps: Step[] = [
    { title: t("sponsorship.step1Title"), text: t("sponsorship.step1Text") },
    { title: t("sponsorship.step2Title"), text: t("sponsorship.step2Text") },
    { title: t("sponsorship.step3Title"), text: t("sponsorship.step3Text") },
  ];

  const stats: Stat[] = [
    { value: t("sponsorship.stat1Value"), label: t("sponsorship.stat1Label") },
    { value: t("sponsorship.stat2Value"), label: t("sponsorship.stat2Label") },
    { value: t("sponsorship.stat3Value"), label: t("sponsorship.stat3Label") },
  ];

  const faqs: Faq[] = [
    { q: t("sponsorship.faq1Q"), a: t("sponsorship.faq1A") },
    { q: t("sponsorship.faq2Q"), a: t("sponsorship.faq2A") },
    { q: t("sponsorship.faq3Q"), a: t("sponsorship.faq3A") },
    { q: t("sponsorship.faq4Q"), a: t("sponsorship.faq4A") },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.pageBg,
        fontFamily: FONT_BODY,
        boxSizing: "border-box",
        width: "100%",
      }}
    >
      {/* Hero */}
      <section style={{ padding: "56px 20px 44px", textAlign: "center" }}>
        <Reveal style={{ maxWidth: 640, margin: "0 auto" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 11,
              fontWeight: 700,
              color: C.teal,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.teal }} />
            {t("sponsorship.eyebrow")}
          </span>
          <h1
            style={{
              fontFamily: FONT_HEAD,
              fontSize: "clamp(32px, 5.5vw, 48px)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: theme.ink,
              margin: "12px 0 16px",
              lineHeight: 1.1,
            }}
          >
            {t("sponsorship.heroTitle")}
          </h1>
          <p
            style={{
              color: theme.inkMuted,
              fontSize: "clamp(14px, 3.4vw, 15.5px)",
              lineHeight: 1.65,
              margin: "0 0 8px",
            }}
          >
          {t("sponsorship.heroBody")}
          </p>
          <p
            style={{
              color: theme.inkMuted,
              fontSize: 13.5,
              lineHeight: 1.6,
              margin: "8px 0 0",
            }}
          >
            {t("sponsorship.heroDisclosure")}
          </p>
        </Reveal>
        <Reveal delay={100} style={{ maxWidth: 900, margin: "32px auto 0" }}>
          <div
            style={{
              overflow: "hidden",
              borderRadius: 22,
              border: `1px solid ${theme.cardBorder}`,
            }}
          >
            <img
              src={sponsorshipBanner}
              alt="Curated Islamic books"
              style={{
                width: "100%",
                height: "clamp(200px, 28vw, 310px)",
                objectFit: "cover",
                objectPosition: "bottom",
                display: "block",
              }}
            />
          </div>
        </Reveal>
      </section>

      {/* Stats strip */}
      <section style={{ maxWidth: 900, margin: "0 auto 64px", padding: "0 24px" }}>
        <Reveal
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: 20,
            background: theme.cardBg,
            border: `1px solid ${theme.cardBorder}`,
            borderRadius: 20,
            padding: "24px 20px",
          }}
        >
          {stats.map((s, i) => (
            <StatCell key={i} stat={s} isFirst={i === 0} theme={theme} />
          ))}
        </Reveal>
      </section>

      {/* How it works */}
      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "0 24px 72px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ fontFamily: FONT_HEAD, fontSize: 26, color: theme.ink, margin: "0 0 8px" }}>
            {t("sponsorship.stepsTitle")}
          </h2>
          <p style={{ color: theme.inkMuted, fontSize: 14.5, maxWidth: 460, margin: "0 auto" }}>
            {t("sponsorship.stepsSubtitle")}
          </p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
          {steps.map((step, i) => (
            <StepCard key={i} step={step} index={i} theme={theme} />
          ))}
        </div>
      </section>

      {/* Tiers */}
      <section id="sponsorship-tiers" style={{ maxWidth: 1000, margin: "0 auto", padding: "56px 24px 24px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ fontFamily: FONT_HEAD, fontSize: 26, color: theme.ink, margin: "0 0 8px" }}>
            {t("sponsorship.tiersTitle")}
          </h2>
          <p style={{ color: theme.inkMuted, fontSize: 14.5, maxWidth: 460, margin: "0 auto" }}>
            {t("sponsorship.tiersSubtitle")}
          </p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 24 }}>
          {tiers.map((tier) => (
            <Card key={tier.id} tier={tier} onOpen={setActiveTier} theme={theme} />
          ))}
        </div>
      </section>

      {/* Institutional licensing callout */}
      <section style={{ maxWidth: 640, margin: "0 auto", padding: "48px 24px 24px" }}>
        <Reveal style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: FONT_HEAD, fontSize: 24, color: theme.ink, margin: "0 0 8px" }}>
            {t("sponsorship.institutionCalloutTitle")}
          </h2>
          <p style={{ color: theme.inkMuted, fontSize: 14.5, lineHeight: 1.6, maxWidth: 540, margin: "0 auto 20px" }}>
            {t("sponsorship.institutionCalloutBody")}
          </p>
          <a
            href="/institutional-licensing"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) onNavigate("institutional-licensing");
            }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: FONT_BODY,
              fontSize: 14,
              fontWeight: 600,
              color: C.teal,
              textDecoration: "underline",
              cursor: "pointer",
              transition: "opacity .2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            {t("sponsorship.institutionCalloutCta")}
          </a>
        </Reveal>
      </section>

      {/* FAQ */}
      <section style={{ maxWidth: 640, margin: "0 auto", padding: "72px 24px 24px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 32 }}>
          <h2 style={{ fontFamily: FONT_HEAD, fontSize: 24, color: theme.ink, margin: "0 0 8px" }}>
            {t("sponsorship.faqTitle")}
          </h2>
        </Reveal>
        <Reveal>
          {faqs.map((faq, i) => (
            <FaqItem key={i} faq={faq} theme={theme} />
          ))}
        </Reveal>
      </section>

      {/* Closing CTA */}
      <section style={{ padding: "72px 24px 40px", textAlign: "center" }}>
        <Reveal
          style={{
            maxWidth: 620,
            margin: "0 auto",
            background: "var(--action)",
            borderRadius: 24,
            padding: "40px 24px",
          }}
        >
          <h2 style={{ fontFamily: FONT_HEAD, fontSize: "clamp(20px, 5vw, 24px)", color: "var(--action-foreground)", margin: "0 0 10px" }}>
            {t("sponsorship.ctaTitle")}
          </h2>
          <p style={{ fontFamily: FONT_BODY, fontSize: 14.5, color: "var(--action-foreground)", lineHeight: 1.6, margin: "0 0 24px" }}>
            {t("sponsorship.ctaBody")}
          </p>
          <CtaButton
            onClick={() => {
              document.getElementById("sponsorship-tiers")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            t={t}
          />
        </Reveal>
      </section>

      {activeTier && <SponsorModal tier={activeTier} onClose={() => setActiveTier(null)} theme={theme} t={t} />}
    </div>
  );
}

export default SponsorshipPage;