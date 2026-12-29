import type { Storyboard } from "./types";

// Placeholders for the Netlify preview, shown until a real storyboard is added.
const SAMPLES: [title: string, idea: string, file: string, pages: number][] = [
  ["Sample: Last Ferry", "A girl waits at an empty dock with two tickets.", "last-ferry", 4],
  ["Sample: Lost Umbrella", "A forgotten umbrella finds its way home in the rain.", "lost-umbrella", 3],
  ["Sample: Morning Routine", "Everything that can go wrong before 8 AM does.", "morning-routine", 2],
];

// Repeated to ten, so the page shows how that many look.
export const sampleStoryboards: Storyboard[] = Array.from({ length: 10 }, (_, i) => {
  const [title, idea, file, pages] = SAMPLES[i % SAMPLES.length];
  return {
    id: `sample-${i}`,
    position: i,
    title,
    idea,
    link: i === 0 ? "https://youtu.be/h5e5o-IDkX0" : "",
    pages: Array.from(
      { length: pages },
      (_, page) => `/media/sample-storyboards/${file}-${page + 1}.webp`,
    ),
  };
});
