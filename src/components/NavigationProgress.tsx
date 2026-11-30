import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { startTabSpinner, stopTabSpinner } from "@/lib/tabSpinner";

export default function NavigationProgress() {
  const location = useLocation();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
    startTabSpinner();
    const timer = window.setTimeout(() => {
      setActive(false);
      stopTabSpinner();
    }, 700);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search, location.hash]);

  return (
    <div className={`navigation-progress-track ${active ? "is-active" : ""}`} aria-hidden="true">
      <span className="navigation-progress-bar" />
    </div>
  );
}
