import React, { useEffect, useRef, useId } from "react";
import { HiChevronLeft, HiChevronRight, HiX } from "react-icons/hi";

/**
 * Native <dialog closedby="any"> media lightbox with keyboard navigation and light-dismiss fallback.
 */
export default function MediaLightboxDialog({ lightbox, onClose, onStep }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightbox) {
      if (typeof dialog.showModal === "function" && !dialog.open) {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    } else if (dialog.open || dialog.hasAttribute("open")) {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }
  }, [lightbox]);

  // Fallback for browsers where <dialog closedby="any"> is not supported yet
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !lightbox) return;
    if (
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype
    ) {
      return;
    }

    const handleBackdropClick = (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close?.();
        onClose();
      }
    };

    dialog.addEventListener("click", handleBackdropClick);
    return () => dialog.removeEventListener("click", handleBackdropClick);
  }, [lightbox, onClose]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "ArrowRight") onStep(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, onStep]);

  const media = lightbox?.media || [];
  const index = lightbox?.index || 0;
  const current = media[index];
  const total = media.length;

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby={titleId}
      onClose={onClose}
      className="portfolio-lightbox-dialog m-auto w-[min(94vw,64rem)] rounded-2xl border-[1.5px] border-[#1b3a4b] bg-stone-950 p-0 text-white shadow-2xl"
    >
      {current && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-stone-800 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3">
              <h1 id={titleId} className="text-sm sm:text-base font-bold text-white m-0">
                {lightbox.title}
              </h1>
              {total > 1 && (
                <span className="font-mono rounded-full bg-[#1b3a4b] px-2.5 py-0.5 text-xs font-semibold text-white">
                  {index + 1} / {total}
                </span>
              )}
            </div>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1b3a4b] transition-colors cursor-pointer"
              >
                <span>Close</span>
                <HiX size={15} />
              </button>
            </form>
          </div>

          <div className="relative flex items-center justify-center bg-stone-950 p-3 sm:p-6">
            {current.type === "iframe" ? (
              <div className="w-full max-w-4xl">
                <iframe
                  src={current.src}
                  title={current.alt || lightbox.title}
                  style={{
                    width: "100%",
                    border: "none",
                    aspectRatio: current.aspectRatio || "937/652",
                  }}
                  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                  allowFullScreen
                  className="rounded-lg"
                />
              </div>
            ) : current.type === "video" ? (
              <video
                src={current.src}
                poster={current.poster}
                controls
                playsInline
                className="max-h-[76vh] w-full max-w-4xl rounded-lg object-contain bg-stone-950"
              />
            ) : (
              <img
                src={current.src}
                alt={current.alt || lightbox.title}
                className="max-h-[76vh] w-auto max-w-full rounded-lg object-contain"
              />
            )}

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-stone-700 bg-stone-900/90 text-white hover:bg-[#1b3a4b] transition-colors cursor-pointer"
                >
                  <HiChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => onStep(1)}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-stone-700 bg-stone-900/90 text-white hover:bg-[#1b3a4b] transition-colors cursor-pointer"
                >
                  <HiChevronRight size={20} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
