import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { startTabSpinner, stopTabSpinner } from "@/lib/tabSpinner";

export default function NavigationProgress() {
  const location = useLocation();

  useEffect(() => {
    startTabSpinner();
    const timer = window.setTimeout(stopTabSpinner, 450);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search, location.hash]);

  return null;
}
