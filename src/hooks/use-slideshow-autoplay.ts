import { useEffect, useMemo } from "react";
import Autoplay from "embla-carousel-autoplay";
import type { CarouselApi } from "@/components/ui/carousel";

/** Keep one plugin mounted and control only the instance initialized by Embla. */
export function useSlideshowAutoplay(api: CarouselApi, paused: boolean, reducedMotion: boolean) {
  const plugins = useMemo(() => [Autoplay({
    delay: 7500,
    playOnInit: false,
    stopOnInteraction: true,
    stopOnMouseEnter: false,
    stopOnFocusIn: false,
  })], []);

  useEffect(() => {
    if (!api) return;
    const root = api.rootNode().closest<HTMLElement>('[aria-roledescription="carousel"]') ?? api.rootNode();
    const ownerDocument = root.ownerDocument;
    let alive = true;
    let hovered = root.matches(":hover");
    let dragging = false;
    const sync = () => {
      if (!alive) return;
      const autoplay = api.plugins().autoplay;
      if (!autoplay) return;
      const focused = root.contains(ownerDocument.activeElement);
      if (paused || reducedMotion || hovered || focused || dragging || ownerDocument.hidden) autoplay.stop();
      else autoplay.play();
    };
    const enter = () => { hovered = true; sync(); };
    const leave = () => { hovered = false; sync(); };
    const focusOut = () => { queueMicrotask(sync); };
    const pointerDown = () => { dragging = true; sync(); };
    const pointerUp = () => { dragging = false; sync(); };
    const destroy = () => { alive = false; };
    root.addEventListener("mouseenter", enter);
    root.addEventListener("mouseleave", leave);
    root.addEventListener("focusin", sync);
    root.addEventListener("focusout", focusOut);
    ownerDocument.addEventListener("visibilitychange", sync);
    api.on("pointerDown", pointerDown).on("pointerUp", pointerUp).on("reInit", sync).on("destroy", destroy);
    sync();
    return () => {
      alive = false;
      api.plugins().autoplay?.stop();
      root.removeEventListener("mouseenter", enter);
      root.removeEventListener("mouseleave", leave);
      root.removeEventListener("focusin", sync);
      root.removeEventListener("focusout", focusOut);
      ownerDocument.removeEventListener("visibilitychange", sync);
      api.off("pointerDown", pointerDown).off("pointerUp", pointerUp).off("reInit", sync).off("destroy", destroy);
    };
  }, [api, paused, reducedMotion]);

  return plugins;
}