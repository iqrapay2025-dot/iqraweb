import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import founderSilhouette from "../assets/founder-silhouette.jpg";
import sekinahPhoto from "../assets/ambassador-sekinah.jpeg";
import aki18Photo from "../assets/ambassador-aki18.jpeg";
import campus1Photo from "../assets/campus-photo-1.jpg";
import law19Photo from "../assets/951948440012770967.jpeg";
import sofiyyahPhoto from "../assets/sofiyyah.jpg";
import forestSisterPhoto from "../assets/download (5).jpeg";

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  location: string;
  description: string;
  image?: string;
}

interface TeamCarouselProps {
  teamMembers: TeamMember[];
  badge?: string;
  title?: string;
  subtitle?: string;
}

// Gender-matched local photos reused from the Campus Ambassadors page.
const TEAM_PHOTOS: Record<number, string> = {
  1: founderSilhouette, // Muhammad Jumah (Founder & CEO)
  2: sekinahPhoto,      // Fatiah Badmus (Co-Founder)
  3: aki18Photo,        // Yusuf Olosan (CTO)
  4: campus1Photo,      // Fasasi Zaynab Adeola (COO)
  5: law19Photo,        // Najeemdeen Zulqarnain (CSO)
  6: sofiyyahPhoto,     // Aderemi Fathia (CMO)
  7: forestSisterPhoto, // Sule Jamiu Fātimah (Design Lead)
};

export function TeamCarousel({
  teamMembers,
  badge = "OUR TEAM",
  title = "Meet Our Team",
  subtitle,
}: TeamCarouselProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * 284, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      {/* Top header row — outlined pill badge + heading left, solid circular arrows right */}
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full border border-border bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground/75 dark:bg-card">
            {badge}
          </span>
          <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-[40px]">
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
            aria-label="Previous team members"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#00796b] text-white transition-colors hover:bg-[#00695c] dark:bg-primary dark:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Next team members"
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
        {teamMembers.map((member) => {
          const isOpen = selectedId === member.id;
          const photo = member.image || TEAM_PHOTOS[member.id] || founderSilhouette;

          return (
            <div
              key={member.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedId(isOpen ? null : member.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId(isOpen ? null : member.id);
                }
              }}
              aria-expanded={isOpen}
              className="group relative h-[370px] w-[264px] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[22px] border border-border bg-[#ecebe7] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-card"
            >
              {/* Base portrait view */}
              <img
                src={photo}
                alt={member.name}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-black/85 via-black/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-center transition-opacity duration-200 group-hover:opacity-0">
                <h3 className="font-display text-[16px] font-semibold leading-snug text-white">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-[12px] text-white/80">
                  {member.role}
                </p>
              </div>

              {/* Hover / tap details overlay (solid brand teal) */}
              <div
                className={`absolute inset-0 flex flex-col justify-between bg-[#00796b] p-6 text-white transition-opacity duration-300 ${
                  isOpen
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                }`}
              >
                <div>
                  <h3 className="font-display text-[19px] font-semibold leading-snug text-white">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-[13px] font-medium text-white/80">
                    {member.role}
                  </p>
                  <p className="mt-5 line-clamp-[7] text-[13px] leading-[1.6] text-white/90">
                    {member.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 text-[12px] text-white/75">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{member.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href="https://www.linkedin.com/company/iqrapay"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} LinkedIn`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#00796b] transition-transform hover:scale-105"
                    >
                      <i className="fab fa-linkedin-in text-xs" aria-hidden="true" />
                    </a>
                    <a
                      href="https://x.com/iqra_pay"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} X / Twitter`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#00796b] transition-transform hover:scale-105"
                    >
                      <i className="fab fa-x-twitter text-xs" aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.instagram.com/iqra_pay/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} Instagram`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#00796b] transition-transform hover:scale-105"
                    >
                      <i className="fab fa-instagram text-xs" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
