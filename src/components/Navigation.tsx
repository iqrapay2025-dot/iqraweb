import { Menu, X, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { LanguageSelector } from "./LanguageSelector";
import { useLanguage } from "../contexts/LanguageContext";
import { openWaitlist } from "./WaitlistModal";
import logoLight from "figma:asset/39ba4a0dd03e9a935003109f9573af3b0b10ff85.png";
import logoDark from "figma:asset/95c433e7c8d7b15a23b7736bc56fc1d657934d51.png";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export function Navigation({ currentPage, onNavigate, darkMode, toggleDarkMode }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoTapCount, setLogoTapCount] = useState(0);
  const [logoTapTimer, setLogoTapTimer] = useState<NodeJS.Timeout | null>(null);
  const { t } = useLanguage();

  // Triple tap on logo to access admin (mobile friendly)
  const handleLogoTap = () => {
    const newCount = logoTapCount + 1;
    setLogoTapCount(newCount);

    if (logoTapTimer) {
      clearTimeout(logoTapTimer);
    }

    if (newCount === 3) {
      onNavigate("admin-login");
      setLogoTapCount(0);
      setLogoTapTimer(null);
      return;
    }

    const timer = setTimeout(() => {
      setLogoTapCount(0);
    }, 5000);
    setLogoTapTimer(timer);
  };

  const navItems = [
    { name: t("nav.home"), id: "home" },
    { name: t("nav.about"), id: "about" },
    { name: t("nav.howItWorks"), id: "how-it-works" },
    { name: t("nav.ambassadors"), id: "ambassadors" },
    { name: t("nav.sponsors"), id: "sponsors" },
    { name: t("nav.contact"), id: "contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-8">
        <div className="flex h-[70px] items-center justify-between gap-4">
          {/* Logo */}
          <button
            type="button"
            className="flex shrink-0 cursor-pointer items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            onClick={(e) => {
              if (e.detail === 1) {
                setTimeout(() => {
                  if (logoTapCount < 2) {
                    onNavigate("home");
                  }
                }, 250);
              }
              handleLogoTap();
            }}
            aria-label="IqraPay Home"
          >
            <img
              src={darkMode ? logoDark : logoLight}
              alt="IqraPay Logo"
              className="h-9 w-auto"
              width="666"
              height="435"
            />
          </button>

          {/* Centered Desktop Links */}
          <div className="hidden items-center gap-4 lg:gap-7 md:flex">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`cursor-pointer whitespace-nowrap py-2 text-[13px] lg:text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? "text-action dark:text-primary"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Right Actions: Language, Dark Mode, Outlined Pill Button (Mofin style) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <LanguageSelector />

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className="h-9 w-9 rounded-full text-foreground/70 hover:bg-muted hover:text-foreground"
              aria-label={t("nav.toggleDarkMode")}
            >
              {darkMode ? <Sun className="h-[17px] w-[17px]" /> : <Moon className="h-[17px] w-[17px]" />}
            </Button>

            <button
              type="button"
              onClick={() => openWaitlist("navbar")}
              className="hidden lg:inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-foreground/25 bg-transparent px-5 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-secondary hover:bg-secondary hover:text-white dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground"
            >
              {t("nav.joinWaitlist")}
            </button>

            <button
              className="rounded-full p-2 text-foreground/80 transition-colors hover:bg-muted hover:text-foreground md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              aria-expanded={mobileMenuOpen}
              aria-controls="iqrapay-mobile-navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          id="iqrapay-mobile-navigation"
          className="border-t border-border bg-background px-5 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full rounded-xl px-4 py-3 text-left text-[15px] font-medium transition-colors ${
                  currentPage === item.id
                    ? "bg-action text-white"
                    : "text-foreground/80 hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openWaitlist("navbar-mobile");
              }}
              className="mt-2 w-full rounded-full bg-secondary px-5 py-3 text-center text-[14px] font-medium text-white transition-opacity hover:opacity-90"
            >
              {t("nav.joinWaitlist")}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
