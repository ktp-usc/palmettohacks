"use client";

import { useEffect } from "react";

import { isDesktop, jump, STOPS, stopScrollTop, useWalk } from "@/lib/walk";
import { frameAt, INTRO, smooth, startPose, streetScale, STOP_COUNT } from "@/lib/walk-timeline";

const q = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel);

/**
 * Scroll = walking. Reads the scroll position, eases toward it, and writes transforms/opacity
 * (compositor-only) onto the street scene, landing layer and shop panels. Desktop only; below
 * md the page is a normal stack and everything here is reset.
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
    let wasDesktop = false;
    let streetTop = 0;
    let footerTop = 0; // document offsets, measured on load/resize so scrolling never forces layout
    let fit: number[] = []; // per-shop shrink factor so each shop fits short windows
    let lastP = 0; // last desktop scroll position in screens, so a resize can restore it
    let stackStop = 0; // below md: the section the visitor is reading, so growing the window can open the same shop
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

    const render = (p: number) => {
      if (!resolve() || !scene || !cam || !sky || !veil) return;
      const f = frameAt(p);
      const calm = reduced.matches;

      // Landing page lifts away while the street fades in underneath; the camera pushes in from the gate.
      const lift = smooth(p / (INTRO * 0.9));
      // One shared window so the map and the street cross-fade: the two always add up to a full picture.
      const x = smooth((p - 0.12) / 0.5);
      show(hero, 1 - x, calm ? "none" : `translateY(${-lift * 5}%) scale(${1 + 0.04 * lift})`);
      scene.style.opacity = String(x);

      const pose = calm ? startPose : f.pose;
      // perspective lives in this transform (not a `perspective` property) because Firefox puts that property
      // at the sticky stage's unscrolled position, which throws the vanishing point off by the scroll distance.
      cam.style.setProperty("--camera", `perspective(${pose.f}px) translateZ(${pose.f}px) rotateY(${pose.yaw}deg) translate3d(${-pose.cx}px,${-pose.cy}px,${-pose.cz - 1500}px)`);
      sky.style.transform = calm ? "none" : `translateX(${-pose.yaw * 8}px)`;

      panels.forEach((el, i) => {
        const on = f.panel === i + 1 ? f.panelOpacity : 0;
        show(el, on, calm ? "none" : `translateY(${(1 - on) * 14}px) scale(${(0.96 + 0.04 * on) * (fit[i] ?? 1)})`);
      });
      veil.style.opacity = String(f.dim * 0.15); // the design keeps the street lit behind an open shop

      const st = useWalk.getState();
      const trail = p > INTRO * 0.9;
      if (st.stop !== f.stop || st.trail !== trail || st.still !== calm) st.set({ stop: f.stop, trail, still: calm });
    };

    const frame = () => {
      raf = 0;
      if (!isDesktop()) return; // a frame queued before the window shrank must not touch the stacked page
      shown = reduced.matches ? target : shown + (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.0008) shown = target;
      render(shown);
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
      // The landing map is taller than a window between md and xl: scale it down to fit rather than clip its links.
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
      if (jump.snap) {
        jump.snap = false;
        shown = target; // a jump goes straight there, it does not walk past every stop on the way
      }
      const lift = Math.max(0, window.scrollY + vh - footerTop);
      if (useWalk.getState().lift !== lift) useWalk.getState().set({ lift });
      raf ||= requestAnimationFrame(frame);
    };

    measure();
    if (isDesktop()) shown = Math.max(0, (window.scrollY - streetTop) / window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    // Fonts and FAQ answers change a shop's height after mount: re-measure when any of them resizes.
    const ro = new ResizeObserver(() => {
      measure();
      if (isDesktop()) render(shown);
    });
    panels.forEach((el) => el?.firstElementChild && ro.observe(el.firstElementChild));
    document.fonts?.ready.then(() => {
      measure();
      if (isDesktop()) render(shown);
    });
    // Resizing changes the screen height (and the layout below lg), so scroll pixels no longer mean the
    // same pose. Put the page back at the same place in the walk and snap, instead of easing across it.
    const onResize = () => {
      const fromStack = !wasDesktop && isDesktop();
      measure();
      if (fromStack) window.scrollTo({ top: stackStop ? stopScrollTop(stackStop) : 0, behavior: "instant" });
      else if (isDesktop()) window.scrollTo({ top: streetTop + lastP * window.innerHeight, behavior: "instant" });
      update();
      if (!isDesktop()) return;
      shown = target;
      render(shown);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);
  return null;
}

