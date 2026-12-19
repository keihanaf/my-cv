"use client";

import IconButton from "@mui/material/IconButton";
import { useColorScheme } from "@mui/material/styles";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import { useAnimate } from "motion/react-mini";

export function ThemeToggle({ label }: { label: string }) {
  const { mode, setMode } = useColorScheme();
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const dark = mode === "dark";

  function toggle() {
    setMode(dark ? "light" : "dark");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void animate(
        scope.current,
        { transform: ["rotate(-32deg)", "rotate(0deg)"] },
        { duration: 0.26, ease: "easeOut" },
      );
    }
  }

  return (
    <IconButton
      className="theme-toggle"
      aria-pressed={dark}
      aria-label={label}
      onClick={toggle}
    >
      <span ref={scope}>
        <DarkModeOutlined className="moon" />
        <LightModeOutlined className="sun" />
      </span>
    </IconButton>
  );
}
