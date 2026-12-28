import React from "react";
import { HiExternalLink } from "react-icons/hi";
import { JOURNEY_ITEMS } from "../data/portfolioData";

/**
 * Vertically stacked career progression cards.
 * Navigation tabs live in PortfolioPage's unified sticky header.
 */
export default function JourneyTab() {
  return (
    <div className="space-y-3 sm:space-y-4">
      {JOURNEY_ITEMS.map((exp) => (
        <article
          key={exp.id}
          id={`journey-${exp.id}`}
          tabIndex={-1}
          className="rounded-xl p-3 sm:p-5 space-y-2.5 sm:space-y-3.5 bg-[#F4F7F8] border border-[#1b3a4b]/25 focus:outline-none"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono text-[11px] sm:text-sm font-bold text-[#1b3a4b]">
                {exp.period}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] sm:px-2.5 sm:text-xs font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {exp.availabilityBadge}
              </span>
            </div>

            <span className="text-[10.5px] sm:text-xs text-stone-500">
              {exp.locationMeta}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm sm:text-lg font-extrabold m-0 text-stone-900">
              {exp.role} ·{" "}
              <span className="text-[#1b3a4b]">{exp.company}</span>
            </h3>
            {exp.companyUrl && (
              <a
                href={exp.companyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#1b3a4b] hover:text-[#122835]"
              >
                <span>{exp.companyUrlLabel || "Live Product"}</span>
                <HiExternalLink size={12} />
              </a>
            )}
          </div>

          <ul className="space-y-1.5 sm:space-y-2 m-0 list-none p-0">
            {exp.highlights.map((bullet, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-[11.5px] sm:text-sm leading-relaxed text-stone-800"
              >
                <span className="mt-1.5 sm:mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1b3a4b]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {exp.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono rounded-md px-2 py-0.5 text-[10px] sm:text-[11px] bg-white border border-[#1b3a4b]/30 text-stone-900"
              >
                {tech}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
