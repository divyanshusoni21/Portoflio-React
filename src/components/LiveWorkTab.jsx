import React, { useState, useEffect, useRef, useId } from "react";
import { HiExternalLink, HiPlus } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import {
  PRIMARY_PROJECTS,
  YT_CLIPPER_MCP_PROJECT,
  MORE_PROJECTS,
  ALL_PROJECTS,
} from "../data/portfolioData";
import { handleTablistKeyDown } from "../utils/tablistKeyboard";
import ProjectMediaPreview from "./ProjectMediaPreview";

/**
 * Live Work showcase with paired Youtube Clipper + MCP tabs, desktop "+ See more" menu, and architecture overview.
 */
export default function LiveWorkTab({
  onEnlargeMedia,
  videosState,
  onRetryVideos,
}) {
  const uid = useId();
  const [activeProjectId, setActiveProjectId] = useState(PRIMARY_PROJECTS[0].id);
  const [moreProjectsOpen, setMoreProjectsOpen] = useState(false);
  const moreMenuRef = useRef(null);

  useEffect(() => {
    if (!moreProjectsOpen) return;

    const handlePointerDown = (e) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target)) {
        setMoreProjectsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMoreProjectsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreProjectsOpen]);

  const activeProject =
    ALL_PROJECTS.find((p) => p.id === activeProjectId) || PRIMARY_PROJECTS[0];
  const isSecondaryProjectSelected = MORE_PROJECTS.some(
    (p) => p.id === activeProject.id
  );

  // Keep selected secondary project visible in the tablist per accessibility guidance
  const baseProjectTabs = [
    PRIMARY_PROJECTS[0],
    YT_CLIPPER_MCP_PROJECT,
    PRIMARY_PROJECTS[1],
    PRIMARY_PROJECTS[2],
  ];
  const visibleProjectTabs = isSecondaryProjectSelected
    ? [...baseProjectTabs, activeProject]
    : baseProjectTabs;

  return (
    <div className="space-y-2.5 sm:space-y-4">
      {/* Secondary Project Sub-Tabs + Desktop "+ See more" Menu */}
      <div className="flex items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Featured live work projects"
          onKeyDown={(e) =>
            handleTablistKeyDown(
              e,
              visibleProjectTabs,
              activeProject.id,
              setActiveProjectId
            )
          }
          className="portfolio-tab-scroller flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-0.5"
        >
          {visibleProjectTabs.map((proj) => {
            const selected = activeProject.id === proj.id;
            const isYtClipper = proj.id === PRIMARY_PROJECTS[0].id;
            const isMcpCompanion = proj.id === YT_CLIPPER_MCP_PROJECT.id;

            const btnSizeClass = isMcpCompanion
              ? "px-1.5 py-0.5 text-[10px] sm:px-2 sm:py-0.5 sm:text-[10.5px] leading-tight"
              : "px-2.5 py-1 text-[11px] sm:px-3 sm:py-1.5 sm:text-xs";

            return (
              <React.Fragment key={proj.id}>
                {isMcpCompanion && (
                  <span
                    aria-hidden="true"
                    className="flex-none -ml-0.5 mr-0.5 text-[11px] sm:text-xs font-bold select-none text-[#1b3a4b]"
                  >
                    +
                  </span>
                )}
                <button
                  id={`${uid}-proj-tab-${proj.id}`}
                  data-tab-id={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveProjectId(proj.id)}
                  className={`portfolio-tab relative flex-none rounded-lg border-[1.5px] ${btnSizeClass} font-semibold transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#1b3a4b] text-white border-[#1b3a4b] after:border-white"
                      : "bg-white text-[#1b3a4b] border-[#1b3a4b]/50 hover:bg-[#1b3a4b]/10 hover:border-[#1b3a4b]"
                  } ${isYtClipper ? "-mr-0.5" : ""} ${
                    isMcpCompanion ? "mr-2 sm:mr-3" : ""
                  }`}
                >
                  {proj.shortLabel}
                </button>
                {isMcpCompanion && (
                  <span
                    aria-hidden="true"
                    className="flex-none h-4 w-px bg-[#1b3a4b]/25 mr-1.5 sm:mr-2.5"
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Desktop "+ See more" placed OUTSIDE tablist per ARIA tablist spec; hidden on mobile */}
        <div ref={moreMenuRef} className="hidden sm:block relative shrink-0">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={moreProjectsOpen}
            onClick={() => setMoreProjectsOpen((p) => !p)}
            className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-[#1b3a4b]/50 bg-white text-[#1b3a4b] hover:bg-[#1b3a4b]/10 hover:border-[#1b3a4b] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
          >
            <HiPlus size={12} />
            <span>See more</span>
          </button>

          {moreProjectsOpen && (
            <div
              role="menu"
              aria-label="Additional production projects"
              className="absolute right-0 top-[calc(100%+0.4rem)] z-30 w-72 rounded-xl p-1.5 bg-white border-[1.5px] border-[#1b3a4b] shadow-[4px_4px_0px_#1b3a4b] text-stone-900"
            >
              <div className="font-mono px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-500">
                Also Shipped in Production
              </div>
              {MORE_PROJECTS.map((proj) => {
                const isSelected = activeProject.id === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setActiveProjectId(proj.id);
                      setMoreProjectsOpen(false);
                    }}
                    className={`w-full rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#1b3a4b] text-white"
                        : "hover:bg-[#1b3a4b]/10"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{proj.name}</span>
                      <span className="text-[10px] opacity-75">
                        {proj.contextLabel}
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 text-[11px] line-clamp-1 m-0 ${
                        isSelected ? "text-stone-200" : "text-stone-500"
                      }`}
                    >
                      {proj.hook}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Project Detail Body */}
      <div
        role="region"
        aria-label={`${activeProject.name} overview`}
        className="pt-2.5 sm:pt-5 space-y-2.5 sm:space-y-4"
      >
        <div className="grid items-start grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Image/Video Preview */}
          <div className="lg:col-span-5">
            <ProjectMediaPreview
              media={activeProject.media}
              projectName={activeProject.name}
              onEnlarge={onEnlargeMedia}
              videosState={videosState}
              onRetryVideos={onRetryVideos}
            />
          </div>

          {/* Right Column: Hook + Links/Badge + Stack Strip + Conditional System Architecture + Highlights */}
          <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-2.5">
              <p className="text-xs sm:text-[15px] leading-snug font-semibold m-0 text-[#1b3a4b] max-w-md">
                {activeProject.hook}
              </p>

              <div className="flex flex-wrap items-center justify-between sm:flex-col sm:items-end gap-1.5 shrink-0">
                <div className="flex items-center gap-2.5 text-[11px] sm:text-xs font-bold">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#1b3a4b] hover:text-[#122835]"
                    >
                      <span>Live</span>
                      <HiExternalLink size={12} />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#1b3a4b] hover:text-[#122835]"
                    >
                      <FaGithub size={12} />
                      <span>Code</span>
                      <HiExternalLink size={12} />
                    </a>
                  )}
                  {!activeProject.githubUrl && !activeProject.liveUrl && (
                    <span className="font-mono text-[10.5px] sm:text-[11px] text-stone-500">
                      Internal Client System
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] sm:px-2 sm:text-[11px] font-bold bg-[#1b3a4b]/10 text-[#1b3a4b] border-[#1b3a4b]/30">
                  {activeProject.contextLabel}
                </span>
              </div>
            </div>

            {/* Tech Stack Highlight Strip */}
            <div className="font-mono rounded-lg px-2.5 py-1 text-[10.5px] sm:px-3 sm:py-1.5 sm:text-xs font-medium leading-relaxed bg-[#1b3a4b]/10 border border-[#1b3a4b]/25 text-[#1b3a4b]">
              {activeProject.stack.join(", ")}
            </div>

            {/* System Architecture Box (hidden when empty) */}
            {activeProject.architectureFlow?.length > 0 && (
              <div className="rounded-xl p-2.5 sm:p-3.5 bg-[#F4F7F8] border border-[#1b3a4b]/25">
                <div className="font-mono mb-1.5 sm:mb-2 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-stone-500">
                  System Architecture
                </div>
                <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
                  {activeProject.architectureFlow.map((node, i) => (
                    <React.Fragment key={node}>
                      <span className="font-mono rounded-md px-1.5 py-0.5 text-[10px] sm:px-2 sm:py-1 sm:text-[11px] font-medium bg-white border border-[#1b3a4b]/30 text-stone-900">
                        {node}
                      </span>
                      {i < activeProject.architectureFlow.length - 1 && (
                        <span className="text-[10px] sm:text-xs font-bold text-[#1b3a4b]">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {/* Project Highlights */}
            <ul className="space-y-1.5 pt-1 m-0 list-none p-0">
              {activeProject.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-[11.5px] sm:text-[13.5px] leading-relaxed text-stone-800"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1b3a4b]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
