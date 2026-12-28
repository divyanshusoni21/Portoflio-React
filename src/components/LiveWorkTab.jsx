import React, { useMemo } from "react";
import { HiExternalLink } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import {
  PRIMARY_PROJECTS,
  YT_CLIPPER_MCP_PROJECT,
} from "../data/portfolioData";
import ProjectMediaPreview from "./ProjectMediaPreview";

function ProjectCard({ project, onEnlargeMedia, videosState, onRetryVideos }) {
  return (
    <article
      id={`project-${project.id}`}
      tabIndex={-1}
      aria-labelledby={`project-title-${project.id}`}
      className="focus:outline-none"
    >
      {/* Project Heading Row */}
      <div className="mb-2 sm:mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <h3
            id={`project-title-${project.id}`}
            className="text-sm sm:text-lg font-extrabold tracking-tight text-stone-900 m-0"
          >
            {project.name}
          </h3>
          <span className="inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] sm:px-2 sm:text-[11px] font-bold bg-[#1b3a4b]/10 text-[#1b3a4b] border-[#1b3a4b]/30">
            {project.contextLabel}
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold shrink-0">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#1b3a4b] hover:text-[#122835]"
            >
              <span>Live</span>
              <HiExternalLink size={12} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#1b3a4b] hover:text-[#122835]"
            >
              <FaGithub size={12} />
              <span>Code</span>
              <HiExternalLink size={12} />
            </a>
          )}
          {!project.githubUrl && !project.liveUrl && (
            <span className="font-mono text-[10.5px] sm:text-[11px] text-stone-500 font-medium">
              Internal Client System
            </span>
          )}
        </div>
      </div>

      <div className="grid items-start grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Left Column: Image/Video Preview */}
        <div className="lg:col-span-5">
          <ProjectMediaPreview
            media={project.media}
            projectName={project.name}
            onEnlarge={onEnlargeMedia}
            videosState={videosState}
            onRetryVideos={onRetryVideos}
          />
        </div>

        {/* Right Column: Hook + Stack Strip + Conditional System Architecture + Highlights */}
        <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
          <p className="text-xs sm:text-[15px] leading-snug font-semibold m-0 text-[#1b3a4b]">
            {project.hook}
          </p>

          {/* Tech Stack Highlight Strip */}
          <div className="font-mono rounded-lg px-2.5 py-1 text-[10.5px] sm:px-3 sm:py-1.5 sm:text-xs font-medium leading-relaxed bg-[#1b3a4b]/10 border border-[#1b3a4b]/25 text-[#1b3a4b]">
            {project.stack.join(", ")}
          </div>

          {/* System Architecture Box (hidden when empty) */}
          {project.architectureFlow?.length > 0 && (
            <div className="rounded-xl p-2.5 sm:p-3.5 bg-[#F4F7F8] border border-[#1b3a4b]/25">
              <div className="font-mono mb-1.5 sm:mb-2 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-stone-500">
                System Architecture
              </div>
              <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
                {project.architectureFlow.map((node, i) => (
                  <React.Fragment key={node}>
                    <span className="font-mono rounded-md px-1.5 py-0.5 text-[10px] sm:px-2 sm:py-1 sm:text-[11px] font-medium bg-white border border-[#1b3a4b]/30 text-stone-900">
                      {node}
                    </span>
                    {i < project.architectureFlow.length - 1 && (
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
          <ul className="space-y-1.5 pt-0.5 m-0 list-none p-0">
            {project.highlights.map((item, idx) => (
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
    </article>
  );
}

/**
 * Vertically stacked featured live work projects.
 * Navigation tabs live in PortfolioPage's unified sticky header.
 */
export default function LiveWorkTab({
  onEnlargeMedia,
  videosState,
  onRetryVideos,
}) {
  const featuredProjects = useMemo(
    () => [
      PRIMARY_PROJECTS[0],
      YT_CLIPPER_MCP_PROJECT,
      PRIMARY_PROJECTS[1],
      PRIMARY_PROJECTS[2],
    ],
    []
  );

  return (
    <div className="space-y-5 sm:space-y-6">
      {featuredProjects.map((project, index) => (
        <div
          key={project.id}
          className={index > 0 ? "border-t border-[#1b3a4b]/15 pt-4 sm:pt-5" : ""}
        >
          <ProjectCard
            project={project}
            onEnlargeMedia={onEnlargeMedia}
            videosState={videosState}
            onRetryVideos={onRetryVideos}
          />
        </div>
      ))}
    </div>
  );
}
