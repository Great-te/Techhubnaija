import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { startTabSpinner, stopTabSpinner } from "@/lib/tabSpinner";

export default function NavigationProgress() {
  const location = useLocation();
  const [active, setActive] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  const activateProgress = useCallback(() => {
    setActive(true);
    startTabSpinner();

    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setActive(false);
      stopTabSpinner();
      timerRef.current = undefined;
    }, 1800);
  }, []);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  // Start on every route change and every user click anywhere in the app,
  // including category filters and controls that do not change the URL.
  useEffect(() => {
    activateProgress();
  }, [location.pathname, location.search, location.hash, activateProgress]);

  useEffect(() => {
    // Start immediately on mouse, touch, pen, and keyboard activation.
    const handlePointerDown = () => activateProgress();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") activateProgress();
    };

    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [activateProgress]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current);
      }
      stopTabSpinner();
    };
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
