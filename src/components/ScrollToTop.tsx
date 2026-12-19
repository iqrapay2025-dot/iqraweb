import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Button } from "./ui/button";

export function ScrollToTop() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <Button
          onClick={scrollToTop}
          size="icon"
          className="fixed bottom-20 right-5 z-[60] h-10 w-10 rounded-full bg-action text-white shadow-[0_4px_14px_rgba(0,121,107,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00695c] dark:bg-primary dark:text-primary-foreground"
          aria-label={t("nav.scrollToTop")}
        >
          <ArrowUp className="h-4 w-4" />
        </Button>
      )}
    </>
  );
}
