import React, { useState, useEffect } from "react";
import {
  HiChevronLeft,
  HiChevronRight,
  HiOutlineArrowsExpand,
} from "react-icons/hi";
import MuxVideoPlayer from "./MuxVideoPlayer";

/**
 * Media preview supporting Mux iframes, HTML5 videos, and screenshot carousels with a bottom Enlarge bar.
 */
export default function ProjectMediaPreview({
  media,
  projectName,
  onEnlarge,
  videosState,
  onRetryVideos,
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [projectName]);

  const total = media?.length || 0;
  if (!total) return null;

  const activeMedia = media[idx] || media[0];
  const isIframe = activeMedia.type === "iframe";
  const isVideo = activeMedia.type === "video";
  const showEnlarge = Boolean(onEnlarge && !isIframe && !isVideo);
  const showControlsBar = total > 1 || showEnlarge;

  return (
    <div className="space-y-2">
      <div
        className={`group relative overflow-hidden rounded-xl border border-[#1b3a4b]/25 ${
          isIframe ? "bg-black" : "aspect-[16/10] bg-[#F4F7F8]"
        }`}
      >
        {isIframe ? (
          activeMedia.videoSlug ? (
            <MuxVideoPlayer
              videoSlug={activeMedia.videoSlug}
              title={activeMedia.alt || projectName}
              aspectRatio={activeMedia.aspectRatio || "937/652"}
              videosState={videosState}
              onRetry={onRetryVideos}
            />
          ) : (
            <div
              style={{ aspectRatio: activeMedia.aspectRatio || "937/652" }}
              className="relative w-full bg-black"
            >
              <iframe
                src={activeMedia.src}
                title={activeMedia.alt || projectName}
                className="absolute inset-0 h-full w-full border-0 block"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                allowFullScreen
              />
            </div>
          )
        ) : activeMedia.type === "video" ? (
          <video
            src={activeMedia.src}
            poster={activeMedia.poster}
            controls
            playsInline
            className="h-full w-full object-contain bg-stone-950"
          />
        ) : (
          <button
            type="button"
            onClick={() => onEnlarge?.(media, idx, projectName)}
            aria-label={`Enlarge ${projectName} preview`}
            className="block h-full w-full cursor-zoom-in overflow-hidden text-left"
          >
            <img
              src={activeMedia.src}
              alt={activeMedia.alt || projectName}
              width="800"
              height="500"
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </button>
        )}
      </div>

      {showControlsBar && (
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="flex items-center gap-1.5">
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setIdx((p) => (p - 1 + total) % total)}
                  aria-label="Previous preview"
                  className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg border border-[#1b3a4b]/50 bg-white text-[#1b3a4b] hover:bg-[#1b3a4b]/10 hover:border-[#1b3a4b] transition-colors cursor-pointer"
                >
                  <HiChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((p) => (p + 1) % total)}
                  aria-label="Next preview"
                  className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg border border-[#1b3a4b]/50 bg-white text-[#1b3a4b] hover:bg-[#1b3a4b]/10 hover:border-[#1b3a4b] transition-colors cursor-pointer"
                >
                  <HiChevronRight size={15} />
                </button>

                <div className="ml-1 flex items-center gap-1">
                  {media.map((item, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={
                        item.type === "iframe"
                          ? "Demo Video"
                          : `Screenshot ${i + 1}`
                      }
                      onClick={() => setIdx(i)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === idx
                          ? "w-5 bg-[#1b3a4b]"
                          : "w-2 bg-stone-300 hover:bg-stone-400"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono ml-1 text-[10px] sm:text-[11px] font-medium text-stone-500">
                  {isIframe || isVideo ? "Video" : `${idx + 1}/${total}`}
                </span>
              </>
            )}
          </div>

          {showEnlarge && (
            <button
              type="button"
              onClick={() => onEnlarge(media, idx, projectName)}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] sm:px-2.5 sm:py-1 sm:text-xs font-semibold shadow-sm transition-colors cursor-pointer bg-[#1b3a4b] text-white hover:bg-[#122835]"
            >
              <HiOutlineArrowsExpand size={13} />
              <span>Enlarge</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
