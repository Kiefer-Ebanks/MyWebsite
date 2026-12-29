import type { TableName } from "@/lib/types";

export type Row = { id?: string; position: number; [key: string]: unknown };

type Base = { key: string; label: string; hint?: string; required?: boolean };

export type Field =
  | (Base & { type: "text" | "textarea" | "list" | "checkbox" })
  | (Base & { type: "select"; options: [value: string, label: string][] })
  | (Base & { type: "image"; focusKey?: string; icon?: boolean })
  | (Base & { type: "pages" });

export type Section = {
  table: TableName;
  label: string;
  /** What one item is called on buttons, such as "Add project". */
  noun: string;
  titleKey: string;
  subtitleKey?: string;
  /** The picture, or the list of pictures, that belongs to an item. */
  imageKey?: string;
  /** Items only trade places with others that share this value. */
  groupKey?: string;
  /** New items go to the top instead of the bottom. */
  newestFirst?: boolean;
  fields: Field[];
  empty: Record<string, unknown>;
};

const altField: Field = {
  key: "image_alt",
  label: "Picture description",
  type: "text",
  hint: "One short sentence saying what the picture shows, for Google and screen readers.",
};

export const SECTIONS: Section[] = [
  {
    table: "slides",
    label: "About me",
    noun: "slide",
    titleKey: "name",
    subtitleKey: "heading",
    imageKey: "image",
    fields: [
      { key: "name", label: "Tab name", type: "text", required: true },
      { key: "heading", label: "Heading", type: "text", required: true },
      { key: "body", label: "Text", type: "textarea" },
      { key: "goals", label: "Bullet points", type: "list" },
      { key: "image", label: "Photo", type: "image", focusKey: "image_focus", required: true },
      altField,
    ],
    empty: { name: "", heading: "", body: "", goals: [], image: "", image_alt: "", image_focus: "50% 50%" },
  },
  {
    table: "projects",
    label: "Projects",
    noun: "project",
    titleKey: "title",
    subtitleKey: "date",
    imageKey: "image",
    newestFirst: true,
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "date", label: "Date", type: "text" },
      { key: "featured", label: "Show among the first projects", type: "checkbox" },
      { key: "summary", label: "Short summary", type: "textarea", hint: "Shown on the project's card." },
      { key: "description", label: "Full description", type: "textarea", hint: "Kept here for you. The site shows the short summary." },
      { key: "tech", label: "Built with", type: "list" },
      {
        key: "link",
        label: "Link",
        type: "text",
        hint: "Where the card goes when clicked. Without one, the card isn't clickable.",
      },
      {
        key: "image",
        label: "Picture",
        type: "image",
        focusKey: "image_focus",
        hint: "Without one, the card shows the title in big letters.",
      },
      altField,
    ],
    empty: {
      title: "", date: "", featured: false, summary: "", description: "",
      tech: [], link: "", image: "", image_alt: "", image_focus: "50% 0%",
    },
  },
  {
    table: "skills",
    label: "Skills",
    noun: "skill",
    titleKey: "name",
    imageKey: "icon",
    groupKey: "category",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      {
        key: "category",
        label: "Group",
        type: "select",
        options: [
          ["languages", "Languages and frameworks"],
          ["tools", "Tools and technologies"],
        ],
      },
      { key: "icon", label: "Icon", type: "image", icon: true, hint: "An SVG looks sharpest." },
    ],
    empty: { name: "", category: "languages", icon: "" },
  },
  {
    table: "jobs",
    label: "Experience",
    noun: "job",
    titleKey: "title",
    subtitleKey: "company",
    newestFirst: true,
    fields: [
      { key: "title", label: "Job title", type: "text", required: true },
      { key: "company", label: "Company", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "date", label: "Dates", type: "text" },
      { key: "bullets", label: "What you did", type: "list" },
    ],
    empty: { title: "", company: "", location: "", date: "", bullets: [] },
  },
  {
    table: "films",
    label: "Short films",
    noun: "film",
    titleKey: "title",
    imageKey: "image",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "link", label: "YouTube link", type: "text", required: true },
      { key: "image", label: "Cover picture", type: "image", required: true },
      altField,
    ],
    empty: { title: "", link: "", image: "", image_alt: "" },
  },
  {
    table: "photos",
    label: "Photos",
    noun: "photo",
    titleKey: "title",
    imageKey: "image",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "image", label: "Photo", type: "image", required: true },
      altField,
    ],
    empty: { title: "", image: "", image_alt: "" },
  },
  {
    table: "storyboards",
    label: "Storyboards",
    noun: "storyboard",
    titleKey: "title",
    subtitleKey: "idea",
    imageKey: "pages",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "idea", label: "The idea in one sentence", type: "text", hint: "Shown under the title." },
      {
        key: "pages",
        label: "Pages",
        type: "pages",
        required: true,
        hint: "Choose all the images of this storyboard at once, or a PDF. Drag them into order. The first page is the cover.",
      },
      {
        key: "link",
        label: "Finished film link",
        type: "text",
        hint: "Optional. Adds a Watch film button beside the storyboard.",
      },
    ],
    empty: { title: "", idea: "", pages: [], link: "" },
  },
];

export const SETTINGS_FIELDS: Field[] = [
  { key: "contact_text", label: "Text beside the Contact heading", type: "textarea" },
  { key: "email", label: "Email", type: "text", required: true },
  { key: "linkedin", label: "LinkedIn link", type: "text" },
  { key: "github", label: "GitHub link", type: "text" },
  {
    key: "description",
    label: "Search description",
    type: "textarea",
    hint: "The sentence Google shows under your site's name.",
  },
];
