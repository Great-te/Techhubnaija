import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { startTabSpinner, stopTabSpinner } from "@/lib/tabSpinner";

export default function NavigationProgress() {
  const location = useLocation();
  const [active, setActive] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);
  const previousLocationKey = useRef(location.key);

  const finishProgress = useCallback(() => {
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current);
      timerRef.current = undefined;
    }
    setActive(false);
    stopTabSpinner();
  }, []);

  const activateProgress = useCallback((duration = 650) => {
    setActive(true);
    startTabSpinner();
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
    const handlePointerDown = () => activateProgress(650);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.repeat && (event.key === "Enter" || event.key === " ")) activateProgress(650);
    };
    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [activateProgress]);

  useEffect(() => () => {
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    stopTabSpinner();
  }, []);

  return (
    <>
      <div className={`navigation-progress-track ${active ? "is-active" : ""}`} aria-hidden="true">
        <span className="navigation-progress-bar" />
      </div>
      <div className={`navigation-progress-spinner ${active ? "is-active" : ""}`} aria-hidden="true" />
    </>
  );
}
