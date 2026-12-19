"use client";

import { useState, type ReactNode } from "react";
import FlipCameraAndroidOutlined from "@mui/icons-material/FlipCameraAndroidOutlined";

type PortraitStampProps = {
  children: ReactNode;
  label: string;
  reverseLabel: string;
};

export function PortraitStamp({
  children,
  label,
  reverseLabel,
}: PortraitStampProps) {
  const [reversed, setReversed] = useState(false);
  return (
    <div className="portrait" data-reversed={reversed} dir="ltr">
      {children}
      <button
        type="button"
        className="turn-stamp"
        aria-label={label}
        aria-pressed={reversed}
        title={reversed ? reverseLabel : label}
        onClick={() => setReversed((value) => !value)}
      >
        <span>
          <FlipCameraAndroidOutlined />
        </span>
      </button>
    </div>
  );
}
