/**
 * Index of the dedicated AI automation service pages: what every link to them
 * needs (path, name, one-line summary, icon) and how they tie to the rest of
 * the site (the hub card that points here, the projects that prove them).
 * Kept small on purpose: it ships in the shared client bundle through
 * getContent(locale).solutions. The long page copy is server-only, in
 * data/solution-pages.ts, and the route merges the two (lib/solutions.ts).
 * The French edition lives in data/fr/solutions.ts and must satisfy the same types.
 */
import type { ServiceIcon } from "@/data/services";

export interface SolutionLink {
  /** URL segment under /ai-automation. Identical in both editions. */
  slug: string;
  /** Public path without the edition prefix. */
  path: string;
  /** The automation.services card on the hub that links here. */
  hubServiceId: string;
  /** Live project slugs that prove this service; their pages link back here. */
  projects: string[];
  icon: ServiceIcon;
  /** Short name: breadcrumb, footer, home links and related-service cards. */
  name: string;
  /** One sentence for related-service cards. */
  summary: string;
}

export const solutions: SolutionLink[] = [
  {
    slug: "company-knowledge-base",
    path: "/ai-automation/company-knowledge-base",
    hubServiceId: "knowledge",
    projects: ["compliance-document-search"],
    icon: "book-open",
    name: "AI company knowledge base",
    summary: "A private assistant that answers from your own documents and quotes the page it used.",
  },
  {
    slug: "ai-agents",
    path: "/ai-automation/ai-agents",
    hubServiceId: "agents",
    projects: ["multi-agent-operations"],
    icon: "workflow",
    name: "Custom AI agents",
    summary: "Agents that run multi-step back-office work and stop for a person before anything risky.",
  },
  {
    slug: "document-processing",
    path: "/ai-automation/document-processing",
    hubServiceId: "documents",
    projects: ["invoice-data-extraction"],
    icon: "file-text",
    name: "AI document processing",
    summary: "Invoices, forms and emails become validated records in your systems, with no retyping.",
  },
  {
    slug: "ai-integration",
    path: "/ai-automation/ai-integration",
    hubServiceId: "mcp",
    projects: ["llmops-gateway"],
    icon: "plug",
    name: "AI integration (CRM, ERP, MCP)",
    summary: "AI connected to your CRM, ERP and internal tools through scoped, logged access.",
  },
];
