import React, { useState, useEffect, useId } from "react";
import { HiOutlineVideoCamera } from "react-icons/hi";
import { ON_CAMERA_VIDEOS } from "../data/portfolioData";
import { handleTablistKeyDown } from "../utils/tablistKeyboard";

function findVideoBySlug(slug) {
  if (!slug) return null;
  const normalized = slug.toLowerCase().replace(/-/g, "_");
  return (
    ON_CAMERA_VIDEOS.find(
      (v) => v.id.toLowerCase().replace(/-/g, "_") === normalized
    ) || null
  );
}

/**
 * On camera tab panel showcasing personal videos (intro, interviews, project walkthroughs)
 * with topic sub-tabs and URL-synced video selection.
 */
export default function OnCameraTab({
  isActive = true,
  selectedVideoSlug = null,
  onSelectVideo,
}) {
  const uid = useId();
  const [activeVideoId, setActiveVideoId] = useState(
    () => findVideoBySlug(selectedVideoSlug)?.id || ON_CAMERA_VIDEOS[0]?.id || ""
  );

  useEffect(() => {
    const matched = findVideoBySlug(selectedVideoSlug);
    if (matched) {
      setActiveVideoId(matched.id);
    } else if (selectedVideoSlug === null && ON_CAMERA_VIDEOS[0]?.id) {
      setActiveVideoId((prev) => prev || ON_CAMERA_VIDEOS[0].id);
    }
  }, [selectedVideoSlug]);

  const handleSelectVideo = (videoId) => {
    setActiveVideoId(videoId);
    onSelectVideo?.(videoId);
  };

  if (!ON_CAMERA_VIDEOS.length) {
    return (
      <div className="rounded-xl bg-[#F4F7F8] border border-[#1b3a4b]/25 p-8 text-center space-y-2">
        <h2 className="text-sm sm:text-base font-extrabold text-stone-900 m-0">
          No videos yet
        </h2>
        <p className="text-xs text-stone-600 m-0">
          Check back soon for intros, interviews, and project walkthroughs.
        </p>
      </div>
    );
  }

  const activeVideo =
    ON_CAMERA_VIDEOS.find((v) => v.id === activeVideoId) || ON_CAMERA_VIDEOS[0];

  return (
    <div className="space-y-2.5 sm:space-y-4">
      {/* Topic Sub-Tabs */}
      <div
        role="tablist"
        aria-label="On camera videos"
        onKeyDown={(e) =>
          handleTablistKeyDown(
            e,
            ON_CAMERA_VIDEOS,
            activeVideo.id,
            handleSelectVideo
          )
        }
        className="portfolio-tab-scroller flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-0.5"
      >
        {ON_CAMERA_VIDEOS.map((video) => {
          const selected = activeVideo.id === video.id;
          return (
            <button
              key={video.id}
              id={`${uid}-video-tab-${video.id}`}
              data-tab-id={video.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${uid}-video-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => handleSelectVideo(video.id)}
              className={`portfolio-tab relative flex-none rounded-lg border-[1.5px] px-2.5 py-1 text-[11px] sm:px-3.5 sm:py-1.5 sm:text-xs font-semibold transition-colors cursor-pointer ${
                selected
                  ? "bg-[#1b3a4b] text-white border-[#1b3a4b] after:border-white"
                  : "bg-white text-[#1b3a4b] border-[#1b3a4b]/50 hover:bg-[#1b3a4b]/10 hover:border-[#1b3a4b]"
              }`}
            >
              {video.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Active Video Panel */}
      <div
        id={`${uid}-video-panel`}
        role="tabpanel"
        aria-labelledby={`${uid}-video-tab-${activeVideo.id}`}
        className="rounded-xl p-3 sm:p-5 bg-[#F4F7F8] border border-[#1b3a4b]/25"
      >
        <div className="grid items-start grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Embedded Video Player */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[#1b3a4b]/25 bg-black">
              {isActive ? (
                <iframe
                  key={activeVideo.id}
                  src={activeVideo.src}
                  title={activeVideo.title}
                  loading="lazy"
                  style={{
                    width: "100%",
                    border: "none",
                    aspectRatio: activeVideo.aspectRatio || "3/2",
                    display: "block",
                  }}
                  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                  allowFullScreen
                />
              ) : (
                <div
                  style={{ aspectRatio: activeVideo.aspectRatio || "3/2" }}
                  className="w-full bg-stone-950"
                />
              )}
            </div>
          </div>

          {/* Right Column: Video Details */}
          <div className="lg:col-span-5 space-y-2.5 sm:space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] sm:text-[11px] font-bold bg-[#1b3a4b]/10 text-[#1b3a4b] border-[#1b3a4b]/30">
                <HiOutlineVideoCamera size={12} />
                <span>{activeVideo.category}</span>
              </span>
            </div>

            <h2 className="text-sm sm:text-lg font-extrabold leading-snug text-stone-900 m-0">
              {activeVideo.title}
            </h2>

            {activeVideo.description && (
              <p className="text-xs sm:text-sm leading-relaxed text-stone-700 m-0">
                {activeVideo.description}
              </p>
            )}

            {activeVideo.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeVideo.tags.map((tag) => (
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
      </div>
    </div>
  );
}
