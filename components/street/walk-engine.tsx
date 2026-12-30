"use client";

import { useEffect } from "react";

import { controls, goToStop, isDesktop, jump, STOPS, stopScrollTop, useWalk } from "@/lib/walk";
import { frameAt, INTRO, startPose, STOP_COUNT, streetScale, travel, travelTime, viewAt, type View } from "@/lib/walk-timeline";

const q = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel);

/**
 * Scroll = walking. Reads the scroll position, eases toward it, and writes transforms/opacity
 * (compositor-only) onto the street scene, landing layer and shop panels. A jump (nav, map or trail)
 * glides from what is on screen to its destination. Street only; on small windows the page is a normal stack and everything here is reset.
 */
export function WalkEngine() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Resolved on demand and re-found if React/hot reload replaced them, so we never write to detached nodes.
    let hero: HTMLElement | null = null, scene: HTMLElement | null = null, cam: HTMLElement | null = null;
    let sky: HTMLElement | null = null, veil: HTMLElement | null = null;
    let panels: (HTMLElement | null)[] = [];
    const resolve = () => {
      if (hero?.isConnected && cam?.isConnected && panels[0]?.isConnected) return true;
      hero = q("[data-walk=hero]");
      scene = q("#walk-scene");
      cam = q("#walk-persp");
      sky = q("#walk-sky");
      veil = q("[data-walk=veil]");
      panels = Array.from({ length: STOP_COUNT }, (_, i) => q(`[data-panel="${i + 1}"]`));
      return !!(hero && scene && cam && sky && veil);
    };
    if (!resolve()) return;
    const all = () => [hero, scene, cam, sky, veil, ...panels];

    let target = 0;
    let shown = 0;
    let raf = 0;
    let view: View | null = null; // what is on screen now, so a jump can start from it
    let trip: { from: View; start: number; ms: number } | null = null; // the jump in progress
    let wasDesktop = false;
    let streetTop = 0;
    let footerTop = 0; // document offsets, measured on load/resize so scrolling never forces layout
    let fit: number[] = []; // per-shop shrink factor so each shop fits short windows
    let lastP = 0; // last desktop scroll position in screens, so a resize can restore it
    let stackStop = 0; // in the stack: the section the visitor is reading, so growing the window can open the same shop
    const stackedStop = () => {
      let n = 0;
      STOPS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) n = i + 1;
      });
      return n;
    };

    const show = (el: HTMLElement | null, opacity: number, transform?: string) => {
      if (!el) return;
      el.style.opacity = String(opacity);
      el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      el.style.pointerEvents = opacity > 0.6 ? "auto" : "none";
      if (transform !== undefined) el.style.transform = transform;
    };

    const render = (v: View, p: number) => {
      if (!resolve() || !scene || !cam || !sky || !veil) return;
      view = v;
      const calm = reduced.matches;

      // Landing page lifts away while the street fades in underneath; the camera pushes in from the gate.
      show(hero, 1 - v.street, calm ? "none" : `translateY(${-v.lift * 5}%) scale(${1 + 0.04 * v.lift})`);
      scene.style.opacity = String(v.street);

      const pose = calm ? startPose : v.pose;
      // perspective lives in this transform (not a `perspective` property) because Firefox puts that property
      // at the sticky stage's unscrolled position, which throws the vanishing point off by the scroll distance.
      cam.style.setProperty("--camera", `perspective(${pose.f}px) translateZ(${pose.f}px) rotateY(${pose.yaw}deg) translate3d(${-pose.cx}px,${-pose.cy}px,${-pose.cz - 1500}px)`);
      sky.style.transform = calm ? "none" : `translateX(${-pose.yaw * 8}px)`;

      panels.forEach((el, i) => {
        const on = v.panels[i];
        show(el, on, calm ? "none" : `translateY(${(1 - on) * 14}px) scale(${(0.96 + 0.04 * on) * (fit[i] ?? 1)})`);
      });
      const arrived = jump.focus?.();
      if (arrived && getComputedStyle(arrived).visibility === "visible") {
        jump.focus = null;
        arrived.focus({ preventScroll: true });
      }
      veil.style.opacity = String(v.dim * 0.15); // the design keeps the street lit behind an open shop

      const st = useWalk.getState();
      const trail = p > INTRO * 0.9;
      const { stop } = frameAt(p);
      if (st.stop !== stop || st.trail !== trail) st.set({ stop, trail });
    };

    const frame = (now: number) => {
      raf = 0;
      if (!isDesktop()) return; // a frame queued before the window shrank must not touch the stacked page
      if (trip) {
        // The destination is read live, so scrolling during a jump bends it instead of fighting it.
        const t = Math.min(1, Math.max(0, (now - trip.start) / trip.ms));
        shown = target;
        render(travel(trip.from, viewAt(target), t), target);
        if (t === 1) trip = jump.focus = null;
        else raf = requestAnimationFrame(frame);
        return;
      }
      shown = reduced.matches ? target : shown + (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.0008) shown = target;
      render(viewAt(shown), shown);
      if (shown !== target) raf = requestAnimationFrame(frame);
    };

    const measure = () => {
      streetTop = document.getElementById("street")!.getBoundingClientRect().top + window.scrollY;
      const footer = document.getElementById("site-footer");
      footerTop = footer ? footer.getBoundingClientRect().top + window.scrollY : Infinity;
      // The street is designed for 1440 wide: on narrower windows shrink the whole view so both rows of stalls still fit.
      const persp = document.getElementById("walk-persp");
      const vh = window.innerHeight;
      // Each shop shrinks only as far as it needs to fit between the header and the trail.
      fit = panels.map((el) => {
        const h = (el?.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0;
        return h > 0 ? Math.min(1, Math.max(0.55, (vh - 96 - 100) / h)) : 1;
      });
      panels.forEach((el) => el && (el.style.transformOrigin = "50% 96px"));
      if (persp) persp.style.transform = `scale(${streetScale(window.innerWidth, vh)})`;
      q("#walk-scene")?.style.setProperty("--s", String(streetScale(window.innerWidth, vh)));
      // The landing map is taller than a window in short windows: scale it down to fit rather than clip its links.
      const sec = q("[data-walk=hero-fit]");
      if (sec && isDesktop()) {
        sec.style.width = "";
        sec.style.transform = "";
        const hs = Math.min(1, Math.max(0.55, vh / sec.offsetHeight));
        if (hs < 1) {
          sec.style.width = `${100 / hs}%`;
          sec.style.transformOrigin = "0 0";
          sec.style.transform = `scale(${hs})`;
        }
      } else if (sec) {
        sec.style.width = "";
        sec.style.transform = "";
      }
    };

    const update = () => {
      const desktop = isDesktop();
      if (!desktop) {
        cancelAnimationFrame(raf);
        raf = 0;
        trip = null;
        if (wasDesktop) {
          const stop = useWalk.getState().stop;
          all().forEach((el) => el?.removeAttribute("style"));
          // Keep the visitor at the same place: the shop they were in is now a section of the stack.
          if (stop > 0) document.getElementById(STOPS[stop - 1].id)?.scrollIntoView({ behavior: "instant" });
          else window.scrollTo({ top: 0, behavior: "instant" });
        }
        wasDesktop = false;
        stackStop = stackedStop();
        useWalk.getState().set({ stop: 0, lift: 0, trail: false });
        return;
      }
      wasDesktop = true;
      const vh = window.innerHeight;
      target = Math.max(0, (window.scrollY - streetTop) / vh);
      lastP = target;
      if (jump.pending) {
        jump.pending = false;
        // Reduced motion: the camera stays still, so this is only a quick cross-fade.
        if (view) trip = { from: view, start: performance.now(), ms: reduced.matches ? 250 : travelTime(view, viewAt(target)) };
        else shown = target;
      }
      const lift = Math.max(0, window.scrollY + vh - footerTop);
      if (useWalk.getState().lift !== lift) useWalk.getState().set({ lift });
      raf ||= requestAnimationFrame(frame);
    };

    // Every shop shares the pinned stage, so the browser cannot scroll to one from a link such as /#faq: walk there instead.
    const openHash = () => {
      const i = STOPS.findIndex((s) => `#${s.id}` === location.hash);
      if (i >= 0 && isDesktop()) goToStop(i + 1);
    };
    // Not on reload or back: the browser puts the visitor back where they were.
    if ((performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "navigate") openHash();
    window.addEventListener("hashchange", openHash);

    // Closed shops are hidden, so Tab would skip them: past the last control of a stop, walk to the next one (Shift+Tab: the
    // one before). After Register, Tab carries on to the footer.
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || e.altKey || e.ctrlKey || e.metaKey) return;
      // In short windows a shop's window scrolls: let Tab stop on it, so the arrow keys can scroll it.
      document.querySelectorAll<HTMLElement>("[data-window]").forEach((el) => {
        if (isDesktop() && el.scrollHeight > el.clientHeight + 1) {
          el.tabIndex = 0;
          el.setAttribute("role", "group");
          el.setAttribute("aria-label", "Stall contents, scrollable");
        } else ["tabindex", "role", "aria-label"].forEach((name) => el.removeAttribute(name));
      });
      if (!isDesktop()) return;
      if (trip && jump.focus) return e.preventDefault(); // still walking: focus lands when the shop opens
      const root = document.activeElement?.closest<HTMLElement>("[data-panel], [data-walk=hero]");
      if (!root) return;
      const all = controls(root);
      const at = all.indexOf(document.activeElement as HTMLElement); // -1: on the title
      const next = Number(root.dataset.panel ?? 0) + (e.shiftKey ? -1 : 1);
      if ((e.shiftKey ? at > 0 : at !== all.length - 1) || next < 0 || next > STOP_COUNT) return;
      e.preventDefault();
      goToStop(next, e.shiftKey);
    };
    window.addEventListener("keydown", onTab);

    measure();
    if (isDesktop()) shown = Math.max(0, (window.scrollY - streetTop) / window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    // Fonts and FAQ answers change a shop's height after mount: re-measure when any of them resizes.
    const ro = new ResizeObserver(() => {
      measure();
      if (isDesktop() && !trip) render(viewAt(shown), shown);
    });
    panels.forEach((el) => el?.firstElementChild && ro.observe(el.firstElementChild));
    document.fonts?.ready.then(() => {
      measure();
      if (isDesktop() && !trip) render(viewAt(shown), shown);
    });
    // Resizing changes the screen height (and may switch to the stack), so scroll pixels no longer mean the
    // same pose. Put the page back at the same place in the walk and snap, instead of easing across it.
    const onResize = () => {
      const fromStack = !wasDesktop && isDesktop();
      measure();
      if (fromStack) window.scrollTo({ top: stackStop ? stopScrollTop(stackStop) : 0, behavior: "instant" });
      else if (isDesktop()) window.scrollTo({ top: streetTop + lastP * window.innerHeight, behavior: "instant" });
      update();
      if (!isDesktop()) return;
      trip = jump.focus = null;
      shown = target;
      render(viewAt(shown), shown);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onTab);
      window.removeEventListener("hashchange", openHash);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);
  return null;
}

