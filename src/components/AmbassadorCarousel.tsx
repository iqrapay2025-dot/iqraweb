import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MapPin, Award, Users } from "lucide-react";
import { Ambassador } from "../data/mockAmbassadors";
import toh11Photo from "../assets/ambassador-toh11.jpeg";
import aki18Photo from "../assets/ambassador-aki18.jpeg";
import ade06Photo from "../assets/ambassador-ade06.jpeg";
import sekinahPhoto from "../assets/ambassador-sekinah.jpeg";
import law19Photo from "../assets/951948440012770967.jpeg";
import sofiyyahPhoto from "../assets/sofiyyah.jpg";
import campus1Photo from "../assets/campus-photo-1.jpg";
import campus2Photo from "../assets/campus-photo-2.jpg";
import campus3Photo from "../assets/campus-photo-3.jpg";
import forestSisterPhoto from "../assets/download (5).jpeg";

interface AmbassadorCarouselProps {
  ambassadors: Ambassador[];
  badge?: string;
  title?: string;
  subtitle?: string;
}

// Gender-matched local photos keyed by ambassador id.
const AMBASSADOR_PHOTO_BY_ID: Record<string, string> = {
  "1": sekinahPhoto,      // Tijani Aisha Oyindamola (female)
  "2": toh11Photo,        // Tajudeen Rodiyah Al-Adaby (female)
  "3": aki18Photo,        // Olarinde Umar (male)
  "4": sofiyyahPhoto,     // Adekunle Fathia Olajumoke (female)
  "5": law19Photo,        // Aberuagba Fawaz Abu-Fawz (male)
  "6": ade06Photo,        // Idris Olayinka Adiatullahi (male)
  "7": forestSisterPhoto, // Aaisha Shuaib (female)
  "8": campus2Photo,      // Ambali Lateefah Amope (female)
  "9": campus3Photo,      // Zaynab Zakariyyah (female)
};

export function AmbassadorCarousel({
  ambassadors,
  badge = "AMBASSADORS",
  title = "Meet Our Ambassadors",
  subtitle,
}: AmbassadorCarouselProps) {
  const [selectedId, setSelectedId] = useState<string | number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * 284, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      {/* Top header row — matches TeamCarousel */}
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block whitespace-nowrap rounded-full border border-border bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground/75 dark:bg-card">
            {badge}
          </span>
          <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-[38px]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2.5 max-w-xl text-[15px] text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Previous ambassadors"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#00796b] text-white transition-colors hover:bg-[#00695c] dark:bg-primary dark:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Next ambassadors"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#00796b] text-white transition-colors hover:bg-[#00695c] dark:bg-primary dark:text-primary-foreground"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal portrait cards — hover (or tap) reveals details */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {ambassadors.map((ambassador) => {
          const isOpen = selectedId === ambassador.id;
          const photo = AMBASSADOR_PHOTO_BY_ID[ambassador.id] || sekinahPhoto;

          return (
            <div
              key={ambassador.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedId(isOpen ? null : ambassador.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId(isOpen ? null : ambassador.id);
                }
              }}
              aria-expanded={isOpen}
              className="group relative h-[360px] w-[264px] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[22px] border border-border bg-[#ecebe7] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-card"
            >
              {/* Portrait base */}
              <img
                src={photo}
                alt={ambassador.name}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-black/85 via-black/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-center transition-opacity duration-200 group-hover:opacity-0">
                <h3 className="font-display text-[16px] font-semibold leading-snug text-white">
                  {ambassador.name}
                </h3>
                <p className="mt-0.5 text-[12px] text-white/80">
                  {ambassador.title}
                </p>
              </div>

              {/* Hover / tap details panel */}
              <div
                className={`absolute inset-0 flex flex-col justify-between bg-[#00796b] p-6 text-white transition-opacity duration-300 ${
                  isOpen
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                }`}
              >
                <div>
                  <span className="inline-block whitespace-nowrap rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white">
                    {ambassador.title}
                  </span>
                  <h3 className="mt-4 font-display text-[20px] font-semibold leading-snug text-white">
                    {ambassador.name}
                  </h3>
                  <div className="mt-5 space-y-3 text-[13.5px] text-white/90">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-white/75" />
                      <span>{ambassador.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 shrink-0 text-white/75" />
                      <span>{ambassador.referrals} referrals</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 shrink-0 text-white/75" />
                      <span>
                        Member since{" "}
                        {new Date(ambassador.joinedDate).toLocaleDateString(
                          "en-US",
                          { month: "short", year: "numeric" }
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/20 pt-4 text-[12px] text-white/75">
                  IqraPay Campus Ambassador
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
