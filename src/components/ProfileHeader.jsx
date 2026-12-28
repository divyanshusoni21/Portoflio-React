import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { HiChevronDown } from "react-icons/hi";
import { PROFILE } from "../data/portfolioData";
import SkillsPopover from "./SkillsPopover";

/**
 * Identity header card with avatar, location, inline skills summary, and skills popover trigger.
 */
export default function ProfileHeader({ titleAs: TitleTag = "h1" }) {
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!skillsOpen) return;

    const handlePointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setSkillsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSkillsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [skillsOpen]);

  return (
    <header
      ref={headerRef}
      className={`relative rounded-2xl bg-white border-[1.5px] border-[#1b3a4b] shadow-[3px_3px_0px_#1b3a4b] px-3 py-2 sm:px-5 sm:py-2.5 ${
        skillsOpen ? "z-50" : "z-10"
      }`}
    >
      <div className="flex flex-col items-stretch sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-2.5">
        {/* Left: Circular Photo + Name + Location */}
        <Link
          to="/"
          className="group flex items-center gap-3 min-w-0 no-underline rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b3a4b]/50"
          aria-label={`${PROFILE.name} — Go to Home`}
        >
          <div className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#1b3a4b]/35 group-hover:border-[#1b3a4b] transition-colors bg-[#1b3a4b] text-white flex items-center justify-center font-extrabold text-xs sm:text-sm">
            {!avatarFailed ? (
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                width="48"
                height="48"
                onError={() => setAvatarFailed(true)}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <span>DS</span>
            )}
          </div>

          <div className="min-w-0">
            <TitleTag className="text-base sm:text-xl font-extrabold tracking-tight leading-tight m-0 text-stone-900 group-hover:text-[#1b3a4b] transition-colors">
              {PROFILE.name}
            </TitleTag>
            <p className="text-[11px] sm:text-sm font-medium text-[#1b3a4b] m-0 mt-0.5">
              {PROFILE.location}
            </p>
          </div>
        </Link>

        {/* Right: Inline Skills + "See more" trigger */}
        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <div className="text-[10.5px] sm:text-[13px] leading-snug min-w-0">
            <span className="font-semibold text-stone-500">Skills : </span>
            <span className="font-mono font-medium text-[#1b3a4b] hidden sm:inline">
              {PROFILE.inlineSkills.join(" · ")}
            </span>
            <span className="font-mono font-medium text-[#1b3a4b] sm:hidden">
              {PROFILE.inlineSkills.join(", ")}
            </span>
          </div>

          <button
            type="button"
            aria-expanded={skillsOpen}
            onClick={() => setSkillsOpen((prev) => !prev)}
            className={`shrink-0 inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10.5px] sm:ml-1 sm:px-2.5 sm:py-1 sm:text-xs font-bold transition-colors cursor-pointer ${
              skillsOpen
                ? "bg-[#1b3a4b] text-white"
                : "bg-[#1b3a4b]/10 text-[#1b3a4b] hover:bg-[#1b3a4b]/20"
            }`}
          >
            <span>See more</span>
            <HiChevronDown
              size={13}
              className={`transition-transform duration-200 ${
                skillsOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {skillsOpen && <SkillsPopover onClose={() => setSkillsOpen(false)} />}
    </header>
  );
}
