import React, { useEffect, useState } from "react";
import { Icon } from "./Icons";

export const SECTIONS = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "user" },
  { id: "services", label: "What I do", icon: "code" },
  { id: "work", label: "Work", icon: "work" },
  { id: "education", label: "Education", icon: "edu" },
  { id: "projects", label: "Projects", icon: "projects" },
  { id: "portfolio", label: "Portfolio", icon: "portfolio" },
  { id: "contact", label: "Contact", icon: "mail" },
];

const Nav = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // highlight the section in the middle of the screen
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* desktop: fixed black sidebar */}
      <nav
        aria-label="Sections"
        className="fixed inset-y-0 left-0 z-20 hidden w-nav items-center justify-center bg-black md:flex"
      >
        <ul className="flex flex-col gap-[30px]">
          {SECTIONS.map(({ id, label, icon }) => (
            <li key={id} className="animate-zoom-in">
              <a
                href={`#${id}`}
                aria-label={label}
                aria-current={active === id ? "true" : undefined}
                className={`group relative grid h-10 w-10 place-items-center transition hover:scale-110 hover:text-white ${
                  active === id
                    ? "text-white before:absolute before:-left-7 before:bottom-2 before:top-2 before:w-[3px] before:bg-white"
                    : "text-[#8a8a8a]"
                }`}
              >
                <Icon name={icon} className="h-[22px] w-[22px]" />
                <span className="pointer-events-none absolute left-[54px] -translate-x-1.5 whitespace-nowrap border-2 border-black bg-white px-2.5 py-[7px] text-[11px] font-semibold uppercase leading-none tracking-wide text-black opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100">
                  {label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* mobile: top bar + full-screen menu */}
      <div className="fixed inset-x-0 top-0 z-30 flex h-[60px] items-center justify-between bg-black px-4 md:hidden">
        <a href="#home" className="animate-fade-in text-[22px] font-black text-white no-underline">
          Pooja Garva
        </a>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mob-menu"
          className="grid h-9 w-9 place-items-center text-white"
        >
          <Icon name={open ? "close" : "menu"} className="h-[26px] w-[26px]" />
        </button>
      </div>
      <div
        id="mob-menu"
        className={`fixed inset-x-0 bottom-0 top-[60px] z-[29] flex flex-col items-center justify-center gap-[18px] bg-black transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {SECTIONS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="text-xl font-semibold text-white no-underline"
          >
            {label}
          </a>
        ))}
      </div>
    </>
  );
};

export default Nav;
