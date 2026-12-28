import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  PRIMARY_PROJECTS,
  YT_CLIPPER_MCP_PROJECT,
  JOURNEY_ITEMS,
  ON_CAMERA_VIDEOS,
} from "../data/portfolioData";
import {
  useUnifiedScrollSpy,
  scrollActiveNavLinkIntoView,
  scrollElementBelowStickyHeader,
} from "../utils/useScrollSpy";
import { getApiBaseUrl } from "./Blogs";
import TopUtilityBar from "./TopUtilityBar";
import ProfileHeader from "./ProfileHeader";
import LiveWorkTab from "./LiveWorkTab";
import JourneyTab from "./JourneyTab";
import BlogsTab from "./BlogsTab";
import OnCameraTab from "./OnCameraTab";
import MediaLightboxDialog from "./MediaLightboxDialog";

/**
 * Scrollable single-page portfolio view with a unified sticky primary + sub-tab
 * navigation header, exact click-scroll positioning, and single-line scroll-spy.
 */
export default function PortfolioPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { videoSlug } = useParams();
  const isBlogsRoute =
    location.pathname === "/blogs" || location.pathname === "/blogs/";
  const isOnCameraRoute =
    location.pathname === "/on-camera" ||
    location.pathname.startsWith("/on-camera/");

  const topBarRef = useRef(null);
  const stickyHeaderRef = useRef(null);
  const mainRef = useRef(null);
  const primaryScrollerRef = useRef(null);
  const subScrollerRef = useRef(null);
  const hasScrolledInitialRef = useRef(false);

  const [lightbox, setLightbox] = useState(null);
  const [blogsState, setBlogsState] = useState({
    loading: true,
    items: [],
    error: null,
  });
  const [videosState, setVideosState] = useState({
    loading: true,
    bySlug: {},
    error: null,
  });

  // Single source of truth for primary sections and their matching sub-tabs
  const sections = useMemo(
    () => [
      {
        id: "live-work",
        label: "Live Work",
        subItems: [
          {
            id: PRIMARY_PROJECTS[0].id,
            targetId: `project-${PRIMARY_PROJECTS[0].id}`,
            label: PRIMARY_PROJECTS[0].shortLabel,
            isYtClipper: true,
          },
          {
            id: YT_CLIPPER_MCP_PROJECT.id,
            targetId: `project-${YT_CLIPPER_MCP_PROJECT.id}`,
            label: YT_CLIPPER_MCP_PROJECT.shortLabel,
            isMcpCompanion: true,
          },
          {
            id: PRIMARY_PROJECTS[1].id,
            targetId: `project-${PRIMARY_PROJECTS[1].id}`,
            label: PRIMARY_PROJECTS[1].shortLabel,
          },
          {
            id: PRIMARY_PROJECTS[2].id,
            targetId: `project-${PRIMARY_PROJECTS[2].id}`,
            label: PRIMARY_PROJECTS[2].shortLabel,
          },
        ],
      },
      {
        id: "journey",
        label: "Journey Till Now",
        subItems: JOURNEY_ITEMS.map((exp) => ({
          id: exp.id,
          targetId: `journey-${exp.id}`,
          label: exp.tabLabel,
        })),
      },
      {
        id: "on-camera",
        label: "On camera",
        subItems: ON_CAMERA_VIDEOS.map((video) => ({
          id: video.id,
          targetId: `video-${video.id}`,
          label: video.tabLabel,
          isVideo: true,
        })),
      },
      {
        id: "blogs",
        label: "Blogs",
        subItems: [],
      },
    ],
    []
  );

  const measureTopbarOffset = useCallback(() => {
    if (!topBarRef.current) return 0;
    return Math.round(topBarRef.current.getBoundingClientRect().height);
  }, []);

  const measureStickyBottom = useCallback(() => {
    const topbarOffset = measureTopbarOffset();
    const headerHeight = stickyHeaderRef.current
      ? Math.round(stickyHeaderRef.current.getBoundingClientRect().height)
      : 82;
    return topbarOffset + headerHeight;
  }, [measureTopbarOffset]);

  const getLineY = useCallback(() => {
    const topbarOffset = measureTopbarOffset();
    const stickyBottom = measureStickyBottom();
    const stuckThresholdY = mainRef.current
      ? Math.max(0, mainRef.current.offsetTop - topbarOffset)
      : 80;
    return {
      lineY: stickyBottom + 28,
      stuckThresholdY,
    };
  }, [measureTopbarOffset, measureStickyBottom]);

  const initialPrimaryId = isBlogsRoute
    ? "blogs"
    : isOnCameraRoute
    ? "on-camera"
    : "live-work";

  const initialSubId = isOnCameraRoute
    ? `video-${
        (videoSlug || ON_CAMERA_VIDEOS[0]?.id || "")
          .toLowerCase()
          .replace(/-/g, "_")
      }`
    : initialPrimaryId === "live-work"
    ? `project-${PRIMARY_PROJECTS[0].id}`
    : "";

  const {
    activePrimaryId,
    setActivePrimaryId,
    activeSubId,
    setActiveSubId,
    isStuck,
    lockScrollSpy,
  } = useUnifiedScrollSpy({
    sections,
    getLineY,
    initialPrimaryId,
    initialSubId,
  });

  // Expose live CSS offsets for sticky top positioning and keyboard focus scroll-padding (WCAG 2.4.11)
  useEffect(() => {
    const updateOffsets = () => {
      const topbarOffset = topBarRef.current
        ? Math.round(topBarRef.current.getBoundingClientRect().height)
        : 0;
      const headerHeight = stickyHeaderRef.current
        ? Math.round(stickyHeaderRef.current.getBoundingClientRect().height)
        : 82;
      const root = document.documentElement.style;
      root.setProperty("--topbar-offset", `${topbarOffset}px`);
      root.setProperty("--scroll-offset", `${topbarOffset + headerHeight + 12}px`);
    };

    updateOffsets();

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateOffsets)
        : null;
    if (ro) {
      if (topBarRef.current) ro.observe(topBarRef.current);
      if (stickyHeaderRef.current) ro.observe(stickyHeaderRef.current);
    }

    window.addEventListener("resize", updateOffsets, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", updateOffsets);
    };
  }, [activePrimaryId]);

  // Keep active primary & sub-tab pills visible in horizontal mobile scrollers
  useEffect(() => {
    scrollActiveNavLinkIntoView(primaryScrollerRef.current, activePrimaryId);
  }, [activePrimaryId]);

  useEffect(() => {
    scrollActiveNavLinkIntoView(subScrollerRef.current, activeSubId);
  }, [activeSubId]);

  // Scroll to route-matched section on initial mount (/blogs, /on-camera, /on-camera/:videoSlug)
  useEffect(() => {
    if (hasScrolledInitialRef.current) return;
    hasScrolledInitialRef.current = true;

    let targetId = null;
    if (isBlogsRoute) {
      targetId = "blogs";
    } else if (isOnCameraRoute) {
      targetId = videoSlug
        ? `video-${videoSlug.toLowerCase().replace(/-/g, "_")}`
        : "on-camera";
    } else if (location.hash) {
      targetId = location.hash.slice(1);
    }

    if (!targetId) return;

    requestAnimationFrame(() => {
      const resolvedTarget = document.getElementById(targetId)
        ? targetId
        : isOnCameraRoute
        ? "on-camera"
        : null;
      if (!resolvedTarget) return;

      lockScrollSpy(600);
      setActivePrimaryId(
        isBlogsRoute ? "blogs" : isOnCameraRoute ? "on-camera" : resolvedTarget
      );
      if (isOnCameraRoute && resolvedTarget.startsWith("video-")) {
        setActiveSubId(resolvedTarget);
      }
      requestAnimationFrame(() => {
        scrollElementBelowStickyHeader(
          resolvedTarget,
          measureStickyBottom(),
          12,
          "auto"
        );
      });
    });
  }, [
    isBlogsRoute,
    isOnCameraRoute,
    videoSlug,
    location.hash,
    lockScrollSpy,
    setActivePrimaryId,
    setActiveSubId,
    measureStickyBottom,
  ]);

  const handleSelectPrimary = useCallback(
    (e, section) => {
      e.preventDefault();
      const firstSubTarget = section.subItems?.[0]?.targetId || "";

      setActivePrimaryId(section.id);
      setActiveSubId(firstSubTarget);
      lockScrollSpy(900);

      // Update route cleanly only on explicit clicks
      if (section.id === "blogs") {
        if (!isBlogsRoute) navigate("/blogs", { replace: true });
      } else if (section.id === "on-camera") {
        if (!isOnCameraRoute) navigate("/on-camera", { replace: true });
      } else if (isBlogsRoute || isOnCameraRoute) {
        navigate("/", { replace: true });
      }

      // Wait one frame so sticky header reflects destination row count (1 row for Blogs vs 2 rows otherwise)
      requestAnimationFrame(() => {
        scrollElementBelowStickyHeader(
          section.id,
          measureStickyBottom(),
          12,
          "smooth"
        );
      });
    },
    [
      isBlogsRoute,
      isOnCameraRoute,
      navigate,
      setActivePrimaryId,
      setActiveSubId,
      lockScrollSpy,
      measureStickyBottom,
    ]
  );

  const handleSelectSub = useCallback(
    (e, section, subItem) => {
      e.preventDefault();
      setActivePrimaryId(section.id);
      setActiveSubId(subItem.targetId);
      lockScrollSpy(900);

      if (subItem.isVideo) {
        const targetPath = `/on-camera/${subItem.id}`;
        if (location.pathname !== targetPath) {
          navigate(targetPath, { replace: true });
        }
      }

      requestAnimationFrame(() => {
        scrollElementBelowStickyHeader(
          subItem.targetId,
          measureStickyBottom(),
          12,
          "smooth"
        );
      });
    },
    [
      location.pathname,
      navigate,
      setActivePrimaryId,
      setActiveSubId,
      lockScrollSpy,
      measureStickyBottom,
    ]
  );

  const fetchBlogs = useCallback(async () => {
    setBlogsState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const base = getApiBaseUrl();
      const response = await fetch(`${base}/api/portfolio/blogs`);
      if (!response.ok) {
        throw new Error(`Failed to fetch blogs (HTTP ${response.status})`);
      }
      const data = await response.json();
      const list = Array.isArray(data) ? data : data?.results || [];
      setBlogsState({ loading: false, items: list, error: null });
    } catch (err) {
      setBlogsState({
        loading: false,
        items: [],
        error: err.message || "Unable to load blogs from the server.",
      });
    }
  }, []);

  const fetchVideos = useCallback(async () => {
    setVideosState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const base = getApiBaseUrl();
      const response = await fetch(`${base}/api/portfolio/videos/`);
      if (!response.ok) {
        throw new Error(`Failed to fetch videos (HTTP ${response.status})`);
      }
      const data = await response.json();
      const list = Array.isArray(data) ? data : data?.results || [];
      // Map each active video slug to its Mux playback ID for O(1) lookup by tabs
      const bySlug = {};
      list.forEach((item) => {
        if (item?.slug && item?.playback_id) {
          bySlug[item.slug] = item.playback_id.trim();
        }
      });
      setVideosState({ loading: false, bySlug, error: null });
    } catch (err) {
      setVideosState({
        loading: false,
        bySlug: {},
        error: err.message || "Unable to load videos from the server.",
      });
    }
  }, []);

  useEffect(() => {
    fetchBlogs();
    fetchVideos();
  }, [fetchBlogs, fetchVideos]);

  const openLightbox = useCallback((media, index, title) => {
    setLightbox({ media, index, title });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const stepLightbox = useCallback((dir) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const len = prev.media.length;
      return { ...prev, index: (prev.index + dir + len) % len };
    });
  }, []);

  const activeSection =
    sections.find((s) => s.id === activePrimaryId) || sections[0];
  const activeSubItems = activeSection.subItems || [];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 font-sans">
      <div className="mx-auto max-w-[1230px] px-2.5 pt-1.5 pb-10 sm:px-6 sm:pt-2 sm:pb-12 space-y-2 sm:space-y-2.5">
        <TopUtilityBar ref={topBarRef} />
        <ProfileHeader />

        <main
          ref={mainRef}
          className="rounded-2xl bg-white border-[1.5px] border-[#1b3a4b] shadow-[3px_3px_0px_#1b3a4b] px-3 pb-4 pt-0 sm:px-6 sm:pb-6"
        >
          {/* Unified Sticky Primary + Active Section Sub-Tab Navigation */}
          <div
            ref={stickyHeaderRef}
            style={{ top: "var(--topbar-offset, 0px)" }}
            className={`portfolio-sticky-bar sticky z-30 -mx-3 px-3 sm:-mx-6 sm:px-6 border-b border-[#1b3a4b]/15 ${
              isStuck
                ? "is-stuck rounded-t-none border-t-[1.5px] border-t-[#1b3a4b]"
                : "rounded-t-[14px]"
            }`}
          >
            {/* Row 1: Primary Tabs */}
            <nav aria-label="Portfolio sections" className="py-1.5 sm:py-2">
              <div
                ref={primaryScrollerRef}
                className="portfolio-tab-scroller flex items-center gap-1.5 sm:gap-2 overflow-x-auto"
              >
                {sections.map((section) => {
                  const selected = activePrimaryId === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      data-nav-id={section.id}
                      aria-current={selected ? "location" : undefined}
                      onClick={(e) => handleSelectPrimary(e, section)}
                      className={`portfolio-tab relative flex-none rounded-xl border-[1.5px] px-2.5 py-1 text-[11px] sm:px-4 sm:py-1.5 sm:text-sm font-semibold transition-colors no-underline cursor-pointer ${
                        selected
                          ? "bg-[#1b3a4b] text-white border-[#1b3a4b] after:border-white"
                          : "bg-white text-[#1b3a4b] border-[#1b3a4b]/50 hover:bg-[#1b3a4b]/10 hover:border-[#1b3a4b]"
                      }`}
                    >
                      <span>{section.label}</span>
                    </a>
                  );
                })}
              </div>
            </nav>

            {/* Row 2: Only the Active Primary Section's Sub-Tabs */}
            {activeSubItems.length > 0 && (
              <nav
                aria-label={`${activeSection.label} items`}
                className="border-t border-[#1b3a4b]/10 py-1 sm:py-1.5"
              >
                <div
                  ref={subScrollerRef}
                  className="portfolio-tab-scroller flex items-center gap-1.5 sm:gap-2 overflow-x-auto"
                >
                  {activeSubItems.map((sub) => {
                    const selected = activeSubId === sub.targetId;
                    const btnSizeClass = sub.isMcpCompanion
                      ? "px-1.5 py-0.5 text-[10px] sm:px-2 sm:py-0.5 sm:text-[10.5px] leading-tight"
                      : "px-2.5 py-1 text-[11px] sm:px-3 sm:py-1 sm:text-xs";

                    return (
                      <React.Fragment key={sub.targetId}>
                        {sub.isMcpCompanion && (
                          <span
                            aria-hidden="true"
                            className="flex-none -ml-0.5 mr-0.5 text-[11px] sm:text-xs font-bold select-none text-[#1b3a4b]"
                          >
                            +
                          </span>
                        )}
                        <a
                          href={`#${sub.targetId}`}
                          data-nav-id={sub.targetId}
                          aria-current={selected ? "location" : undefined}
                          onClick={(e) => handleSelectSub(e, activeSection, sub)}
                          className={`portfolio-tab relative flex-none rounded-lg border-[1.5px] ${btnSizeClass} font-semibold transition-colors no-underline cursor-pointer ${
                            selected
                              ? "bg-[#1b3a4b] text-white border-[#1b3a4b] after:border-white"
                              : "bg-white text-[#1b3a4b] border-[#1b3a4b]/50 hover:bg-[#1b3a4b]/10 hover:border-[#1b3a4b]"
                          } ${sub.isYtClipper ? "-mr-0.5" : ""} ${
                            sub.isMcpCompanion ? "mr-2 sm:mr-3" : ""
                          }`}
                        >
                          {sub.label}
                        </a>
                        {sub.isMcpCompanion && (
                          <span
                            aria-hidden="true"
                            className="flex-none h-4 w-px bg-[#1b3a4b]/25 mr-1.5 sm:mr-2.5"
                          />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </nav>
            )}
          </div>

          {/* Stacked Scrollable Sections (dividers live OUTSIDE targets so click-scroll lands cleanly on headings) */}
          <div className="pt-3 sm:pt-4 space-y-5 sm:space-y-7">
            <section
              id="live-work"
              tabIndex={-1}
              aria-labelledby="heading-live-work"
              className="focus:outline-none"
            >
              <h2 id="heading-live-work" className="sr-only">
                Live Work
              </h2>
              <LiveWorkTab
                onEnlargeMedia={openLightbox}
                videosState={videosState}
                onRetryVideos={fetchVideos}
              />
            </section>

            <div className="border-t border-[#1b3a4b]/20 pt-4 sm:pt-6">
              <section
                id="journey"
                tabIndex={-1}
                aria-labelledby="heading-journey"
                className="focus:outline-none"
              >
                <h2
                  id="heading-journey"
                  className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1b3a4b]/75 mb-2"
                >
                  Journey Till Now
                </h2>
                <JourneyTab />
              </section>
            </div>

            <div className="border-t border-[#1b3a4b]/20 pt-4 sm:pt-6">
              <section
                id="on-camera"
                tabIndex={-1}
                aria-labelledby="heading-on-camera"
                className="focus:outline-none"
              >
                <h2
                  id="heading-on-camera"
                  className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1b3a4b]/75 mb-2"
                >
                  On camera
                </h2>
                <OnCameraTab
                  videosState={videosState}
                  onRetryVideos={fetchVideos}
                />
              </section>
            </div>

            <div className="border-t border-[#1b3a4b]/20 pt-4 sm:pt-6">
              <section
                id="blogs"
                tabIndex={-1}
                aria-labelledby="heading-blogs"
                className="focus:outline-none"
              >
                <h2
                  id="heading-blogs"
                  className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1b3a4b]/75 mb-2"
                >
                  Blogs
                </h2>
                <BlogsTab blogsState={blogsState} onRetry={fetchBlogs} />
              </section>
            </div>
          </div>
        </main>
      </div>

      <MediaLightboxDialog
        lightbox={lightbox}
        onClose={closeLightbox}
        onStep={stepLightbox}
      />
    </div>
  );
}
