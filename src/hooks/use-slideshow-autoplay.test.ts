import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { CarouselApi } from "@/components/ui/carousel";
import { useSlideshowAutoplay } from "./use-slideshow-autoplay";

function initializedCarousel() {
  const root = document.createElement("div");
  document.body.append(root);
  const autoplay = { play: vi.fn(), stop: vi.fn() };
  const listeners = new Map<string, () => void>();
  const api = {
    rootNode: () => root,
    plugins: () => ({ autoplay }),
    on: vi.fn((event: string, callback: () => void) => { listeners.set(event, callback); return api; }),
    off: vi.fn((event: string) => { listeners.delete(event); return api; }),
  };
  return { root, autoplay, listeners, api: api as unknown as CarouselApi };
}

describe("slideshow autoplay lifecycle", () => {
  it("keeps the plugin stable and never plays an uninitialized plugin when resuming", () => {
    const { api, root, autoplay } = initializedCarousel();
    const { result, rerender, unmount } = renderHook(({ paused }) => useSlideshowAutoplay(api, paused, false), { initialProps: { paused: false } });
    const plugins = result.current;
    expect(autoplay.play).toHaveBeenCalledTimes(1);
    rerender({ paused: true });
    expect(result.current).toBe(plugins);
    const calls = autoplay.play.mock.calls.length;
    rerender({ paused: false });
    expect(result.current).toBe(plugins);
    expect(autoplay.play).toHaveBeenCalledTimes(calls + 1);
    unmount(); root.remove();
  });

  it("stops for reduced motion and stays paused after hover and focus end", async () => {
    const { api, root, autoplay } = initializedCarousel();
    const { rerender, unmount } = renderHook(({ paused, reduced }) => useSlideshowAutoplay(api, paused, reduced), { initialProps: { paused: false, reduced: true } });
    expect(autoplay.play).not.toHaveBeenCalled();
    rerender({ paused: true, reduced: false });
    await act(async () => {
      root.dispatchEvent(new Event("mouseenter"));
      root.dispatchEvent(new Event("mouseleave"));
      root.dispatchEvent(new Event("focusout"));
    });
    expect(autoplay.play).not.toHaveBeenCalled();
    unmount(); root.remove();
  });

  it("pauses for hover and keyboard focus and resumes only when both leave", async () => {
    const { api, root, autoplay } = initializedCarousel();
    const link = document.createElement("a"); link.href = "#"; root.append(link);
    const { unmount } = renderHook(() => useSlideshowAutoplay(api, false, false));
    act(() => { root.dispatchEvent(new Event("mouseenter")); link.focus(); });
    const calls = autoplay.play.mock.calls.length;
    act(() => { root.dispatchEvent(new Event("mouseleave")); });
    expect(autoplay.play).toHaveBeenCalledTimes(calls);
    await act(async () => { link.blur(); });
    expect(autoplay.play).toHaveBeenCalledTimes(calls + 1);
    unmount(); root.remove();
  });

  it("waits for the carousel API and discards queued focus work after unmount", async () => {
    const { api, root, autoplay } = initializedCarousel();
    const { rerender, unmount } = renderHook(({ ready }) => useSlideshowAutoplay(ready ? api : undefined, false, false), { initialProps: { ready: false } });
    expect(autoplay.play).not.toHaveBeenCalled();
    rerender({ ready: true });
    const calls = autoplay.play.mock.calls.length;
    await act(async () => { root.dispatchEvent(new Event("focusout")); unmount(); });
    expect(autoplay.play).toHaveBeenCalledTimes(calls);
    root.remove();
  });
});