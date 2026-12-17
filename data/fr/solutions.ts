/**
 * Édition française de data/solutions.ts : mêmes slugs, mêmes chemins, mêmes
 * liens vers les projets; seuls le nom et le résumé sont rédigés en français.
 */
import type { SolutionLink } from "@/data/solutions";

export const solutions: SolutionLink[] = [
  {
    slug: "company-knowledge-base",
    path: "/ai-automation/company-knowledge-base",
    hubServiceId: "knowledge",
    projects: ["compliance-document-search"],
    icon: "book-open",
    name: "Base de connaissances IA",
    summary: "Un assistant privé qui répond à partir de vos documents et cite la page utilisée.",
  },
  {
    slug: "ai-agents",
    path: "/ai-automation/ai-agents",
    hubServiceId: "agents",
    projects: ["multi-agent-operations"],
    icon: "workflow",
    name: "Agents IA sur mesure",
    summary:
      "Des agents qui exécutent le travail administratif en plusieurs étapes et attendent une personne avant tout geste à risque.",
  },
  {
    slug: "document-processing",
    path: "/ai-automation/document-processing",
    hubServiceId: "documents",
    projects: ["invoice-data-extraction"],
    icon: "file-text",
    name: "Traitement de documents par IA",
    summary: "Factures, formulaires et courriels deviennent des données validées dans vos systèmes, sans ressaisie.",
  },
  {
    slug: "ai-integration",
    path: "/ai-automation/ai-integration",
    hubServiceId: "mcp",
    projects: ["llmops-gateway"],
    icon: "plug",
    name: "Intégration de l'IA (CRM, ERP, MCP)",
    summary: "L'IA branchée sur votre CRM, votre ERP et vos outils internes, avec un accès limité et journalisé.",
  },
];
