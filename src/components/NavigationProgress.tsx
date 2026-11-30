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
    }, 1300);
  }, []);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  // Route changes and in-page actions both activate the loading indicators.
  useEffect(() => {
    activateProgress();
  }, [location.pathname, location.search, location.hash, activateProgress]);

  useEffect(() => {
    const handleActionClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const control = target.closest(
        'a, button, [role="button"], select, input[type="submit"], input[type="button"]'
      );
      if (!control || control.getAttribute("aria-disabled") === "true") return;
      if (control instanceof HTMLButtonElement && control.disabled) return;

      activateProgress();
    };

    document.addEventListener("click", handleActionClick, true);
    return () => document.removeEventListener("click", handleActionClick, true);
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
