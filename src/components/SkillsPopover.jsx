import React from "react";
import { HiX } from "react-icons/hi";
import { SKILL_GROUPS } from "../data/portfolioData";

/**
 * Anchored overlay displaying the categorized technical skills matrix with highlighted recent additions.
 */
export default function SkillsPopover({ onClose }) {
  return (
    <div
      role="region"
      aria-label="Technical skills matrix"
      className="absolute left-0 right-0 top-[calc(100%+0.45rem)] z-30 rounded-2xl p-4 sm:p-5 bg-white border-[1.5px] border-[#1b3a4b] shadow-[4px_4px_0px_#1b3a4b] text-stone-900"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          <span className="text-xs font-semibold text-amber-800">
            Recently Added
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close skills panel"
          className="rounded-md p-1 text-stone-500 hover:opacity-80 cursor-pointer"
        >
          <HiX size={16} />
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.label}
            className="rounded-xl p-3 bg-[#F4F7F8] border border-[#1b3a4b]/25 space-y-1.5"
          >
            <div className="text-xs font-bold">{group.label}</div>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((skill) => {
                const isRecent = skill === "MCP";
                return (
                  <span
                    key={skill}
                    className={`font-mono rounded-md px-2 py-0.5 text-[11px] inline-flex items-center gap-1.5 ${
                      isRecent
                        ? "bg-amber-100 border border-amber-400 text-amber-950 font-semibold"
                        : "bg-white border border-[#1b3a4b]/30 text-stone-900"
                    }`}
                  >
                    {isRecent && (
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    )}
                    <span>{skill}</span>
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
