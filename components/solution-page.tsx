"use client";

import { ArrowLeft, ArrowRight, Check, CircleAlert, Mail, ShieldCheck } from "lucide-react";

import { proofHref } from "@/components/automation-page";
import { useLocale } from "@/components/locale-provider";
import { projectLabelClass } from "@/components/project-card";
import { SERVICE_ICONS, SERVICE_STATUS_TONE } from "@/components/services-section";
import { Button } from "@/components/ui/button";
import { getContent } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";
import type { Solution } from "@/lib/solutions";
import { cn } from "@/lib/utils";

const STRINGS = {
  en: {
    breadcrumb: "Breadcrumb",
    email: "Email me",
    connects: "Connects to",
    stack: "Built with",
    seeProof: "See the proof",
    related: "Related AI automation services",
    all: "All AI automation services",
  },
  fr: {
    breadcrumb: "Fil d'Ariane",
    email: "M'écrire",
    connects: "Se branche sur",
    stack: "Construit avec",
    seeProof: "Voir la preuve",
    related: "Services d'automatisation IA connexes",
    all: "Tous les services d'automatisation IA",
  },
} satisfies Record<Locale, Record<string, string>>;

const h2Class = "text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl";
const sectionClass = "mt-20 sm:mt-24";
const chipClass =
  "rounded-full border border-border/70 bg-card/40 px-3 py-1.5 text-sm leading-snug text-foreground/85";

/**
 * Body of a dedicated service page (/ai-automation/<slug> and its /fr twin).
 * The route hands it the page in both editions as props, so the long copy
 * stays out of the shared bundle while the header switch still swaps the
 * language instantly. Same building blocks as the /ai-automation hub:
 * breadcrumb, header with the two contact actions, numbered steps, proof
 * cards with status badges, FAQ grid and the closing call to action.
 */
export function SolutionPage({ pages }: { pages: Record<Locale, Solution> }) {
  const locale = useLocale();
  const t = STRINGS[locale];
  const page = pages[locale];
  const { automation, site, services, solutions } = getContent(locale);
  const home = localePath(locale, "/");
  const hub = localePath(locale, automation.path);
  const Icon = SERVICE_ICONS[page.icon];
  const related = page.related
    .map((slug) => solutions.find((item) => item.slug === slug))
    .filter((item) => item !== undefined);

  return (
    <main id="main" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-grid mask-fade-y" />
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 -z-10 size-[40rem] translate-x-1/3 -translate-y-1/4 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent_72%)] opacity-50"
      />

      <div className="container-site">
        <nav aria-label={t.breadcrumb}>
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
            <li>
              <a href={home} className="transition-colors hover:text-foreground">
                {site.name}
              </a>
            </li>
            <li aria-hidden>/</li>
            <li>
              <a href={hub} className="transition-colors hover:text-foreground">
                {automation.breadcrumb}
              </a>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-foreground">
              {page.name}
            </li>
          </ol>
        </nav>

        <header className="mt-8 max-w-4xl">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">{page.eyebrow}</p>
          </div>
          <h1 className="mt-5 text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-foreground sm:text-6xl">
            {page.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/90 sm:text-xl">{page.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="group">
              <a href={`${home}#contact`}>
                {page.cta.contact}
                <ArrowRight className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${site.email}`}>
                <Mail aria-hidden="true" />
                {t.email}
              </a>
            </Button>
          </div>
        </header>

        {/* The quotable definition: one direct answer, high on the page. */}
        <section aria-labelledby="solution-definition-heading" className="card-glow mt-16 max-w-4xl rounded-2xl p-6 sm:p-8">
          <h2 id="solution-definition-heading" className="text-2xl font-semibold tracking-tight text-balance text-foreground">
            {page.definition.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-foreground/85 sm:text-lg">{page.definition.body}</p>
        </section>

        <section aria-labelledby="solution-problems-heading" className={sectionClass}>
          <h2 id="solution-problems-heading" className={cn(h2Class, "max-w-3xl")}>
            {page.problemsTitle}
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {page.problems.map((problem) => (
              <li
                key={problem}
                className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card/40 p-5 text-base leading-relaxed text-foreground/85"
              >
                <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0 text-warning" />
                <span>{problem}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="solution-how-heading" className={sectionClass}>
          <div className="max-w-3xl">
            <h2 id="solution-how-heading" className={h2Class}>
              {page.howTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{page.howIntro}</p>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {page.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-border/70 bg-card/40 p-6">
                <span className="font-mono text-xs font-medium text-primary">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg leading-snug font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="solution-uses-heading" className={sectionClass}>
          <h2 id="solution-uses-heading" className={cn(h2Class, "max-w-3xl")}>
            {page.usesTitle}
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {page.uses.map((use) => (
              <li key={use.title} className="card-glow h-full rounded-2xl p-6">
                <h3 className="flex items-start gap-2.5 text-lg leading-snug font-semibold text-foreground">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                  <span>{use.title}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{use.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="solution-integrations-heading" className={sectionClass}>
          <div className="max-w-3xl">
            <h2 id="solution-integrations-heading" className={h2Class}>
              {page.integrationsTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{page.integrationsIntro}</p>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className={projectLabelClass}>{t.connects}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {page.connects.map((item) => (
                  <li key={item} className={chipClass}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={projectLabelClass}>{t.stack}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {page.stack.map((item) => (
                  <li key={item} className={cn(chipClass, "font-mono text-[13px] text-primary/90")}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="solution-security-heading"
          className="card-glow mt-20 flex flex-col gap-5 rounded-2xl p-6 sm:mt-24 sm:flex-row sm:p-8"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
            <ShieldCheck aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <h2 id="solution-security-heading" className="text-2xl font-semibold tracking-tight text-balance text-foreground">
              {page.securityTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">{page.securityIntro}</p>
            <ul className="mt-5 grid gap-3 lg:grid-cols-2 lg:gap-x-10">
              {page.security.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="solution-proof-heading" className={sectionClass}>
          <h2 id="solution-proof-heading" className={h2Class}>
            {page.proofTitle}
          </h2>
          <ul className="mt-10 grid gap-5 lg:grid-cols-2">
            {page.proof.map((item) => (
              <li key={item.title} className="h-full">
                <article className="card-glow flex h-full flex-col rounded-2xl p-6 sm:p-8">
                  <span
                    className={cn(
                      "self-start rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase",
                      SERVICE_STATUS_TONE[item.status]
                    )}
                  >
                    {services.intro.status[item.status]}
                  </span>
                  <h3 className="mt-4 text-xl leading-snug font-semibold text-balance text-foreground">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.body}</p>
                  <a
                    href={proofHref(item.href, locale)}
                    className="group mt-auto inline-flex items-center gap-1.5 self-start rounded-md pt-6 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    {t.seeProof}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                    <span className="sr-only">: {item.title}</span>
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="solution-faq-heading" className={sectionClass}>
          <h2 id="solution-faq-heading" className={h2Class}>
            {page.faqTitle}
          </h2>
          <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-2">
            {page.faq.map((item) => (
              <div key={item.question} className="border-t border-border/70 pt-6">
                <h3 className="text-lg leading-snug font-semibold text-foreground">{item.question}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <nav aria-labelledby="solution-related-heading" className={sectionClass}>
          <h2 id="solution-related-heading" className="text-2xl font-semibold tracking-tight text-foreground">
            {t.related}
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((item) => {
              const RelatedIcon = SERVICE_ICONS[item.icon];
              return (
                <li key={item.slug} className="h-full">
                  <a
                    href={localePath(locale, item.path)}
                    className="card-glow group flex h-full flex-col rounded-2xl p-6 transition-colors hover:border-primary/40"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                      <RelatedIcon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="mt-4 flex items-center gap-1.5 text-lg leading-snug font-semibold text-foreground">
                      {item.name}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                      />
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={hub}
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {t.all}
          </a>
        </nav>

        <aside className="card-glow mt-20 grid gap-6 rounded-2xl p-6 sm:mt-24 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{page.cta.title}</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{page.cta.body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="group">
              <a href={`${home}#contact`}>
                {page.cta.contact}
                <ArrowRight className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${site.email}`}>
                <Mail aria-hidden="true" />
                {t.email}
              </a>
            </Button>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default SolutionPage;
