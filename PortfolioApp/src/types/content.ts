export type Locale = "tr" | "en";

export type LocalizedText = {
  tr: string;
  en: string;
};

export type Accent = "blue" | "cyan" | "teal" | "amber" | "coral";

/**
 * Dates are stored as "YYYY", "YYYY-MM" or "YYYY-MM-DD" and formatted per locale
 * by `formatDate` in lib/dates.ts. `end` is optional and marks a range.
 */
export type DateRange = {
  start: string;
  end?: string;
};

export type ProjectStatus = "live" | "team" | "client" | "academic" | "pending";

export type Project = {
  title: string;
  slug: string;
  cover?: string;
  category: LocalizedText;
  date: DateRange;
  status: ProjectStatus[];
  featuredRank: number | null;
  role: LocalizedText;
  summary: LocalizedText;
  problem?: LocalizedText;
  solution?: LocalizedText;
  impact?: LocalizedText;
  repoUrl: string | null;
  liveUrl: string | null;
  liveLabel?: LocalizedText;
  versions?: Array<{
    label: string;
    url: string;
    note: LocalizedText;
  }>;
  eventName: LocalizedText | null;
  award: LocalizedText | null;
  techStack: string[];
  accent: Accent;
  media?: {
    src: string;
    alt: string;
  };
};

export type Hackathon = {
  title: string;
  kind: "hackathon" | "competition";
  date: DateRange;
  location?: LocalizedText;
  project: string;
  summary: LocalizedText;
  outcome?: LocalizedText;
  projectSlug?: string;
  gallery?: string[];
  galleryPreviewPosition?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  accent: Accent;
};

export type GalleryItem = {
  id: string;
  title: LocalizedText;
  event: LocalizedText;
  date: DateRange;
  location: LocalizedText;
  image: string;
  alt: LocalizedText;
  accent: Accent;
};

export type EventCard = {
  title: LocalizedText;
  event: LocalizedText;
  role: LocalizedText;
  year: string;
  image: string;
  sourceImage: string;
  accent: Accent;
  rotation: number;
  hanger: "single" | "double";
  orientation?: "portrait" | "landscape";
};

export type Award = {
  title: LocalizedText;
  result: LocalizedText;
  date?: DateRange;
  summary: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  imageStyle: "cutout" | "document";
  link?: { label: LocalizedText; url: string };
};

export type Role = {
  title: LocalizedText;
  org: LocalizedText;
  period?: LocalizedText;
  summary: LocalizedText;
  logo?: string;
  banner?: string;
  link?: { label: string; url: string };
};

export type Certificate = {
  title: LocalizedText;
  group: "uav" | "network" | "ai" | "events";
  date: DateRange;
  document: string;
};

export type ClubDocument = {
  title: LocalizedText;
  date: DateRange;
  term: "2024-2025" | "2025-2026";
  thumb: string;
  image: string;
};
