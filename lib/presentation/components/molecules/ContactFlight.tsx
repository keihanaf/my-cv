"use client";

import { useEffect } from "react";
import { useAnimate } from "motion/react-mini";
import { PaperPlane } from "../atoms/PaperPlane";

function center(element: Element, scrollDelta = 0) {
  const box = element.getBoundingClientRect();
  return {
    x: box.left + box.width / 2,
    y: box.top + box.height / 2 - scrollDelta,
  };
}

// Measure the two resting positions once. The browser follows the same curve
// in either direction, independently of native fragment navigation.
function route(link: HTMLAnchorElement, returning: boolean) {
  const seal = document.querySelector(
    '.portrait[data-reversed="false"] .seal-plane',
  );
  const signature = document.querySelector(".sign-off > svg circle");
  const footer = document.getElementById("contact");
  const header = document.querySelector(".masthead");
  if (!signature || !footer || !header) return;

  const {
    clientWidth: width,
    clientHeight: height,
    scrollHeight,
  } = document.documentElement;
  const top = header.getBoundingClientRect().height;
  const footerTop = footer.getBoundingClientRect().top + scrollY;
  const bottom = Math.min(scrollHeight - height, footerTop - top);
  if (Math.abs(scrollY - (returning ? 0 : bottom)) < 32) return;

  const from = center(
    seal ?? document.querySelector(".turn-stamp span") ?? link,
    returning ? -scrollY : 0,
  );
  const to = center(signature, returning ? 0 : bottom - scrollY);
  if (from.y < top || from.y > height || (!seal && !returning)) {
    const origin = center(link);
    from.x = origin.x || width / 2;
    from.y = Math.max(top, origin.y);
  }
  if (returning && (to.y < top || to.y > height)) return;
  // In landscape the signature may sit below the fold. Aim for the airmail stripe.
  if (to.y > height) to.y = footerTop - bottom + 4;

  // The small loop bends inwards from the signature in both writing directions.
  const r = Math.min(width * 0.1, height * 0.085, 72);
  const inset = to.x < width / 2 ? r : -r;
  const x = to.x + 1.5 * inset;
  const y = Math.max(top + 1.5 * r, to.y - 2.6 * r);
  const lift = Math.max(28, Math.min(width - 28, from.x - 2 * inset));
  const path = [
    `M${from.x} ${from.y}`,
    `C${lift} ${Math.max(top, from.y - 2 * r)} ${x + 2 * inset} ${y + r} ${x} ${y}`,
    `c${-2 * inset} ${-r} ${-0.2 * inset} ${-2 * r} 0 0`,
    `S${to.x + 2 * inset} ${to.y - r} ${to.x} ${to.y}`,
  ];
  return `path("${path.join(" ")}")`;
}

export function ContactFlight() {
  const [scope, animate] = useAnimate<HTMLDivElement>();

  useEffect(() => {
    const layer = scope.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!CSS.supports("offset-path", 'path("M0 0L1 1")')) return;

    let active: AbortController | undefined;

    function launch(event: MouseEvent) {
      active?.abort();
      if (
        reduced.matches ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        !(event.target instanceof Element)
      )
        return;
      const link = event.target.closest<HTMLAnchorElement>(
        'a[href="#contact"], a[href="#top"]',
      );
      if (!link) return;
      const returning = link.hash === "#top";
      const curve = route(link, returning);
      if (!curve) return;

      layer.style.setProperty("--route", curve);
      layer.dataset.returning = String(returning);
      const flight = animate(
        ":scope > *",
        {
          offsetDistance: returning ? ["100%", "0%"] : ["0%", "100%"],
          opacity: [0, 1, 1, 1, 1, 0],
        },
        { duration: 0.96, ease: [0.26, 0.1, 0.38, 1], delay: (i) => i * 0.024 },
      );

      // Keep interruption listeners and the fixed layer alive only while flying.
      const controller = new AbortController();
      active = controller;
      const { signal } = controller;
      const stop = () => controller.abort();
      signal.addEventListener(
        "abort",
        () => {
          flight.cancel();
          delete layer.dataset.returning;
          layer.style.removeProperty("--route");
          active = undefined;
        },
        { once: true },
      );
      reduced.addEventListener("change", stop, { signal });
      for (const type of [
        "resize",
        "pagehide",
        "keydown",
        "wheel",
        "touchstart",
      ]) {
        window.addEventListener(type, stop, { passive: true, signal });
      }
      void flight.finished.then(stop);
    }

    document.addEventListener("click", launch);
    return () => {
      document.removeEventListener("click", launch);
      active?.abort();
    };
  }, [scope, animate]);

  return (
    <div className="mail-flight" aria-hidden="true" ref={scope}>
      <svg
        viewBox="32 34 72 72"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g transform="rotate(40 68 70)">
          <PaperPlane />
        </g>
      </svg>
      {Array.from({ length: 6 }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}
