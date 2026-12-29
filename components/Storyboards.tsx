"use client";

import { useState } from "react";
import type { Storyboard } from "@/lib/types";
import { Carousel } from "./Carousel";
import { StoryboardViewer } from "./StoryboardViewer";

/** One cover for each storyboard. Clicking the current one opens its pages. */
export function Storyboards({ storyboards }: { storyboards: Storyboard[] }) {
  const [open, setOpen] = useState<Storyboard | null>(null);

  return (
    <>
      <Carousel
        kind="storyboards"
        items={storyboards.map(({ id, title, idea, pages }) => ({
          id,
          title,
          text: idea,
          count: pages.length === 1 ? "1 page" : `${pages.length} pages`,
          image: pages[0],
          image_alt: `First page of the ${title} storyboard`,
        }))}
        onOpen={(index) => setOpen(storyboards[index])}
      />
      {open && <StoryboardViewer storyboard={open} onClose={() => setOpen(null)} />}
    </>
  );
}
