"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Item = {
  id: string;
  title: string;
  image: string;
  image_alt: string;
  link?: string;
  /** A line under the title. */
  text?: string;
  /** How much is inside, such as "4 pages". */
  count?: string;
};

const KINDS = {
  films: { heading: "Short films", noun: "short film", className: "carousel on-black" },
  photos: { heading: "Photos", noun: "photo", className: "carousel" },
  storyboards: { heading: "Storyboards", noun: "storyboard", className: "carousel on-mist" },
};

function Arrow({ label, path, onClick }: { label: string; path: string; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d={path} />
      </svg>
    </button>
  );
}

/** One row of films, photos or storyboards. The slide at the left edge is the current one. */
export function Carousel({
  kind,
  items,
  onOpen,
}: {
  kind: keyof typeof KINDS;
  items: Item[];
  /** Called when the current slide is clicked, for items that open on the page. */
  onOpen?: (index: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  if (items.length === 0) return null;

  const films = kind === "films";
  const { heading, noun, className } = KINDS[kind];
  const current = items[Math.min(index, items.length - 1)];

  const slides = () => Array.from(track.current!.children) as HTMLElement[];

  const show = (to: number) => {
    const all = slides();
    const target = all[(to + items.length) % items.length];
    track.current!.scrollTo({
      left: target.offsetLeft - all[0].offsetLeft,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const onScroll = () => {
    const all = slides();
    const step = all.length > 1 ? all[1].offsetLeft - all[0].offsetLeft : 1;
    setIndex(
      Math.min(items.length - 1, Math.round(track.current!.scrollLeft / step)),
    );
  };

  return (
    <div className={className}>
      <div className="carousel-head wrap">
        <h3 className="display">{heading}</h3>
        <div className="carousel-arrows">
          <Arrow
            label={`Previous ${noun}`}
            path="M20 12 H5 M11 5 L4 12 L11 19"
            onClick={() => show(index - 1)}
          />
          <Arrow
            label={`Next ${noun}`}
            path="M4 12 H19 M13 5 L20 12 L13 19"
            onClick={() => show(index + 1)}
          />
        </div>
      </div>

      <div
        ref={track}
        className={`carousel-track ${kind}`}
        role="group"
        aria-label={heading}
        onScroll={onScroll}
      >
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`carousel-slide ${i === index ? "current" : ""}`}
            aria-label={`${i !== index ? "Show" : onOpen ? "Open" : item.link ? "Watch" : "Show"} ${item.title}`}
            onClick={() => {
              if (i !== index) show(i);
              else if (onOpen) onOpen(i);
              else if (item.link) window.open(item.link, "_blank", "noopener");
            }}
          >
            <Image
              src={item.image}
              alt={item.image_alt}
              fill
              sizes={films ? "(max-width: 1225px) 80vw, 980px" : "(max-width: 838px) 74vw, 620px"}
            />
            {films && (
              <svg aria-hidden="true" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="20" fill="#fff" />
                <path d="M15.5 11.5 L29.5 20 L15.5 28.5 Z" fill="#0A0A0A" />
              </svg>
            )}
          </button>
        ))}
      </div>

      <div className="wrap">
        <div className="carousel-bar">
          <div
            style={{
              width: `${100 / items.length}%`,
              marginLeft: `${(100 * index) / items.length}%`,
            }}
          />
        </div>
        <div className="carousel-caption">
          <div>
            <h4 aria-live="polite">{current.title}</h4>
            {current.text && <p>{current.text}</p>}
          </div>
          {onOpen ? (
            <div className="carousel-open">
              <p>{current.count}</p>
              <button type="button" className="button" onClick={() => onOpen(items.indexOf(current))}>
                Open {noun}
              </button>
            </div>
          ) : current.link ? (
            <a className="button" href={current.link} target="_blank" rel="noopener">
              Watch film
            </a>
          ) : (
            <p>
              {index + 1} of {items.length}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
