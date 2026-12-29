"use client";

import Image from "next/image";
import { useState } from "react";
import type { Storyboard } from "@/lib/types";
import { StoryboardViewer } from "./StoryboardViewer";

const SHOWN = 6;

export const pageCount = (storyboard: Storyboard) =>
  storyboard.pages.length === 1 ? "1 page" : `${storyboard.pages.length} pages`;

/** One cover for each storyboard. Clicking it opens the pages. */
export function Storyboards({ storyboards }: { storyboards: Storyboard[] }) {
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<Storyboard | null>(null);
  if (storyboards.length === 0) return null;

  return (
    <div className="storyboards wrap">
      <h3 className="display">Storyboards</h3>
      <ul id="storyboard-grid" className="storyboard-grid">
        {storyboards.map((storyboard, index) => (
          <li key={storyboard.id} hidden={index >= SHOWN && !showAll}>
            <button
              type="button"
              className="storyboard-card"
              aria-haspopup="dialog"
              onClick={() => setOpen(storyboard)}
            >
              <span className={storyboard.pages.length > 1 ? "storyboard-cover stack" : "storyboard-cover"}>
                <span>
                  <Image
                    src={storyboard.pages[0]}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 90vw, (max-width: 960px) 45vw, 420px"
                  />
                </span>
              </span>
              <span className="storyboard-title">{storyboard.title}</span>
              {storyboard.idea && <span className="storyboard-idea">{storyboard.idea}</span>}
              <span className="storyboard-count">{pageCount(storyboard)}</span>
            </button>
          </li>
        ))}
      </ul>
      {storyboards.length > SHOWN && (
        <button
          type="button"
          className="button"
          aria-expanded={showAll}
          aria-controls="storyboard-grid"
          onClick={(event) => {
            const button = event.currentTarget;
            setShowAll(!showAll);
            // Closing shortens the page a lot, so keep the person at the button.
            if (showAll) {
              requestAnimationFrame(() =>
                button.scrollIntoView({ block: "center", behavior: "instant" }),
              );
            }
          }}
        >
          {showAll ? "Show fewer storyboards" : `See all ${storyboards.length} storyboards`}
        </button>
      )}
      {open && <StoryboardViewer storyboard={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
