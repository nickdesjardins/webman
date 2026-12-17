/**
 * Server-side access to the dedicated service pages: merges the shared link
 * index (data/solutions.ts, also in the client bundle) with the long page copy
 * (data/solution-pages.ts, server-only). Imported by the route, the JSON-LD
 * builder and the sitemap; never by a client component, so the page copy only
 * reaches the browser as the props of the one page that renders it.
 */
import { solutionPages as frPages } from "@/data/fr/solution-pages";
import { solutionPages as enPages, type SolutionPageCopy } from "@/data/solution-pages";
import type { SolutionLink } from "@/data/solutions";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export type Solution = SolutionLink & SolutionPageCopy;

const PAGES: Record<Locale, SolutionPageCopy[]> = { en: enPages, fr: frPages };

export function getSolution(locale: Locale, slug: string): Solution | undefined {
  const link = getContent(locale).solutions.find((item) => item.slug === slug);
  const page = PAGES[locale].find((item) => item.slug === slug);
  return link && page ? { ...link, ...page } : undefined;
}

/** Every service page of an edition, in the index's order. */
export function getSolutions(locale: Locale): Solution[] {
  return getContent(locale)
    .solutions.map((link) => getSolution(locale, link.slug))
    .filter((item): item is Solution => Boolean(item));
}
