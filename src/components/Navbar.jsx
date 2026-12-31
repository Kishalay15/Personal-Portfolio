import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { nav, resume } from "../data";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape" || !document.querySelector("#menu")) return;
      setOpen(false);
      menuButton.current.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const links = (className) => [
    ...nav.map((id) => (
      <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={className}>{id}</a>
    )),
    <a key="resume" href={resume} download="Kishalay_Lahiri_Resume.pdf" onClick={() => setOpen(false)} className={className}>resume</a>,
  ];

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <nav className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-4">
        <a href="#home" onClick={() => setOpen(false)} className="no-underline" aria-label="Kishalay Lahiri, back to top">
          <span className="text-green">kishalay</span> <span className="text-muted">~/</span>
        </a>
        <div className="hidden gap-4 text-sm md:flex">{links("no-underline")}</div>
        <div className="flex gap-2">
          <ThemeToggle />
          <button ref={menuButton} type="button" className="btn md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? "close" : "menu"}
          </button>
        </div>
      </nav>
      {open && (
        <div id="menu" className="flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-t border-line px-4 pb-2 md:hidden">
          {links("flex min-h-11 items-center no-underline")}
        </div>
      )}
    </header>
  );
};

export default Navbar;
