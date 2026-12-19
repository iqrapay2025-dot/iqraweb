import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { openWaitlist } from "./WaitlistModal";

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const currentYear = new Date().getFullYear();

  const menuLinks = [
    { name: t("footer.home"), page: "home" },
    { name: t("footer.about"), page: "about" },
    { name: t("footer.howItWorks"), page: "how-it-works" },
    { name: t("footer.ambassadors"), page: "ambassadors" },
  ];

  const resourceLinks = [
    { name: t("nav.sponsors"), page: "sponsors" },
    { name: t("footer.faq"), page: "support" },
    { name: t("footer.privacyPolicy"), page: "privacy-policy" },
    { name: t("footer.termsOfService"), page: "terms-of-service" },
  ];

  const socialLinks = [
    { icon: "fab fa-x-twitter", href: "https://x.com/iqra_pay", label: "X / Twitter" },
    { icon: "fab fa-instagram", href: "https://www.instagram.com/iqra_pay/", label: "Instagram" },
    { icon: "fi-brands-linkedin", href: "https://www.linkedin.com/company/iqrapay", label: "LinkedIn" },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    openWaitlist("footer-subscribe");
    setEmail("");
  };

  return (
    <footer className="bg-[#1A1615] text-white dark:bg-[#0f0c0b]">
      <div className="mx-auto max-w-[1220px] px-4 pt-14 pb-10 sm:px-6 md:px-8">
        {/* Top Row: Socials left, columns right (Mofin footer layout) */}
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
                >
                  <i className={`${social.icon} text-sm`} aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-5 max-w-xs text-[13.5px] leading-[1.6] text-white/60">
              {t("footer.description")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8 md:pl-8">
            <div>
              <h3 className="mb-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-white/45">
                Menu
              </h3>
              <ul className="space-y-2.5">
                {menuLinks.map((link) => (
                  <li key={link.page}>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate?.(link.page);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="cursor-pointer text-[13.5px] text-white/75 transition-colors hover:text-white"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-white/45">
                Explore
              </h3>
              <ul className="space-y-2.5">
                {resourceLinks.map((link) => (
                  <li key={link.page}>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate?.(link.page);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="cursor-pointer text-[13.5px] text-white/75 transition-colors hover:text-white"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="mb-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-white/45">
                {t("footer.connect")}
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-white/75">
                <li>
                  <a href="mailto:support@iqrapay.com.ng" className="hover:text-white">
                    support@iqrapay.com.ng
                  </a>
                </li>
                <li>
                  <a href="tel:+2348155956187" className="hover:text-white">
                    +234 815 595 6187
                  </a>
                </li>
                <li>Ibadan, Nigeria</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Row: Giant Wordmark + Subscribe Pill */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-end">
          <div>
            <div className="font-display text-[40px] font-bold leading-none tracking-[-0.04em] text-white/95 sm:text-[52px]">
              IQRAPAY<span className="text-[#4dd0c4]">.</span>
            </div>
            <p className="mt-2 text-[12.5px] text-white/50">
              © {currentYear} IqraPay. {t("footer.rights")}
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full max-w-sm items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email Address"
              aria-label="Your email address"
              className="min-w-0 flex-1 bg-transparent px-4 py-1.5 text-[13px] text-white placeholder:text-white/45 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 cursor-pointer rounded-full bg-white px-5 py-2 text-[12.5px] font-semibold text-[#1A1615] transition-colors hover:bg-[#FFF9C4]"
            >
              Join Now
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
