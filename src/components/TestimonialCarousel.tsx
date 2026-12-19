import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

interface Testimonial {
  name: string;
  role: string;
  location: string;
  text: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sheu Salamot Temileyi",
    role: "Student",
    location: "Nigeria",
    text: "It will help me more about my Ibadaah, May Almighty Allah make it possible and make it Hujjah for us and not against us - Aameen.",
    avatar: "SS",
  },
  {
    name: "Kareem Atiyah",
    role: "Student & Reader",
    location: "Nigeria",
    text: "Empowering Muslim through halal learning, May Almighty Allah ease ur affairs, accept it as an act of Ibadah and reward you abundantly Amin jazakumullahu khayran.",
    avatar: "KA",
  },
  {
    name: "Nurudeen Maryam Oyindamola",
    role: "Student",
    location: "Nigeria",
    text: "I am interested in IqraPay because it is a very nice initiative as I get to earn rewards when I read, and that can serve as a motivation for me to continue. Well done, IqraPay team.",
    avatar: "NM",
  },
  {
    name: "Akolade Samiah",
    role: "Student",
    location: "Lagos State, Nigeria",
    text: "The idea of learning and earning. Keep it up!",
    avatar: "AS",
  },
  {
    name: "Ismail Asmou",
    role: "Student",
    location: "Oyo State, Nigeria",
    text: "I love reading. More Wisdom!",
    avatar: "IA",
  },
  {
    name: "Zainab Omotayo Abdullah",
    role: "Reader",
    location: "Kwara, Nigeria",
    text: "Reading while earning is what I love about the idea. The idea is a nice one, May Allah ease it.",
    avatar: "ZA",
  },
  {
    name: "ABDULKAREEM, Luqman Owolabi",
    role: "Student",
    location: "Nigeria",
    text: "I'm so much interested in this up coming IqraPay, I pray it is well with everyone that is involved. May it be a successful project for both investors and the participants.",
    avatar: "AL",
  },
  {
    name: "Abdulsalam Aishat oyindamola",
    role: "Student",
    location: "Kwara, Nigeria",
    text: "It's refreshing, thoughtful and compassionate. I pray Allah make it successful beyond your imagination as this is a noble cause Allahuma barik wa zid.",
    avatar: "AA",
  },
  {
    name: "Zainab Bisola Abdulazeez",
    role: "Volunteer",
    location: "Osun, Nigeria",
    text: "Extracting knowledge and earnings as well. May Almighty continue to support IqraPay.",
    avatar: "ZA",
  },
  {
    name: "Ademola Raodoh Asake",
    role: "A graduate, Teacher and a Reader",
    location: "Osun State, Nigeria",
    text: "I love the fact that it's encouraging learning and knowledge gathering with a bonus of earning out of it. May Allah continue to strengthen your path and increase your endurance.",
    avatar: "AR",
  },
];

export function TestimonialCarousel() {
  const { t } = useLanguage();
  const testimonialRoleKeys: Record<string, string> = {
    Student: "home.testimonialRoleStudent",
    "Student & Reader": "home.testimonialRoleStudentReader",
    Reader: "home.testimonialRoleReader",
    Volunteer: "home.testimonialRoleVolunteer",
    "A graduate, Teacher and a Reader": "home.testimonialRoleGraduateTeacherReader",
  };

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = testimonials[currentIndex];
  const roleLabel = testimonialRoleKeys[current.role]
    ? t(testimonialRoleKeys[current.role])
    : current.role;

  return (
    <div
      className="w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="rounded-[24px] border border-border bg-white p-8 sm:p-10 md:p-12 dark:bg-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="flex min-h-[190px] flex-col justify-between gap-10"
          >
            <blockquote className="max-w-3xl">
              <p className="font-display text-[21px] font-normal leading-[1.45] tracking-[-0.02em] text-foreground sm:text-[25px] md:text-[27px]">
                “{current.text}”
              </p>
            </blockquote>

            <div className="flex flex-col justify-between gap-6 border-t border-border pt-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DFECEA] text-[13px] font-semibold tracking-wide text-[#00796b] dark:bg-accent dark:text-accent-foreground">
                  {current.avatar}
                </div>
                <div>
                  <div className="text-[15px] font-semibold text-foreground">
                    {current.name}
                  </div>
                  <div className="text-[13px] text-muted-foreground">
                    {roleLabel} · {current.location}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <span className="mr-1 text-[12.5px] font-medium tabular-nums text-muted-foreground">
                  {String(currentIndex + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label={t("home.previousTestimonial")}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-transparent text-foreground transition-colors hover:bg-muted"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label={t("home.nextTestimonial")}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-[#240200] dark:bg-foreground dark:text-background"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Clickable slide dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            aria-label={`Go to testimonial ${index + 1}`}
            className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
              index === currentIndex
                ? "w-7 bg-[#00796b] dark:bg-primary"
                : "w-2 bg-border hover:bg-muted-foreground/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
