import contentJson from "./portfolio-content.json";
import {
  CultureCollection,
  EditorialArticle,
  EditorialQuote,
  Lang,
  PortfolioProject,
  ProjectCategory,
} from "../../domain/portfolio/entities";
import { Experience } from "../../components/data/ResumeData";

export interface PortfolioMeta {
  siteTitle?: string;
  siteDescription?: string;
  brandName: string;
  editionLabel: string;
  email: string;
  github: string;
  linkedin: string;
  cvFileName?: string;
  cvDownloadName?: string;
  cvUpdatedAt?: string;
  experiences: Experience[];
}

export const portfolioMeta: PortfolioMeta = contentJson.meta;

export const projectCategories: ProjectCategory[] =
  ((contentJson as Record<string, unknown>).projectCategories as
    | ProjectCategory[]
    | undefined) ?? [
    { id: "kotlin", labelId: "KOTLIN / MOBILE", labelEn: "KOTLIN / MOBILE" },
    { id: "python", labelId: "PYTHON / ML", labelEn: "PYTHON / ML" },
  ];

export const editorialQuotes: Record<Lang, EditorialQuote[]> =
  contentJson.quotes as Record<Lang, EditorialQuote[]>;

export const editorialCopy = contentJson.copy;

export const editorialProjects: Record<Lang, PortfolioProject[]> =
  contentJson.projects as Record<Lang, PortfolioProject[]>;

export const editorialArticles: Record<Lang, EditorialArticle[]> =
  contentJson.articles as Record<Lang, EditorialArticle[]>;

export const cultureData: Record<Lang, CultureCollection> =
  contentJson.culture as Record<Lang, CultureCollection>;

export interface CustomSectionContent {
  kicker: string;
  title: string;
  hint: string;
  body: string;
}

export const customSectionsData: Record<
  Lang,
  Record<string, CustomSectionContent>
> =
  ((contentJson as Record<string, unknown>).customSections as Record<
    Lang,
    Record<string, CustomSectionContent>
  >) ?? { id: {}, en: {} };
