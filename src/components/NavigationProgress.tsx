import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { startTabSpinner, stopTabSpinner } from "@/lib/tabSpinner";
import { useLocation } from "react-router-dom";

export default function NavigationProgress() {
  const location = useLocation();
  const [active, setActive] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);
  const previousLocationKey = useRef(location.key);
  const faviconTimerRef = useRef<number | undefined>(undefined);

  const finishProgress = useCallback(() => {
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current);
      timerRef.current = undefined;
    }
    setActive(false);
  }, []);

  const activateProgress = useCallback((duration = 650) => {
    setActive(true);
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(finishProgress, duration);
  }, [finishProgress]);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  // Only react to real SPA location changes; do not show a spinner on every mount.
  useEffect(() => {
    if (previousLocationKey.current === location.key) return;
    previousLocationKey.current = location.key;
    activateProgress(300);
  }, [location.key, activateProgress]);

  // If the document is still loading on first mount, stop exactly on window load.
  useEffect(() => {
    if (document.readyState === "complete") return;
    activateProgress(10000);
    const handleLoad = () => finishProgress();
    window.addEventListener("load", handleLoad, { once: true });
    return () => window.removeEventListener("load", handleLoad);
  }, [activateProgress, finishProgress]);

  useEffect(() => {
    const handlePointerDown = () => {
      activateProgress(650);
      startTabSpinner();
      if (faviconTimerRef.current !== undefined) window.clearTimeout(faviconTimerRef.current);
      faviconTimerRef.current = window.setTimeout(() => {
        stopTabSpinner();
        faviconTimerRef.current = undefined;
      }, 1500);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.repeat && (event.key === "Enter" || event.key === " ")) {
        activateProgress(650);
        startTabSpinner();
        if (faviconTimerRef.current !== undefined) window.clearTimeout(faviconTimerRef.current);
        faviconTimerRef.current = window.setTimeout(() => {
          stopTabSpinner();
          faviconTimerRef.current = undefined;
        }, 1500);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown, true);
      if (faviconTimerRef.current !== undefined) window.clearTimeout(faviconTimerRef.current);
      stopTabSpinner();
    };
  }, [activateProgress]);

  useEffect(() => () => {
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
  }, []);

  // Keep the slim colored progress line on the page and animate the browser-tab favicon on interaction.
  return (
    <div className={`navigation-progress-track ${active ? "is-active" : ""}`} aria-hidden="true">
      <span className="navigation-progress-bar" />
    </div>
  );
}
