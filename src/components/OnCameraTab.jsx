import React from "react";
import { HiOutlineVideoCamera } from "react-icons/hi";
import { ON_CAMERA_VIDEOS } from "../data/portfolioData";
import MuxVideoPlayer from "./MuxVideoPlayer";

/**
 * Vertically stacked personal videos with lazy-mounted Mux players.
 * Navigation tabs live in PortfolioPage's unified sticky header.
 */
export default function OnCameraTab({ videosState, onRetryVideos }) {
  if (!ON_CAMERA_VIDEOS.length) {
    return (
      <div className="rounded-xl bg-[#F4F7F8] border border-[#1b3a4b]/25 p-8 text-center space-y-2">
        <h3 className="text-sm sm:text-base font-extrabold text-stone-900 m-0">
          No videos yet
        </h3>
        <p className="text-xs text-stone-600 m-0">
          Check back soon for intros, interviews, and project walkthroughs.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      {ON_CAMERA_VIDEOS.map((video) => (
        <article
          key={video.id}
          id={`video-${video.id}`}
          tabIndex={-1}
          className="rounded-xl p-3 sm:p-5 bg-[#F4F7F8] border border-[#1b3a4b]/25 focus:outline-none"
        >
          <div className="grid items-start grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Left Column: Embedded Video Player */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#1b3a4b]/25 bg-black">
                <MuxVideoPlayer
                  videoSlug={video.videoSlug || video.id}
                  title={video.title}
                  aspectRatio={video.aspectRatio || "3/2"}
                  videosState={videosState}
                  onRetry={onRetryVideos}
                  loadingAttr="lazy"
                  lazyMount
                />
              </div>
            </div>

            {/* Right Column: Video Details */}
            <div className="lg:col-span-5 space-y-2.5 sm:space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] sm:text-[11px] font-bold bg-[#1b3a4b]/10 text-[#1b3a4b] border-[#1b3a4b]/30">
                  <HiOutlineVideoCamera size={12} />
                  <span>{video.category}</span>
                </span>
              </div>

              <h3 className="text-sm sm:text-lg font-extrabold leading-snug text-stone-900 m-0">
                {video.title}
              </h3>

              {video.description && (
                <p className="text-xs sm:text-sm leading-relaxed text-stone-700 m-0">
                  {video.description}
                </p>
              )}

              {video.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {video.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono rounded-md px-2 py-0.5 text-[10px] sm:text-[11px] bg-white border border-[#1b3a4b]/30 text-stone-900"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
