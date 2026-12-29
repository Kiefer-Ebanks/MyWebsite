type Row = { id: string; position: number };

export type Slide = Row & {
  name: string;
  heading: string;
  body: string;
  goals: string[];
  image: string;
  image_alt: string;
  image_focus: string;
};

export type Project = Row & {
  title: string;
  date: string;
  summary: string;
  /** The longer text, kept in /admin. The site shows the summary. */
  description: string;
  tech: string[];
  link: string;
  image: string;
  image_alt: string;
  image_focus: string;
  featured: boolean;
};

export type Skill = Row & {
  name: string;
  category: "languages" | "tools";
  icon: string;
};

export type Job = Row & {
  title: string;
  company: string;
  location: string;
  date: string;
  bullets: string[];
};

export type Film = Row & {
  title: string;
  link: string;
  image: string;
  image_alt: string;
};

export type Photo = Row & {
  title: string;
  image: string;
  image_alt: string;
};

export type Storyboard = Row & {
  title: string;
  idea: string;
  /** The finished film, if there is one. */
  link: string;
  /** Pictures of the pages, in reading order. The first is the cover. */
  pages: string[];
};

export type Settings = {
  id: number;
  description: string;
  contact_text: string;
  email: string;
  linkedin: string;
  github: string;
  resume_pdf: string;
  resume_pages: string[];
};

export type Content = {
  slides: Slide[];
  projects: Project[];
  skills: Skill[];
  jobs: Job[];
  films: Film[];
  photos: Photo[];
  storyboards: Storyboard[];
  settings: Settings;
};

export type TableName = Exclude<keyof Content, "settings">;
