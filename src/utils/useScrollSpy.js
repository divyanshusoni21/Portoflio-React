import { useState, useEffect, useRef, useCallback } from "react";

/**
 * Exact, unified scroll-spy using a single reading line right below the sticky header.
 * Guarantees primary and sub-tab highlights never disagree during scroll.
 */
export function useUnifiedScrollSpy({
  sections,
  getLineY,
  initialPrimaryId = "",
  initialSubId = "",
}) {
  const [activePrimaryId, setActivePrimaryId] = useState(
    () => initialPrimaryId || sections[0]?.id || ""
  );
  const [activeSubId, setActiveSubId] = useState(
    () => initialSubId || sections[0]?.subItems?.[0]?.id || ""
  );
  const [isStuck, setIsStuck] = useState(false);

  const lockRef = useRef(false);
  const lockTimerRef = useRef(null);
  const sectionsRef = useRef(sections);
  const getLineYRef = useRef(getLineY);

  sectionsRef.current = sections;
  getLineYRef.current = getLineY;

  const lockScrollSpy = useCallback((durationMs = 750) => {
    lockRef.current = true;
    if (lockTimerRef.current) {
      clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = setTimeout(() => {
      lockRef.current = false;
    }, durationMs);
  }, []);

  useEffect(() => {
    let rafId = null;

    const clearLock = () => {
      if (lockTimerRef.current) {
        clearTimeout(lockTimerRef.current);
        lockTimerRef.current = null;
      }
      lockRef.current = false;
    };

    const evaluate = () => {
      rafId = null;
      const list = sectionsRef.current;
      if (!list?.length) return;

      const { lineY, stuckThresholdY } = getLineYRef.current();
      setIsStuck(window.scrollY > stuckThresholdY);

      if (lockRef.current) return;

      // At very top of page → always highlight first section + first sub-item
      if (window.scrollY <= 12) {
        setActivePrimaryId(list[0].id);
        setActiveSubId(list[0].subItems?.[0]?.targetId || "");
        return;
      }

      // At bottom of page → highlight last section + its last sub-item
      const docEl = document.documentElement;
      const nearBottom =
        window.innerHeight + window.scrollY >= docEl.scrollHeight - 20;
      if (nearBottom) {
        const lastSec = list[list.length - 1];
        setActivePrimaryId(lastSec.id);
        const lastSub = lastSec.subItems?.[lastSec.subItems.length - 1];
        setActiveSubId(lastSub?.targetId || "");
        return;
      }

      // Pick the last primary section whose top edge has crossed the reading line
      let currentSec = list[0];
      for (const sec of list) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= lineY) {
          currentSec = sec;
        }
      }

      setActivePrimaryId(currentSec.id);

      // Inside that exact active primary section, pick its last crossed sub-item
      const subs = currentSec.subItems || [];
      if (!subs.length) {
        setActiveSubId("");
        return;
      }

      let currentSubId = subs[0].targetId;
      for (const sub of subs) {
        const el = document.getElementById(sub.targetId);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= lineY) {
          currentSubId = sub.targetId;
        }
      }
      setActiveSubId(currentSubId);
    };

    const scheduleEvaluate = () => {
      if (rafId == null) {
        rafId = requestAnimationFrame(evaluate);
      }
    };

    const onScrollEnd = () => {
      clearLock();
      scheduleEvaluate();
    };

    evaluate();
    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });
    window.addEventListener("scrollend", onScrollEnd, { passive: true });

    return () => {
      if (rafId != null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
      window.removeEventListener("scrollend", onScrollEnd);
      clearLock();
    };
  }, []);

  return {
    activePrimaryId,
    setActivePrimaryId,
    activeSubId,
    setActiveSubId,
    isStuck,
    lockScrollSpy,
  };
}

/**
 * Keeps the active pill horizontally visible inside a single-row scrollable nav strip.
 */
export function scrollActiveNavLinkIntoView(containerEl, activeId) {
  if (!containerEl || !activeId) return;
  const activeEl = containerEl.querySelector(`[data-nav-id="${activeId}"]`);
  if (!activeEl) return;

  const containerRect = containerEl.getBoundingClientRect();
  const elRect = activeEl.getBoundingClientRect();
  if (elRect.left < containerRect.left || elRect.right > containerRect.right) {
    activeEl.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}

/**
 * Scrolls the window so an element's top sits cleanly `gapPx` below the measured sticky bars.
 * Avoids browser scroll-padding + scroll-margin double-offset bugs during smooth clicks.
 */
export function scrollElementBelowStickyHeader(elementId, stickyBottomPx, gapPx = 10, behavior = "smooth") {
  const el = document.getElementById(elementId);
  if (!el) return;

  const targetTop =
    el.getBoundingClientRect().top + window.scrollY - stickyBottomPx - gapPx;
  window.scrollTo({
    top: Math.max(0, Math.round(targetTop)),
    behavior,
  });
  el.focus?.({ preventScroll: true });
}
