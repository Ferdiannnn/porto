import type { Metadata } from "next";
import type { ReactNode } from "react";
import { copy, type Locale } from "./copy";
import { ScrollEffects } from "./scroll-effects";
import "lenis/dist/lenis.css";
import "./globals.css";

const title = "Ferdian — Freelance Full-Stack Developer";
export function portfolioMetadata(locale: Locale): Metadata {
  const description = copy[locale].metaDescription;
  return {
    title,
    description,
    openGraph: { title, description, locale: locale === "en" ? "en_US" : "id_ID", type: "website" },
  };
}

export function PortfolioLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <html lang={locale}>
      <body id="beranda">
        {children}
        <ScrollEffects />
      </body>
    </html>
  );
}
