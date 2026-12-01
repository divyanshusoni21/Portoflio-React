import React, { useState } from "react";
import { HiExternalLink } from "react-icons/hi";
import { JOURNEY_ITEMS } from "../data/portfolioData";
import { handleTablistKeyDown } from "../utils/tablistKeyboard";

/**
 * Career progression tab panel switching between DailyStockHunt Contract and Relish Development Solutions.
 */
export default function JourneyTab() {
  const [activeJourneyId, setActiveJourneyId] = useState(JOURNEY_ITEMS[0].id);

  const activeJourney =
    JOURNEY_ITEMS.find((j) => j.id === activeJourneyId) || JOURNEY_ITEMS[0];

  return (
    <div className="space-y-4">
      {/* Company Sub-Tabs */}
      <div
        role="tablist"
        aria-label="Work experience roles"
        onKeyDown={(e) =>
          handleTablistKeyDown(
            e,
            JOURNEY_ITEMS,
            activeJourney.id,
            setActiveJourneyId
          )
        }
        className="portfolio-tab-scroller flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-0.5"
      >
        {JOURNEY_ITEMS.map((exp) => {
          const selected = activeJourney.id === exp.id;
          return (
            <button
              key={exp.id}
              data-tab-id={exp.id}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveJourneyId(exp.id)}
              className={`portfolio-tab relative flex-none rounded-lg border-[1.5px] px-2.5 py-1 text-[11px] sm:px-3.5 sm:py-2 sm:text-sm font-semibold transition-colors cursor-pointer ${
                selected
                  ? "bg-[#1b3a4b] text-white border-[#1b3a4b] after:border-white"
                  : "bg-white text-[#1b3a4b] border-[#1b3a4b]/50 hover:bg-[#1b3a4b]/10 hover:border-[#1b3a4b]"
              }`}
            >
              {exp.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Selected Role Details */}
      <div className="rounded-xl p-3 sm:p-5 space-y-2.5 sm:space-y-3.5 bg-[#F4F7F8] border border-[#1b3a4b]/25">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-mono text-[11px] sm:text-sm font-bold text-[#1b3a4b]">
              {activeJourney.period}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] sm:px-2.5 sm:text-xs font-bold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {activeJourney.availabilityBadge}
            </span>
          </div>

          <span className="text-[10.5px] sm:text-xs text-stone-500">
            {activeJourney.locationMeta}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm sm:text-lg font-extrabold m-0 text-stone-900">
            {activeJourney.role} ·{" "}
            <span className="text-[#1b3a4b]">{activeJourney.company}</span>
          </h2>
          {activeJourney.companyUrl && (
            <a
              href={activeJourney.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#1b3a4b] hover:text-[#122835]"
            >
              <span>{activeJourney.companyUrlLabel || "Live Product"}</span>
              <HiExternalLink size={12} />
            </a>
          )}
        </div>

        <ul className="space-y-1.5 sm:space-y-2 m-0 list-none p-0">
          {activeJourney.highlights.map((bullet, i) => (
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
          {activeJourney.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono rounded-md px-2 py-0.5 text-[10px] sm:text-[11px] bg-white border border-[#1b3a4b]/30 text-stone-900"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
