import React from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineClock,
  HiArrowRight,
  HiOutlineExclamationCircle,
  HiOutlineRefresh,
} from "react-icons/hi";
import { resolveMediaUrl, formatBlogDate, parseTags } from "./Blogs";

/**
 * Compact horizontal blog rows tab panel linking directly to /blogs/:slug.
 */
export default function BlogsTab({ blogsState, onRetry }) {
  const { loading, items, error } = blogsState;

  if (loading) {
    return (
      <div role="status" aria-label="Loading blog posts" className="space-y-2.5">
        {[1, 2].map((n) => (
          <div
            key={n}
            className="h-20 rounded-xl bg-[#F4F7F8] border border-[#1b3a4b]/25 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-[#F4F7F8] border border-[#1b3a4b]/25 p-6 text-center space-y-3">
        <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-center mx-auto">
          <HiOutlineExclamationCircle size={22} />
        </div>
        <div className="space-y-1">
          <h2 className="text-sm sm:text-base font-extrabold text-stone-900 m-0">
            Could not load engineering articles
          </h2>
          <p className="text-xs text-stone-600 m-0">{error}</p>
        </div>
        <div className="flex items-center justify-center gap-2.5 pt-1">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1b3a4b] hover:bg-[#122835] px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <HiOutlineRefresh size={14} />
              <span>Retry</span>
            </button>
          )}
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-[#1b3a4b]/50 bg-white px-3 py-1.5 text-xs font-bold text-[#1b3a4b] hover:bg-[#1b3a4b]/10 transition-colors"
          >
            <span>Open /blogs</span>
            <HiArrowRight size={12} />
          </Link>
        </div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="rounded-xl bg-[#F4F7F8] border border-[#1b3a4b]/25 p-8 text-center space-y-2">
        <h2 className="text-sm sm:text-base font-extrabold text-stone-900 m-0">
          No blog posts yet
        </h2>
        <p className="text-xs text-stone-600 m-0">
          Check back soon for new engineering articles and tutorials.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {items.map((blog) => {
        const banner = resolveMediaUrl(blog.banner_image);
        const dateLabel = formatBlogDate(blog.published_at || blog.created_at);
        const tags = parseTags(blog.tags).slice(0, 3);

        return (
          <Link
            key={blog.id || blog.slug}
            to={`/blogs/${blog.slug}`}
            className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 p-2.5 sm:p-3 justify-between rounded-xl bg-[#F4F7F8] border border-[#1b3a4b]/25 hover:border-[#1b3a4b] transition-all no-underline"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-12 w-20 sm:h-16 sm:w-28 shrink-0 overflow-hidden rounded-lg border border-[#1b3a4b]/25 bg-stone-900">
                {banner ? (
                  <img
                    src={banner}
                    alt={blog.title}
                    width="112"
                    height="64"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[10px] font-bold text-stone-400">
                    ARTICLE
                  </div>
                )}
              </div>

              <div className="min-w-0 space-y-1">
                <h3 className="text-xs sm:text-base font-bold leading-snug text-stone-900 group-hover:text-[#1b3a4b] transition-colors m-0 line-clamp-2">
                  {blog.title}
                </h3>
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px]">
                  {blog.reading_time_minutes != null && (
                    <span className="font-mono inline-flex items-center gap-1 text-stone-500">
                      <HiOutlineClock size={11} />
                      {blog.reading_time_minutes} min read
                    </span>
                  )}
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono rounded px-1.5 py-0.5 text-[10px] bg-white border border-[#1b3a4b]/30 text-stone-900"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between pl-0 sm:pl-3 gap-1 shrink-0">
              <span className="font-mono text-[10px] sm:text-[11px] font-medium text-stone-500">
                {dateLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#1b3a4b] group-hover:text-[#122835]">
                <span>Read</span>
                <HiArrowRight
                  size={12}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
