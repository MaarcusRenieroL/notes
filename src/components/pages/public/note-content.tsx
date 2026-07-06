"use client";

import { useEffect, useRef } from "react";

// Renders pre-computed markdown HTML and progressively enhances every code
// block with a copy button once the renderer owns the code block markup.
export function NoteContent({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    root.querySelectorAll("pre").forEach((pre) => {
      if (pre.querySelector("button[data-copy]")) return;

      const button = document.createElement("button");
      button.type = "button";
      button.dataset.copy = "";
      button.textContent = "copy";
      button.className =
        "border-border/60 bg-card/70 text-muted-foreground hover:text-primary absolute right-2 top-2 border px-2 py-1 font-mono text-[11px] transition-colors";
      button.addEventListener("click", () => {
        const code = pre.querySelector("code")?.textContent ?? "";
        void navigator.clipboard?.writeText(code);
        button.textContent = "copied";
        window.setTimeout(() => {
          button.textContent = "copy";
        }, 1500);
      });

      pre.classList.add("relative");
      pre.appendChild(button);
    });
  }, [html]);

  return (
    <div
      ref={ref}
      className="prose dark:prose-invert prose-pre:relative max-w-none"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
