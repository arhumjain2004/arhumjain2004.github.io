import { useState, useRef, useEffect } from "react";
import { Moon, Sun, Menu, X, FileText } from "lucide-react";
import { profile } from "./data";
const links = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Skills",
  "Education",
  "Contact",
];
export default function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  const [active, setActive] = useState("Home");
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = links.map((label) =>
      document.getElementById(label.toLowerCase()),
    );
    let offsets: number[] = [];
    function update() {
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const index = offsets.findLastIndex((top) => top <= window.scrollY + 105);
      setActive(bottom ? "Contact" : links[Math.max(index, 0)]);
    }
    function measure() {
      offsets = sections.map((section) => section?.offsetTop ?? Infinity);
      update();
    }
    measure();
    const observer = new ResizeObserver(measure);
    document
      .querySelectorAll("main section")
      .forEach((section) => observer.observe(section));
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
  function toggle() {
    setOpen(false);
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.theme = theme;
    } catch {
      /* Storage may be disabled. */
    }
    setDark(!dark);
  }
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap flex items-center gap-3">
        <a
          className="brand flex items-center gap-2.5"
          href="#home"
          onClick={() => setOpen(false)}
        >
          <img src="/favicon.svg" alt="" width="35" height="35" />
          {profile.name}
        </a>
        <button
          className="menu icon"
          aria-controls="links"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          ref={trigger}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="links" className={open ? "open" : ""} aria-label="Main">
          {links.map((label) => (
            <a
              key={label}
              href={"#" + label.toLowerCase()}
              aria-current={active === label ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          className="theme icon"
          aria-label={dark ? "Use light theme" : "Use dark theme"}
          onClick={toggle}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        {__RESUME__ && (
          <a className="btn small navResume" href={__RESUME__}>
            <FileText />
            Resume
          </a>
        )}
      </div>
    </header>
  );
}
