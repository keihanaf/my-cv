"use client";

import { useEffect, useRef, useState } from "react";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import IconButton from "@mui/material/IconButton";
import { codeFiles } from "@/lib/infrastructure/data/code-samples";

type Labels = { title: string; copy: string; copied: string; failed: string };
type Highlight = (code: string) => string;

export function CodeShowcase({ labels }: { labels: Labels }) {
  const [active, setActive] = useState(0);
  const [feedback, setFeedback] = useState<"copied" | "failed" | null>(null);
  const [highlight, setHighlight] = useState<Highlight>();
  const viewer = useRef<HTMLDivElement>(null);
  const file = codeFiles[active];

  useEffect(() => {
    if (!viewer.current || !("IntersectionObserver" in window)) return;
    let disposed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void import("../../highlight")
          .then(({ highlightTypeScript }) => {
            if (!disposed) setHighlight(() => highlightTypeScript);
          })
          .catch(() => {
            /* Keep the pre-rendered plain text available offline. */
          });
      },
      { rootMargin: "300px" },
    );
    observer.observe(viewer.current);
    return () => {
      disposed = true;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 2600);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(file.code);
      setFeedback("copied");
    } catch {
      setFeedback("failed");
    }
  }

  return (
    <div className="showcase" ref={viewer} dir="ltr">
      <div className="editor">
        <div className="editor-bar">
          <select
            aria-label={labels.title}
            value={active}
            onChange={(event) => {
              setActive(Number(event.target.value));
              setFeedback(null);
            }}
          >
            {codeFiles.map((item, index) => (
              <option key={item.path} value={index}>
                {item.name}
              </option>
            ))}
          </select>
          <span className="file-path">{file.path}</span>
          <IconButton aria-label={labels.copy} onClick={copy} className="copy">
            {feedback === "copied" ? <CheckRounded /> : <ContentCopyRounded />}
          </IconButton>
        </div>
        <pre key={file.path} aria-label={file.path} tabIndex={0}>
          {highlight ? (
            <code dangerouslySetInnerHTML={{ __html: highlight(file.code) }} />
          ) : (
            <code>{file.code}</code>
          )}
        </pre>
      </div>
      <p className="feedback" role="status" dir="auto">
        {feedback && labels[feedback]}
      </p>
      <p lang="en">{file.description}</p>
      <p className="stack" lang="en">
        {file.patterns.join(" / ")}
      </p>
    </div>
  );
}
