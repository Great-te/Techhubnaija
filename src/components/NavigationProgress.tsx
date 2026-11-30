import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { startTabSpinner, stopTabSpinner } from "@/lib/tabSpinner";

export default function NavigationProgress() {
  const location = useLocation();
  const [active, setActive] = useState(false);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    setActive(true);
    startTabSpinner();
    const timer = window.setTimeout(() => {
      setActive(false);
      stopTabSpinner();
    }, 1400);
    return () => {
      window.clearTimeout(timer);
      stopTabSpinner();
    };
  }, [location.pathname, location.search, location.hash]);

  return (
    <>
      <div className={`navigation-progress-track ${active ? "is-active" : ""}`} aria-hidden="true">
        <span className="navigation-progress-bar" />
      </div>
      <div className={`navigation-progress-spinner ${active ? "is-active" : ""}`} aria-hidden="true" />
    </>
  );
}
