"use client";

import { useRef, useState, type ReactNode } from "react";

export default function Footnote({ number, text }: { number: number; text: ReactNode }) {
  const marker = useRef<HTMLAnchorElement>(null);
  const [placement, setPlacement] = useState<"above" | "below" | null>(null);

  function preview() {
    const top = marker.current!.getBoundingClientRect().top;
    setPlacement(top > window.innerHeight / 2 ? "above" : "below");
  }

  return (
    <span
      className="footnote"
      onMouseLeave={() => setPlacement(null)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPlacement(null);
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          if (!placement) return;
          marker.current?.focus();
          setPlacement(null);
        }
      }}
    >
      <sup className="margin-ref">
        <a href={`#margin-${number}`} id={`margin-ref-${number}`} aria-label={`Note ${number}`}>[{number}]</a>
      </sup>
      <span className="margin-note" role="note" id={`margin-${number}`}>
        <a href={`#margin-ref-${number}`} aria-label={`Back to reference ${number}`}>{number}.</a>
        {text}
      </span>
      <sup className="inline-ref">
        <a
          ref={marker}
          id={`ref-${number}`}
          href={`#note-${number}`}
          aria-label={`Footnote ${number}`}
          aria-expanded={!!placement}
          onPointerEnter={event => { if (event.pointerType === "mouse") preview(); }}
          onFocus={event => {
            if (event.target.matches(":focus-visible")) preview();
          }}
          onClick={event => {
            if (event.detail && window.matchMedia("(hover: none)").matches) {
              event.preventDefault();
              event.currentTarget.focus();
              if (placement) setPlacement(null);
              else preview();
            }
          }}
        >[{number}]</a>
      </sup>
      {placement && (
        <span className={`note-preview ${placement}`}>
          {text} <a href={`#note-${number}`} onClick={() => setPlacement(null)}>↓ footnote</a>
        </span>
      )}
    </span>
  );
}
