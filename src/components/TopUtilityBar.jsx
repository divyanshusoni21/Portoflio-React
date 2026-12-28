import React, { useState, useEffect, useRef, forwardRef } from "react";
import { HiExternalLink, HiOutlineClipboardCopy, HiCheck } from "react-icons/hi";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { PROFILE } from "../data/portfolioData";

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: PROFILE.linkedinUrl, Icon: FaLinkedinIn },
  { label: "GitHub", href: PROFILE.githubUrl, Icon: FaGithub },
  { label: "Twitter", href: PROFILE.twitterUrl, Icon: FaTwitter },
];

/**
 * Sticky top utility bar with responsive 3-row mobile layout and single-row desktop layout.
 */
const TopUtilityBar = forwardRef(function TopUtilityBar(_props, ref) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopiedEmail(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div
      ref={ref}
      className="sticky top-0 z-40 bg-[#FAF8F5] pt-1.5 pb-1 -mt-1.5"
    >
      <div className="rounded-xl bg-white border-[1.5px] border-[#1b3a4b] text-stone-800 shadow-sm px-3 py-1.5 lg:px-4 lg:py-1.5">
        {/* Mobile Compact 3-Row Wireframe Layout */}
      <div className="space-y-1 lg:hidden">
        <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold tracking-tight text-center">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
          <span>{PROFILE.headline}</span>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <a
            href={PROFILE.phoneHref}
            className="font-mono text-[#1b3a4b] hover:text-[#122835] font-medium tracking-tight"
          >
            {PROFILE.phone}
          </a>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="inline-flex items-center justify-center text-[#1b3a4b] hover:text-[#122835] hover:opacity-75"
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <button
            type="button"
            onClick={copyEmail}
            title="Click to copy email"
            className="font-mono inline-flex items-center gap-1 font-medium truncate text-[#1b3a4b] hover:text-[#122835] cursor-pointer"
          >
            <span className="truncate">
              {copiedEmail ? "Copied email!" : PROFILE.email}
            </span>
            {copiedEmail ? (
              <HiCheck className="text-emerald-600 shrink-0" size={13} />
            ) : (
              <HiOutlineClipboardCopy size={12} className="opacity-75 shrink-0" />
            )}
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold shrink-0 bg-[#1b3a4b] text-white hover:bg-[#122835] transition-colors"
          >
            <span>Resume</span>
            <HiExternalLink size={11} />
          </a>
        </div>
      </div>

      {/* Desktop Single-Row Utility Bar (truly centered headline at xl+ without overlapping contact info at lg) */}
      <div className="hidden lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-4 xl:relative xl:flex xl:justify-between text-sm">
        <div className="font-mono flex items-center gap-2 text-sm whitespace-nowrap">
          <a
            href={PROFILE.phoneHref}
            className="text-[#1b3a4b] hover:text-[#122835] font-medium"
          >
            {PROFILE.phone}
          </a>
          <span className="text-stone-500">·</span>
          <button
            type="button"
            onClick={copyEmail}
            title="Click to copy email"
            className="inline-flex items-center gap-1.5 font-medium text-[#1b3a4b] hover:text-[#122835] cursor-pointer"
          >
            <span>{copiedEmail ? "Copied email!" : PROFILE.email}</span>
            {copiedEmail ? (
              <HiCheck className="text-emerald-600" size={16} />
            ) : (
              <HiOutlineClipboardCopy size={15} className="opacity-75" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 font-bold text-sm tracking-tight whitespace-nowrap lg:justify-self-center xl:absolute xl:left-1/2 xl:-translate-x-1/2">
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
          <span>{PROFILE.headline}</span>
        </div>

        <div className="flex items-center gap-3.5 text-sm font-semibold whitespace-nowrap">
          {SOCIAL_LINKS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="inline-flex items-center justify-center text-[#1b3a4b] hover:text-[#122835] transition-opacity hover:opacity-75"
            >
              <Icon size={16} />
            </a>
          ))}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-bold bg-[#1b3a4b] text-white hover:bg-[#122835] transition-colors"
          >
            <span>Resume</span>
            <HiExternalLink size={15} />
          </a>
        </div>
      </div>
      </div>
    </div>
  );
});

export default TopUtilityBar;
