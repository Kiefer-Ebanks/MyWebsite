"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Slide } from "@/lib/types";

export function Hero({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0);
  // The other photos wait until the page has loaded, so the first one is fast.
  const [loadRest, setLoadRest] = useState(false);

  useEffect(() => {
    const start = () => setLoadRest(true);
    if (document.readyState === "complete") {
      const timer = setTimeout(start);
      return () => clearTimeout(timer);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <section className="hero wrap" aria-label="About me">
      <h1>
        Kiefer
        <br />
        Ebanks
      </h1>

      <div className="hero-media">
        <div className="hero-photo">
          <div className="hero-frame">
            {slides.map(
              (slide, i) =>
                (i === 0 || loadRest) && (
                  <Image
                    key={slide.id}
                    className={i === current ? "current" : ""}
                    src={slide.image}
                    alt={slide.image_alt}
                    aria-hidden={i !== current}
                    fill
                    sizes="(max-width: 860px) 90vw, 46vw"
                    quality={85}
                    style={{ objectPosition: slide.image_focus }}
                    {...(i === 0
                      ? { preload: true, fetchPriority: "high" }
                      : { loading: "eager", fetchPriority: "low" })}
                  />
                ),
            )}
          </div>
        </div>
        <div className="hero-tabs">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              aria-pressed={i === current}
              onClick={() => {
                setLoadRest(true);
                setCurrent(i);
              }}
            >
              <Image
                src={slide.image}
                alt=""
                width={240}
                height={160}
                sizes="(max-width: 860px) 18vw, 9vw"
                style={{ objectPosition: slide.image_focus }}
              />
              <span>{slide.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="hero-text" aria-live="polite">
        {slides.map((slide, i) => (
          <div key={slide.id} className={i === current ? "current" : ""}>
            <p className="scene">
              Scene {String(i + 1).padStart(2, "0")}: {slide.name}
            </p>
            <h2>{slide.heading}</h2>
            {slide.body && <p>{slide.body}</p>}
            {slide.goals.length > 0 && (
              <ul>
                {slide.goals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
