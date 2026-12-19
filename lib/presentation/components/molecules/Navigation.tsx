"use client";

import { useEffect, useRef, useState } from "react";
import MenuRounded from "@mui/icons-material/MenuRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import IconButton from "@mui/material/IconButton";

type Item = { id: string; label: string };

// The browser drives the distance on supported engines. Only direction
// changes and crossings of the top edge need a DOM write in that case.
function readingProgress(header: HTMLElement) {
  const course = header.querySelector<HTMLElement>(".flight-course");
  const nativeTimeline = CSS.supports(
    "animation-timeline",
    "scroll(root block)",
  );
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let previous = 0;
  let returning = false;

  return (position: number, limit: number) => {
    const atTop = position === 0;
    const wasAtTop = previous === 0;
    const movingUp = position < previous;
    if (atTop !== wasAtTop) header.toggleAttribute("data-lifted", !atTop);
    if (position !== previous && returning !== movingUp) {
      returning = movingUp;
      course?.toggleAttribute("data-returning", returning);
    }
    if (course && !nativeTimeline && !reduced.matches) {
      course.style.setProperty("--progress", (100 * position) / limit + "%");
    }
    previous = position;
  };
}

function useCurrentSection() {
  const [current, setCurrent] = useState("about");
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".masthead");
    const sections = Array.from(
      document.querySelectorAll("main > section, footer#contact"),
    );
    if (!header || !sections.length) return;

    // Measure only on layout changes. Scrolling just looks up the cached offsets.
    const progress = readingProgress(header);
    let limit = 1;
    let starts: number[] = [];
    let last = "";
    function update() {
      const position = Math.min(limit, Math.max(0, window.scrollY));
      progress(position, limit);
      const bottom = position >= limit - 2;
      const index = starts.findLastIndex((top) => top <= position);
      const visible = sections[index]?.id ?? "about";
      // Short final sections may share the same scroll position.
      const id = bottom
        ? location.hash === "#education"
          ? "education"
          : "contact"
        : visible;
      if (id === last) return;
      last = id;
      setCurrent(id === "mini-projects" ? "projects" : id);
    }
    const measure = () => {
      limit = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const offset =
        window.scrollY - header.getBoundingClientRect().height - 52;
      starts = sections.map(
        (section) => section.getBoundingClientRect().top + offset,
      );
      update();
    };
    const observer = new ResizeObserver(measure);
    for (const element of [header, ...sections]) observer.observe(element);
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", measure);
    };
  }, []);
  return current;
}

export function Navigation({
  items,
  label,
  menu,
}: {
  items: Item[];
  label: string;
  menu: string;
}) {
  const [open, setOpen] = useState(false);
  const current = useCurrentSection();
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <nav
      aria-label={label}
      className="navigation"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <IconButton
        ref={trigger}
        className="menu-toggle"
        aria-label={menu}
        aria-controls="sections"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <CloseRounded /> : <MenuRounded />}
      </IconButton>
      <ul id="sections" className="sections" data-open={open}>
        {items.map(({ id, label }) => (
          <li key={id}>
            <a
              href={"#" + id}
              onClick={() => setOpen(false)}
              aria-current={current === id ? "location" : undefined}
            >
              {label}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 44"
                preserveAspectRatio="none"
              >
                <path
                  pathLength="1"
                  d="M98 6C62 -1 9 5 4 22S53 44 91 37 120 10 84 7L62 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
