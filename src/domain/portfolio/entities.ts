export type Lang = "id" | "en";

export type SectionId =
  | "sec-about"
  | "sec-projects"
  | "sec-blog"
  | "sec-skills"
  | "sec-love"
  | "sec-contact";

export type CultureCategory = "thing" | "film" | "song";

export interface ProjectCategory {
  id: string;
  labelId: string;
  labelEn: string;
}

export interface ProjectCaseSection {
  id: string;
  heading: string;
  body: string;
}

export interface PortfolioProject {
  slug: string;
  kicker: string;
  title: string;
  subtitle: string;
  desc: string;
  year: string;
  stack: string;
  role: string;
  category: string;
  link: string;
  sections?: ProjectCaseSection[];
}

export interface ArticleSection {
  id: string;
  heading: string;
  body: string;
  code?: string;
}

export interface EditorialArticle {
  meta: string;
  title: string;
  summary: string;
  author?: string;
  authorRole?: string;
  sections: ArticleSection[];
}

export interface EditorialQuote {
  text: string;
  author: string;
}

export interface CultureItem {
  title: string;
  subtitle: string;
  meta: string;
  philosophy: string;
  quote: string;
  note: string;
  duration?: string;
}

export interface CultureCollection {
  sectionTitle?: string;
  kicker: string;
  c1Title: string;
  c2Title: string;
  c3Title: string;
  hint: string;
  filmNote: string;
  boxSong: string;
  boxFilm: string;
  boxThing: string;
  things: CultureItem[];
  films: CultureItem[];
  songs: CultureItem[];
}
