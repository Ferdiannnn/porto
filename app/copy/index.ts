import { en } from "./en";
import { id } from "./id";

export const copy = { en, id };
export type Locale = keyof typeof copy;
export type PortfolioCopy = typeof en;

export const languageLinks = [
  { locale: "en", href: "/", label: "EN — English" },
  { locale: "id", href: "/id", label: "ID — Bahasa Indonesia" },
] as const;
