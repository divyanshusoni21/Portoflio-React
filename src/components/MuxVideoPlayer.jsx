import React, { useState, useEffect, useRef } from "react";
import {
  HiOutlineExclamationCircle,
  HiOutlineRefresh,
  HiOutlineVideoCamera,
} from "react-icons/hi";

/**
 * Build the public Mux player iframe URL from a playback ID.
 */
export function buildMuxPlayerUrl(playbackId) {
  if (!playbackId || typeof playbackId !== "string") return null;
  const cleaned = playbackId.trim();
  return cleaned ? `https://player.mux.com/${encodeURIComponent(cleaned)}` : null;
}

/**
 * Renders a Mux iframe player using a playback ID fetched from the backend by slug,
 * with lazy IntersectionObserver mounting plus loading, error (+ retry), and unavailable states.
 */
export default function MuxVideoPlayer({
  videoSlug,
  title,
  aspectRatio = "16/9",
  videosState,
  onRetry,
  loadingAttr = "lazy",
  lazyMount = true,
}) {
  const containerRef = useRef(null);
  const [shouldMount, setShouldMount] = useState(
    () => !lazyMount || typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    if (shouldMount || !lazyMount) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount, lazyMount]);

  const playbackId = videoSlug ? videosState?.bySlug?.[videoSlug] : null;
  const muxUrl = buildMuxPlayerUrl(playbackId);

  if (!shouldMount) {
    return (
      <div
        ref={containerRef}
        style={{ aspectRatio }}
        className="w-full bg-stone-950 flex items-center justify-center text-xs font-mono text-stone-400"
      >
        <span className="inline-flex items-center gap-1.5">
          <HiOutlineVideoCamera size={16} />
          <span>Video preview</span>
        </span>
      </div>
    );
  }

  if (videosState?.loading) {
    return (
      <div
        role="status"
        aria-label={`Loading ${title || "video"}`}
        style={{ aspectRatio }}
        className="w-full bg-stone-900/90 animate-pulse flex items-center justify-center text-xs font-mono text-stone-300"
      >
        Loading video…
      </div>
    );
  }

  if (videosState?.error) {
    return (
      <div
        style={{ aspectRatio }}
        className="w-full bg-stone-950 text-stone-100 flex flex-col items-center justify-center p-4 text-center gap-2.5"
      >
        <HiOutlineExclamationCircle size={22} className="text-red-400" />
        <div className="space-y-0.5">
          <p className="text-xs sm:text-sm font-bold m-0">
            Could not load video
          </p>
          <p className="text-[11px] text-stone-400 m-0">{videosState.error}</p>
        </div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1b3a4b] hover:bg-[#122835] px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
          >
            <HiOutlineRefresh size={13} />
            <span>Retry</span>
          </button>
        )}
      </div>
    );
  }

  if (!muxUrl) {
    return (
      <div
        style={{ aspectRatio }}
        className="w-full bg-stone-950 text-stone-300 flex flex-col items-center justify-center p-4 text-center gap-1.5"
      >
        <HiOutlineVideoCamera size={22} className="text-stone-400" />
        <p className="text-xs sm:text-sm font-semibold m-0">
          Video unavailable
        </p>
      </div>
    );
  }

  return (
    <div
      style={{ aspectRatio }}
      className="relative w-full bg-black"
    >
      <iframe
        key={muxUrl}
        src={muxUrl}
        title={title}
        loading={lazyMount ? undefined : loadingAttr}
        className="absolute inset-0 h-full w-full border-0 block"
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
        allowFullScreen
      />
    </div>
  );
}
