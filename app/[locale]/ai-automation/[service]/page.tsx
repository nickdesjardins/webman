import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { PageTitles } from "@/components/locale-provider";
import { SolutionPage } from "@/components/solution-page";
import { getContent } from "@/lib/content";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { buildSolutionJsonLd } from "@/lib/json-ld";
import { baseOpenGraph, pageAlternates } from "@/lib/seo";
import { getSolution } from "@/lib/solutions";

/** Only the service pages listed in data/solutions.ts exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getContent("en").solutions.map((item) => ({ service: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/ai-automation/[service]">): Promise<Metadata> {
  const { locale: raw, service } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const page = getSolution(locale, service);
  if (!page) return {};
  const { site } = getContent(locale);
  const { metaTitle: title, description, path } = page;
  // A page-level openGraph block replaces the inherited one, file-based image included, so restate it.
  const image = {
    url: `/${locale}/opengraph-image/card`,
    width: 1200,
    height: 630,
    alt: `${site.name} | ${site.title}`,
  };
  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(locale, path),
    openGraph: {
      ...baseOpenGraph(locale),
      type: "website",
      url: localePath(locale, path),
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/**
 * One dedicated AI automation service page: "/ai-automation/<slug>" and
 * "/fr/ai-automation/<slug>", prerendered for both editions. The page copy
 * is passed in both languages as props (see lib/solutions.ts), so the header
 * switch stays instant without shipping every page's copy to every page.
 */
export default async function SolutionRoute({ params }: PageProps<"/[locale]/ai-automation/[service]">) {
  const { locale, service } = await params;
  if (!isLocale(locale)) notFound();
  const page = getSolution(locale, service);
  const en = getSolution("en", service);
  const fr = getSolution("fr", service);
  if (!page || !en || !fr) notFound();

  return (
    <>
      <JsonLd graph={buildSolutionJsonLd(locale, page)} />
      <PageTitles en={en.metaTitle} fr={fr.metaTitle} />
      <SolutionPage pages={{ en, fr }} />
    </>
  );
}
