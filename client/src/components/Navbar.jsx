import { useState } from "react";
import { useLocation } from "react-router-dom";
import { TUTOR } from "../config/tutor";
import useSectionNav from "../hooks/useSectionNav";

const navLinks = [
  { label: "Home",         to: "/" },
  { label: "About",        to: "/#about" },
  { label: "Courses",      to: "/courses" },
  { label: "How it works", to: "/#online" },
  { label: "Contact",      to: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const goTo = useSectionNav();

  const handleClick = (e, to) => {
    setOpen(false);
    goTo(e, to);
  };

  const desktopClass = (to) =>
    "text-sm font-semibold tracking-wide transition-colors duration-200 pb-0.5 border-b-2 cursor-pointer " +
    (to === pathname
      ? "text-[#c9a84c] border-[#c9a84c]"
      : "text-gray-200 border-transparent hover:text-[#c9a84c] hover:border-[#c9a84c]");

  return (
    <nav className="bg-[#0a1628] border-b-[3px] border-[#c9a84c] sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between h-16">

        {/* Brand */}
        <a href="/" className="flex flex-col leading-tight" onClick={(e) => handleClick(e, "/")}>
          <span className="text-[#c9a84c] font-bold text-lg tracking-wide font-serif">
            {TUTOR.name}
          </span>
          <span className="text-[#7a9bbf] text-[0.65rem] tracking-widest uppercase">
            Maths Coaching · Class 6–10
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 list-none m-0 p-0">
          {navLinks.map(({ label, to }) => (
            <li key={label}>
              <a href={to} onClick={(e) => handleClick(e, to)} className={desktopClass(to)}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-[5px] p-1"
          aria-label="Toggle menu"
        >
          <span className={"block w-6 h-0.5 bg-[#c9a84c] transition-transform duration-300 " + (open ? "rotate-45 translate-y-[7px]" : "")} />
          <span className={"block w-6 h-0.5 bg-[#c9a84c] transition-opacity duration-300 " + (open ? "opacity-0" : "")} />
          <span className={"block w-6 h-0.5 bg-[#c9a84c] transition-transform duration-300 " + (open ? "-rotate-45 -translate-y-[7px]" : "")} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0e1f3a] border-t border-[#1e3a5f] px-6 pb-4 pt-2">
          {navLinks.map(({ label, to }) => (
            <a
              key={label}
              href={to}
              onClick={(e) => handleClick(e, to)}
              className="block py-3 border-b border-[#1e3a5f] text-sm font-semibold tracking-wide text-gray-200 hover:text-[#c9a84c] cursor-pointer"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}