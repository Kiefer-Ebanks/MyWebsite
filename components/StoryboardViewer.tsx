"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Storyboard } from "@/lib/types";

function Icon({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d={path} />
    </svg>
  );
}

/** Full-screen pages of one storyboard. Swipe, use the arrows, or click a page to enlarge it. */
export function StoryboardViewer({
  storyboard,
  onClose,
}: {
  storyboard: Storyboard;
  onClose: () => void;
}) {
  const { title, pages, link } = storyboard;
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
      element.close();
    };
  }, []);

  const show = (to: number) => {
    if (to < 0 || to >= pages.length) return;
    setZoomed(false);
    track.current!.scrollTo({
      left: to * track.current!.clientWidth,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  const onScroll = () => {
    const { scrollLeft, clientWidth } = track.current!;
    const next = Math.round(scrollLeft / clientWidth);
    if (next === index) return;
    setIndex(next);
    setZoomed(false);
  };

  /** Enlarges the page around the spot that was clicked, or shrinks it back. */
  const toggleZoom = (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const box = button.getBoundingClientRect();
    // A key press has no position, so start from the top left of the page.
    const [x, y] =
      event.detail === 0
        ? [0, 0]
        : [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height];
    setZoomed(!zoomed);
    if (zoomed) return;
    requestAnimationFrame(() => {
      const view = button.parentElement!;
      view.scrollTo({
        left: x * button.offsetWidth - view.clientWidth / 2,
        top: y * button.offsetHeight - view.clientHeight / 2,
        behavior: "instant",
      });
    });
  };

  return (
    <dialog
      ref={dialog}
      className="viewer on-black"
      aria-label={`${title} storyboard`}
      onClose={onClose}
      onKeyDown={(event) => {
        // Enlarged pages scroll with the arrow keys instead.
        if (zoomed) return;
        if (event.key === "ArrowLeft") show(index - 1);
        else if (event.key === "ArrowRight") show(index + 1);
        else return;
        event.preventDefault();
      }}
    >
      <div className="viewer-bar">
        <h4>{title}</h4>
        {link && (
          <a className="button" href={link} target="_blank" rel="noopener">
            Watch film
          </a>
        )}
        <button type="button" className="viewer-button" aria-label="Close" onClick={() => dialog.current!.close()}>
          <Icon path="M5 5 L19 19 M19 5 L5 19" />
        </button>
      </div>

      <div ref={track} className={zoomed ? "viewer-track zoomed" : "viewer-track"} onScroll={onScroll}>
        {pages.map((page, i) => (
          <div key={page} className="viewer-page" inert={i !== index}>
            <button
              type="button"
              aria-label={zoomed ? "Shrink page" : "Enlarge page"}
              aria-pressed={zoomed && i === index}
              onClick={toggleZoom}
            >
              <Image
                src={page}
                alt={`${title} storyboard, page ${i + 1} of ${pages.length}`}
                width={2400}
                height={1800}
                quality={85}
                loading={Math.abs(i - index) <= 1 ? "eager" : "lazy"}
                sizes="(max-width: 1100px) 1100px, 100vw"
              />
            </button>
          </div>
        ))}
      </div>

      <div className="viewer-bar">
        <p aria-live="polite">
          Page {index + 1} of {pages.length}
        </p>
        <p className="viewer-hint">{zoomed ? "Tap or click to shrink" : "Tap or click to enlarge"}</p>
        {pages.length > 1 && (
          <div className="viewer-arrows">
            <button type="button" className="viewer-button" aria-label="Previous page" aria-disabled={index === 0} onClick={() => show(index - 1)}>
              <Icon path="M20 12 H5 M11 5 L4 12 L11 19" />
            </button>
            <button type="button" className="viewer-button" aria-label="Next page" aria-disabled={index === pages.length - 1} onClick={() => show(index + 1)}>
              <Icon path="M4 12 H19 M13 5 L20 12 L13 19" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
