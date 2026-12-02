import { useLocation, useNavigate } from "react-router-dom";

// Handles links like "/", "/courses", "/#about" and "#contact".
export default function useSectionNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (e, to) => {
    e.preventDefault();
    console.log("nav click:", to); // temporary, remove once it works

    const [path, hash] = to.split("#");
    const targetPath = path || pathname; // no path means stay on this page

    const scrollNow = () => {
      if (hash) {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    if (targetPath === pathname) {
      scrollNow();
    } else {
      navigate(targetPath);
      setTimeout(scrollNow, 150);
    }
  };
}