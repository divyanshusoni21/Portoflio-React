import React, { useState, useEffect, useCallback, useId, useRef } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { handleTablistKeyDown } from "../utils/tablistKeyboard";
import { getApiBaseUrl } from "./Blogs";
import TopUtilityBar from "./TopUtilityBar";
import ProfileHeader from "./ProfileHeader";
import LiveWorkTab from "./LiveWorkTab";
import JourneyTab from "./JourneyTab";
import BlogsTab from "./BlogsTab";
import OnCameraTab from "./OnCameraTab";
import MediaLightboxDialog from "./MediaLightboxDialog";

const PRIMARY_TABS = [
  { id: "live-work", label: "Live Work", disabled: false },
  { id: "journey", label: "Journey Till Now", disabled: false },
  { id: "blogs", label: "Blogs", disabled: false },
  { id: "on-camera", label: "On camera", disabled: false },
];

/**
 * Root single-stage portfolio view composing top bar, profile header, tabbed workspace, and media lightbox.
 */
export default function PortfolioPage() {
  const uid = useId();
  const location = useLocation();
  const navigate = useNavigate();
  const { videoSlug } = useParams();
  const isBlogsRoute =
    location.pathname === "/blogs" || location.pathname === "/blogs/";
  const isOnCameraRoute =
    location.pathname === "/on-camera" ||
    location.pathname.startsWith("/on-camera/");
  const lastRootTabRef = useRef("live-work");
  const [activeTab, setActiveTab] = useState(() => {
    if (isBlogsRoute) return "blogs";
    if (isOnCameraRoute) return "on-camera";
    return "live-work";
  });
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

  useEffect(() => {
    if (isBlogsRoute) {
      setActiveTab("blogs");
    } else if (isOnCameraRoute) {
      setActiveTab("on-camera");
    } else {
      setActiveTab((prev) =>
        prev === "blogs" || prev === "on-camera"
          ? lastRootTabRef.current
          : prev
      );
    }
  }, [isBlogsRoute, isOnCameraRoute]);

  const handleSelectTab = useCallback(
    (tabId) => {
      setActiveTab(tabId);
      if (tabId === "blogs") {
        if (!isBlogsRoute) {
          navigate("/blogs");
        }
      } else if (tabId === "on-camera") {
        if (!isOnCameraRoute) {
          navigate("/on-camera");
        }
      } else {
        lastRootTabRef.current = tabId;
        if (isBlogsRoute || isOnCameraRoute) {
          navigate("/");
        }
      }
    },
    [isBlogsRoute, isOnCameraRoute, navigate]
  );

  const handleSelectOnCameraVideo = useCallback(
    (videoId) => {
      const targetPath = `/on-camera/${videoId}`;
      if (location.pathname !== targetPath) {
        navigate(targetPath);
      }
    },
    [location.pathname, navigate]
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

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 font-sans">
      <div className="mx-auto max-w-[1230px] px-2.5 pt-2 pb-5 sm:px-6 sm:pt-2.5 sm:pb-7 space-y-2.5 sm:space-y-4">
        <TopUtilityBar />
        <ProfileHeader />

        <main className="rounded-2xl bg-white border-[1.5px] border-[#1b3a4b] shadow-[3px_3px_0px_#1b3a4b] p-3 sm:p-7 space-y-2.5 sm:space-y-4">
          {/* Primary Section Tablist */}
          <div
            role="tablist"
            aria-label="Portfolio sections"
            onKeyDown={(e) =>
              handleTablistKeyDown(e, PRIMARY_TABS, activeTab, handleSelectTab)
            }
            className="portfolio-tab-scroller flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1"
          >
            {PRIMARY_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`${uid}-tab-${tab.id}`}
                  data-tab-id={tab.id}
                  type="button"
                  role="tab"
                  disabled={tab.disabled}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => !tab.disabled && handleSelectTab(tab.id)}
                  className={`portfolio-tab relative flex-none rounded-xl border-[1.5px] px-2.5 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-sm font-semibold transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#1b3a4b] text-white border-[#1b3a4b] after:border-white"
                      : "bg-white text-[#1b3a4b] border-[#1b3a4b]/50 hover:bg-[#1b3a4b]/10 hover:border-[#1b3a4b]"
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`${uid}-tab-live-work`}
            hidden={activeTab !== "live-work"}
          >
            <LiveWorkTab
              onEnlargeMedia={openLightbox}
              videosState={videosState}
              onRetryVideos={fetchVideos}
            />
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`${uid}-tab-journey`}
            hidden={activeTab !== "journey"}
          >
            <JourneyTab />
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`${uid}-tab-blogs`}
            hidden={activeTab !== "blogs"}
          >
            <BlogsTab blogsState={blogsState} onRetry={fetchBlogs} />
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`${uid}-tab-on-camera`}
            hidden={activeTab !== "on-camera"}
          >
            <OnCameraTab
              isActive={activeTab === "on-camera"}
              selectedVideoSlug={isOnCameraRoute ? videoSlug || null : null}
              onSelectVideo={handleSelectOnCameraVideo}
              videosState={videosState}
              onRetryVideos={fetchVideos}
            />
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
