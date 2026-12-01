"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

let instance: Lenis | null = null;

/** Jump the page by `dy` pixels with no animation (e.g. to cancel a layout shift). */
export function jumpBy(dy: number) {
  if (instance) {
    instance.resize();
    instance.scrollTo(window.scrollY + dy, { immediate: true, force: true });
  } else {
    window.scrollTo({ top: window.scrollY + dy, behavior: "instant" });
  }
}

/** Scroll so the element's top sits at its CSS scroll-margin (e.g. just under the pinned header). */
export function scrollToElement(el: HTMLElement, { immediate = false } = {}) {
  if (instance) {
    instance.resize(); // the page may have just changed height (a row opened or closed)
    instance.scrollTo(el, { immediate, force: true }); // Lenis applies the element's scroll-margin itself
  } else {
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const top = el.getBoundingClientRect().top + window.scrollY - margin;
    window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" });
  }
}

/** Pause or resume page scrolling, e.g. while a pop-up or the menu is open. */
export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  window.dispatchEvent(new CustomEvent("scroll-lock", { detail: locked }));
}

/**
 * Site-wide smooth scrolling (Lenis), driven by GSAP's ticker so scroll-linked animations stay
 * in sync. Same setup as the other Gatherwise sites. Skipped entirely for visitors who prefer
 * reduced motion, who keep the browser's own scrolling.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const currentPath = useRef(pathname);
  const firstPath = useRef(true);
  // Where each page was last scrolled to, so Back and Forward return to the same spot (e.g. back
  // from an album to where you were on the Gallery). Recording pauses from the moment a page change
  // starts (a link click or Back/Forward) until the new page has been positioned.
  const positions = useRef(new Map<string, number>());
  const recording = useRef(true);
  const backOrForward = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (recording.current) positions.current.set(currentPath.current, window.scrollY);
    };
    const onPop = () => {
      backOrForward.current = true;
      recording.current = false;
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (link instanceof HTMLAnchorElement && link.origin === location.origin && link.pathname !== location.pathname) {
        recording.current = false;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  // Moving to another page (e.g. one gallery album to the next) starts at the top; Back and Forward
  // return to where that page was left. Lenis keeps its own scroll position across client-side
  // navigations, so set it as well as the window. Links to a section (/services#kuulei) are left to
  // land on that section.
  useEffect(() => {
    currentPath.current = pathname;
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    const restoring = backOrForward.current;
    backOrForward.current = false;
    if (!restoring && window.location.hash) {
      recording.current = true;
      return;
    }
    const top = restoring ? (positions.current.get(pathname) ?? 0) : 0;
    const place = () => {
      if (instance) {
        instance.resize(); // the new page's height
        instance.scrollTo(top, { immediate: true, force: true });
      }
      window.scrollTo({ top, behavior: "instant" });
    };
    place();
    // Once more after the next paint, in case the page was still settling, then record again.
    requestAnimationFrame(() => {
      place();
      recording.current = true;
    });
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Anchor links land just below the pinned header.
    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -96 } });
    instance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onLock = (event: Event) => ((event as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start());
    window.addEventListener("scroll-lock", onLock);

    return () => {
      window.removeEventListener("scroll-lock", onLock);
      gsap.ticker.remove(tick);
      lenis.destroy();
      instance = null;
    };
  }, []);

  return null;
}
