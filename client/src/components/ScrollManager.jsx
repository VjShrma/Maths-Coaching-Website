import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash.length > 1) {
      let tries = 0;
      const timer = setInterval(() => {
        tries += 1;
        const el = document.querySelector(location.hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          clearInterval(timer);
        } else if (tries > 20) {
          clearInterval(timer);
        }
      }, 50);
      return () => clearInterval(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);

  return null;
}