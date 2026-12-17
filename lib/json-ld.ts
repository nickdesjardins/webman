/**
 * JSON-LD structured data for https://webman.dev, one edition per locale.
 *
 * One @graph with stable @id anchors so every node can reference the
 * Person without repeating it: Person, the Webman ProfessionalService he
 * founded (areas served and offer catalog), WebSite, ProfilePage, for
 * each live project a SoftwareApplication plus its SoftwareSourceCode, and
 * the same pair for NextBlock and for the applied-ai-audit toolkit.
 * The anchors are derived from the canonical (default locale) origin, so the
 * English and French editions describe the same entities; only the prose,
 * the page url and inLanguage change per locale.
 * Every fact is read through getContent(locale).
 */
import type { Project } from "@/data/projects";
import { getContent } from "@/lib/content";
import { defaultLocale, hreflang, localePath, type Locale } from "@/lib/i18n";
import { CONTENT_UPDATED } from "@/lib/seo";
import { getSolutions, type Solution } from "@/lib/solutions";

type JsonLdNode = Record<string, unknown>;

export interface JsonLdGraph {
  "@context": "https://schema.org";
  "@graph": JsonLdNode[];
}

/**
 * Matches the visible role line. Not "Engineer" / "Ingénieur": both are
 * reserved titles in Quebec and Nicolas is not a member of the OIQ.
 */
const JOB_TITLE: Record<Locale, string> = {
  en: "Applied AI Developer",
  fr: "Développeur en IA appliquée",
};

/**
 * The studio headshot, the same file the hero avatar uses. JPEG at 1200 px
 * because structured data prefers JPEG/PNG over AVIF and search engines prefer large images.
 */
const PORTRAIT_PATH = "/img/nicolas-desjardins-portrait.jpg";

/** Canonical origin shared by both editions; keeps the @id anchors identical across locales. */
const ORIGIN = getContent(defaultLocale).site.url;
const PERSON_ID = `${ORIGIN}/#person`;
const BUSINESS_ID = `${ORIGIN}/#business`;
const WEBSITE_ID = `${ORIGIN}/#website`;
const PROFILE_ID = `${ORIGIN}/#profile`;

/**
 * Accounts that belong to the Webman brand rather than to the person. The
 * Person's sameAs keeps only profiles of Nicolas himself: a product site in
 * sameAs would tell search engines the person and the product are one entity.
 */
const BUSINESS_SAME_AS = ["https://github.com/Webman-Dev"];

/** Places served, in the edition's spelling: Canada first for local search, then remote work anywhere. They match the visible copy on /ai-automation. */
const AREA_SERVED: Record<Locale, JsonLdNode[]> = {
  en: [
    { "@type": "Country", name: "Canada" },
    { "@type": "AdministrativeArea", name: "Quebec" },
    { "@type": "City", name: "Montreal" },
    { "@type": "City", name: "Salaberry-de-Valleyfield" },
    { "@type": "Place", name: "Worldwide (remote)" },
  ],
  fr: [
    { "@type": "Country", name: "Canada" },
    { "@type": "AdministrativeArea", name: "Québec" },
    { "@type": "City", name: "Montréal" },
    { "@type": "City", name: "Salaberry-de-Valleyfield" },
    { "@type": "Place", name: "Monde entier (à distance)" },
  ],
};

/** What the business is known for: the buyer-side names of the work. */
const BUSINESS_KNOWS_ABOUT = [
  "AI Workflow Automation",
  "Business Process Automation",
  "Custom AI Agents",
  "Model Context Protocol (MCP)",
  "LLM Integration",
  "RAG Pipelines",
  "Document Processing",
  "AI Business Automation",
  "AI Implementation for Businesses",
  "AI Agent Development",
  "AI Knowledge Management",
  "AI Document Processing",
  "Invoice Automation",
  "CRM and ERP AI Integration",
  "Enterprise AI Integration",
  "Next.js",
  "TypeScript",
  "Supabase",
  "PostgreSQL",
  "E-Commerce Architecture",
];

/** Topics drawn from the arsenal and the project themes (technical nouns, not translated). */
const KNOWS_ABOUT = [
  "AI Automation",
  "Business Process Automation",
  "Custom AI Agents",
  "AI Agent Development",
  "LLM Integration",
  "Enterprise AI Integration",
  "AI Knowledge Management",
  "Retrieval-Augmented Generation",
  "pgvector",
  "LangGraph",
  "FastAPI",
  "Pydantic",
  "LLMOps",
  "PostgreSQL",
  "Next.js",
  "TypeScript",
  "Docker",
  "Prompt Engineering",
  "Structured Outputs",
  "Model Context Protocol",
  "Supabase",
  "Row-Level Security",
  "Content Management Systems",
];

/**
 * The Person as an author or publisher on pages that do not carry the full
 * Person node. The @id ties it to the home page's node; name and url are
 * restated because Google reads an Article's author from the page itself.
 */
function personRef(locale: Locale): JsonLdNode {
  const { site } = getContent(locale);
  return { "@type": "Person", "@id": PERSON_ID, name: site.name, url: site.url };
}

/** Stable across editions: derived from the default-locale path, like the other anchors. */
function solutionServiceId(page: Solution): string {
  return `${ORIGIN}${page.path}#service`;
}

const AGPL_URL = "https://www.gnu.org/licenses/agpl-3.0.html";
const MIT_URL = "https://opensource.org/licenses/MIT";

/**
 * The applied-ai-audit toolkit as software: the installable prompt pack
 * (SoftwareApplication) and its repository (SoftwareSourceCode). Both @ids
 * derive from the one repository URL, so the home graph and the toolkit page
 * describe the same entities. MIT, and not a Python project: the toolkit is
 * Markdown prompts, a shell installer and a Python check script.
 */
function auditSoftwareNodes(locale: Locale): JsonLdNode[] {
  const { audit } = getContent(locale);
  const repo = audit.links.repo.href;
  const appId = `${repo}#app`;
  return [
    {
      "@type": "SoftwareApplication",
      "@id": appId,
      name: audit.name,
      alternateName: audit.plainTitle,
      description: audit.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS, Linux, Windows (Git Bash, WSL)",
      url: `${ORIGIN}${localePath(locale, audit.path)}`,
      softwareVersion: audit.version,
      license: MIT_URL,
      author: { "@id": PERSON_ID },
      creator: { "@id": PERSON_ID },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      installUrl: audit.installUrl,
      softwareHelp: audit.links.readme.href,
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${repo}#code`,
      name: audit.name,
      description: audit.description,
      codeRepository: repo,
      programmingLanguage: ["Markdown", "Shell", "Python"],
      license: MIT_URL,
      version: audit.version,
      targetProduct: { "@id": appId },
      author: { "@id": PERSON_ID },
    },
  ];
}

/**
 * Webman, the working name behind webman.dev: founded and run by the Person,
 * serving Montreal, Quebec and Canada, with one Offer per service line. Emitted
 * on the home page and on /ai-automation, where the offers are described.
 */
function businessNode(locale: Locale): JsonLdNode {
  const { site, automation } = getContent(locale);
  const areaServed = AREA_SERVED[locale];
  return {
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: site.brand,
    alternateName: site.brandAliases,
    description: automation.description,
    url: `${ORIGIN}${localePath(locale, automation.path)}`,
    logo: `${ORIGIN}/icon-512.png`,
    image: `${ORIGIN}${PORTRAIT_PATH}`,
    email: site.email,
    founder: { "@id": PERSON_ID },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    areaServed,
    knowsAbout: BUSINESS_KNOWS_ABOUT,
    knowsLanguage: ["en", "fr"],
    sameAs: BUSINESS_SAME_AS,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: automation.catalogName,
      itemListElement: [
        ...automation.offers.map((offer) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: offer.name,
            serviceType: offer.name,
            description: offer.description,
            provider: { "@id": BUSINESS_ID },
            areaServed,
          },
        })),
        /* Each dedicated service page, under the same @id its own page declares. */
        ...getSolutions(locale).map((page) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": solutionServiceId(page),
            name: page.name,
            serviceType: page.serviceType,
            description: page.description,
            url: `${ORIGIN}${localePath(locale, page.path)}`,
            provider: { "@id": BUSINESS_ID },
            areaServed,
          },
        })),
      ],
    },
  };
}

export function buildJsonLd(locale: Locale): JsonLdGraph {
  const {
    site,
    projects,
    nextblock,
    experience: { experience, education },
  } = getContent(locale);

  const jobTitle = JOB_TITLE[locale];
  const inLanguage = hreflang[locale];
  /** The edition's canonical page: "https://webman.dev/" or "https://webman.dev/fr". */
  const pageUrl = `${site.url}${localePath(locale)}`;

  const employer = experience.find((item) => item.kind === "work" && !item.end);

  const person: JsonLdNode = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    alternateName: [site.shortName, site.brand],
    url: site.url,
    jobTitle,
    description: site.summary,
    image: `${ORIGIN}${PORTRAIT_PATH}`,
    email: `mailto:${site.email}`,
    knowsLanguage: [
      { "@type": "Language", name: "English", alternateName: "en" },
      { "@type": "Language", name: "French", alternateName: "fr" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    sameAs: [site.links.github, site.links.linkedin],
    knowsAbout: KNOWS_ABOUT,
    alumniOf: education.map((item) => ({
      "@type": "EducationalOrganization",
      name: item.institution,
    })),
    worksFor: employer ? { "@type": "Organization", name: employer.company } : undefined,
    brand: { "@id": BUSINESS_ID },
    hasOccupation: {
      "@type": "Occupation",
      name: jobTitle,
      occupationLocation: { "@type": "City", name: site.location.city },
    },
  };

  const website: JsonLdNode = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: pageUrl,
    name: site.brand,
    alternateName: [...site.brandAliases, site.name],
    description: site.description,
    publisher: { "@id": PERSON_ID },
    about: { "@id": BUSINESS_ID },
    inLanguage,
  };

  const profilePage: JsonLdNode = {
    "@type": "ProfilePage",
    "@id": PROFILE_ID,
    url: pageUrl,
    inLanguage,
    dateModified: CONTENT_UPDATED,
    mainEntity: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };

  const graph: JsonLdNode[] = [person, businessNode(locale), website, profilePage];

  for (const project of projects.filter((p) => p.status === "live")) {
    const docsLink = project.links?.find((link) => link.kind === "docs")?.href;
    const githubLink = project.links?.find((link) => link.kind === "github")?.href;
    const appId = githubLink ? `${githubLink}#app` : `${ORIGIN}/#${project.id}`;

    graph.push({
      "@type": "SoftwareApplication",
      "@id": appId,
      name: project.title,
      description: project.summary,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, Docker",
      url: docsLink ?? githubLink,
      author: { "@id": PERSON_ID },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      softwareHelp: docsLink,
      programmingLanguage: "Python",
    });

    if (githubLink) {
      graph.push({
        "@type": "SoftwareSourceCode",
        "@id": `${githubLink}#code`,
        name: project.title,
        description: project.summary,
        codeRepository: githubLink,
        programmingLanguage: "Python",
        runtimePlatform: "Python 3.12",
        targetProduct: { "@id": appId },
        author: { "@id": PERSON_ID },
      });
    }
  }

  const nextblockAppId = `${nextblock.links.repo.href}#app`;
  graph.push({
    "@type": "SoftwareApplication",
    "@id": nextblockAppId,
    name: nextblock.name,
    description: nextblock.tagline,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Content Management System",
    operatingSystem: "Web, Linux, Docker",
    url: nextblock.links.site.href,
    softwareVersion: nextblock.version,
    license: AGPL_URL,
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    softwareHelp: nextblock.links.docs.href,
    installUrl: nextblock.links.npm.href,
    programmingLanguage: "TypeScript",
  });
  graph.push({
    "@type": "SoftwareSourceCode",
    "@id": `${nextblock.links.repo.href}#code`,
    name: nextblock.name,
    description: nextblock.tagline,
    codeRepository: nextblock.links.repo.href,
    programmingLanguage: "TypeScript",
    runtimePlatform: "Next.js 16, Node.js 22",
    license: AGPL_URL,
    targetProduct: { "@id": nextblockAppId },
    author: { "@id": PERSON_ID },
  });

  /* Cortex AI is NextBlock's AI module and MCP server; its own node ties the name to its creator. */
  const cortex = nextblock.pillars.find((pillar) => pillar.id === "ai");
  if (cortex) {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": `${nextblock.links.repo.href}#cortex`,
      name: "Cortex AI",
      alternateName: "NextBlock Cortex AI",
      description: cortex.description,
      applicationCategory: "DeveloperApplication",
      applicationSubCategory: "Model Context Protocol server",
      operatingSystem: "Web",
      url: nextblock.links.mcp.href,
      isPartOf: { "@id": nextblockAppId },
      creator: { "@id": PERSON_ID },
      author: { "@id": PERSON_ID },
      license: AGPL_URL,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    });
  }

  /* The open-source audit toolkit: a developer tool beside the projects, not one of them. */
  graph.push(...auditSoftwareNodes(locale));

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/**
 * Graph for one project page: the page itself (a TechArticle by the Person),
 * its breadcrumb, and a pointer to the source code. The Person, WebSite and
 * ProfilePage nodes live on the home page and are referenced by @id.
 */
export function buildProjectJsonLd(locale: Locale, project: Project): JsonLdGraph {
  const { site } = getContent(locale);
  const path = `/projects/${project.slug}`;
  const pageUrl = `${ORIGIN}${localePath(locale, path)}`;
  const homeUrl = `${ORIGIN}${localePath(locale, "/")}`;
  const githubLink = project.links?.find((link) => link.kind === "github")?.href;

  const article: JsonLdNode = {
    "@type": "TechArticle",
    "@id": `${pageUrl}#article`,
    url: pageUrl,
    headline: `${project.plainTitle}: ${project.title}`,
    description: project.plain,
    inLanguage: hreflang[locale],
    dateModified: CONTENT_UPDATED,
    author: personRef(locale),
    publisher: personRef(locale),
    isPartOf: { "@id": WEBSITE_ID },
    image: `${ORIGIN}${PORTRAIT_PATH}`,
    about: githubLink ? { "@id": `${githubLink}#code` } : undefined,
    keywords: project.stack.join(", "),
  };

  const breadcrumb: JsonLdNode = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: homeUrl },
      { "@type": "ListItem", position: 2, name: project.plainTitle, item: pageUrl },
    ],
  };

  const graph: JsonLdNode[] = [article, breadcrumb];
  if (githubLink) {
    graph.push({
      "@type": "SoftwareSourceCode",
      "@id": `${githubLink}#code`,
      name: project.title,
      description: project.summary,
      codeRepository: githubLink,
      programmingLanguage: "Python",
      author: { "@id": PERSON_ID },
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Graph for /projects/applied-ai-audit: the page (a TechArticle about the
 * toolkit's source code), its breadcrumb, and the toolkit's
 * SoftwareApplication and SoftwareSourceCode nodes, with the same @ids as on
 * the home page. The Person and WebSite are referenced by @id.
 */
export function buildAuditJsonLd(locale: Locale): JsonLdGraph {
  const { site, audit } = getContent(locale);
  const pageUrl = `${ORIGIN}${localePath(locale, audit.path)}`;
  const homeUrl = `${ORIGIN}${localePath(locale, "/")}`;

  const article: JsonLdNode = {
    "@type": "TechArticle",
    "@id": `${pageUrl}#article`,
    url: pageUrl,
    headline: audit.title,
    description: audit.summary,
    inLanguage: hreflang[locale],
    dateModified: CONTENT_UPDATED,
    author: personRef(locale),
    publisher: personRef(locale),
    isPartOf: { "@id": WEBSITE_ID },
    image: `${ORIGIN}${PORTRAIT_PATH}`,
    about: { "@id": `${audit.links.repo.href}#code` },
    keywords: audit.keywords.join(", "),
  };

  const breadcrumb: JsonLdNode = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: homeUrl },
      { "@type": "ListItem", position: 2, name: audit.plainTitle, item: pageUrl },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [article, breadcrumb, ...auditSoftwareNodes(locale)],
  };
}

/**
 * Graph for /ai-automation: the page as an FAQPage (its questions are the
 * visible FAQ), its breadcrumb, and the full ProfessionalService node, since
 * this is the page that describes the offers. The Person is referenced by @id.
 */
export function buildAutomationJsonLd(locale: Locale): JsonLdGraph {
  const { site, automation } = getContent(locale);
  const pageUrl = `${ORIGIN}${localePath(locale, automation.path)}`;
  const homeUrl = `${ORIGIN}${localePath(locale, "/")}`;

  const page: JsonLdNode = {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    name: automation.metaTitle,
    description: automation.description,
    inLanguage: hreflang[locale],
    dateModified: CONTENT_UPDATED,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    author: personRef(locale),
    mainEntity: automation.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const breadcrumb: JsonLdNode = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: homeUrl },
      { "@type": "ListItem", position: 2, name: automation.breadcrumb, item: pageUrl },
    ],
  };

  return { "@context": "https://schema.org", "@graph": [page, breadcrumb, businessNode(locale)] };
}

/**
 * Graph for one dedicated service page (/ai-automation/<slug>): the page as an
 * FAQPage (its questions are the visible FAQ), a three-level breadcrumb, and
 * the Service it describes, provided by the Webman business. The Service @id
 * is the one the business's offer catalog uses, so the two graphs describe the
 * same entity; the projects that prove it are linked as subjectOf.
 */
export function buildSolutionJsonLd(locale: Locale, page: Solution): JsonLdGraph {
  const { site, automation, solutions } = getContent(locale);
  const pageUrl = `${ORIGIN}${localePath(locale, page.path)}`;
  const homeUrl = `${ORIGIN}${localePath(locale, "/")}`;
  const hubUrl = `${ORIGIN}${localePath(locale, automation.path)}`;
  const serviceId = solutionServiceId(page);

  const service: JsonLdNode = {
    "@type": "Service",
    "@id": serviceId,
    name: page.name,
    alternateName: page.title,
    serviceType: page.serviceType,
    description: page.description,
    url: pageUrl,
    provider: { "@type": "ProfessionalService", "@id": BUSINESS_ID, name: site.brand, url: hubUrl },
    areaServed: AREA_SERVED[locale],
    isRelatedTo: page.related
      .map((slug) => solutions.find((item) => item.slug === slug))
      .filter((item) => item !== undefined)
      .map((item) => ({ "@id": `${ORIGIN}${item.path}#service` })),
    subjectOf: page.projects.map((slug) => ({
      "@id": `${ORIGIN}${localePath(locale, `/projects/${slug}`)}#article`,
    })),
  };

  const faqPage: JsonLdNode = {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    name: page.metaTitle,
    description: page.description,
    inLanguage: hreflang[locale],
    dateModified: CONTENT_UPDATED,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": serviceId },
    author: personRef(locale),
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    mainEntity: page.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const breadcrumb: JsonLdNode = {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: homeUrl },
      { "@type": "ListItem", position: 2, name: automation.breadcrumb, item: hubUrl },
      { "@type": "ListItem", position: 3, name: page.name, item: pageUrl },
    ],
  };

  return { "@context": "https://schema.org", "@graph": [faqPage, breadcrumb, service] };
}
