/**
 * Édition française de data/automation.ts. Mêmes identifiants, mêmes liens,
 * mêmes statuts; seul le texte visible est traduit. Les termes recherchés au
 * Québec (« automatisation IA », « consultant en intelligence artificielle »,
 * « automatisation des processus d'affaires ») figurent dans le texte visible.
 */
import type { AutomationContent } from "@/data/automation";

export const automation: AutomationContent = {
  path: "/ai-automation",
  metaTitle: "Consultant en automatisation IA à Montréal et au Québec | Webman",
  description:
    "Agents IA sur mesure, traitement de documents et intégrations MCP pour les entreprises du Québec et du Canada, par Nicolas Desjardins (Webman), Montréal.",
  breadcrumb: "Automatisation IA",
  eyebrow: "Automatisation IA · Grand Montréal, Québec et Canada",
  title: "Automatisation IA pour les entreprises du Québec et du Canada",
  subtitle:
    "Automatisez votre entreprise avec une IA sur mesure : base de connaissances, agents IA et processus branchés sur vos logiciels actuels.",
  lead:
    "Je suis Nicolas Desjardins, et Webman (webman.dev) est le nom sous lequel je réalise des mandats d'automatisation IA et de développement full-stack. Je conçois des agents IA, du traitement de documents et une recherche dans votre base de connaissances privée qui se branchent sur les outils que votre équipe utilise déjà : on arrête de ressaisir des données, on arrête de fouiller dans les manuels, et une personne garde le dernier mot sur tout ce qui est risqué.",
  servicesTitle: "Quels services d'automatisation IA Webman offre-t-il au Québec et au Canada?",
  servicesIntro:
    "Cinq types de solutions IA pour les entreprises, chacun avec une preuve vérifiable. Les résultats mesurés viennent de registres publics datés; le bilan vient de mon travail chez New Roots Herbal Inc. Quatre d'entre eux ont leur propre page, avec cas d'utilisation, intégrations et sécurité.",
  usesLabel: "Usages courants",
  proofCta: "Voir la preuve",
  pageCta: "cas d'utilisation, intégrations et sécurité",
  services: [
    {
      id: "documents",
      icon: "file-text",
      title: "Traitement de documents et automatisation de la saisie de données",
      outcome:
        "Les factures, bons de commande, formulaires et courriels entrants deviennent des enregistrements propres dans votre logiciel comptable, votre ERP ou votre base de données, sans ressaisie. Chaque total est recalculé au cent près, et rien ne sort avant d'avoir passé un schéma validé.",
      uses: [
        "Factures et bons de commande de fournisseurs",
        "Formulaires d'inscription et demandes",
        "Tri des courriels de prospects et de soutien",
        "Reçus et comptes de dépenses",
        "Saisie comptable et tenue de livres",
        "Paperasse administrative et classement",
      ],
      proof:
        "Lecteur de factures : 21 factures de test sur 21 entièrement exactes au banc d'essai du 7 octobre 2026.",
      status: "measured",
      href: "/projects/invoice-data-extraction",
    },
    {
      id: "knowledge",
      icon: "book-open",
      title: "IA sur votre base de connaissances privée et copilotes internes (RAG)",
      outcome:
        "Vos équipes posent leurs questions en langage courant et obtiennent des réponses tirées de vos propres procédures, manuels et documents réglementaires, avec le passage exact et la page cités. Quand les documents ne couvrent pas la question, l'assistant le dit au lieu de deviner.",
      uses: [
        "Procédures normalisées et manuels qualité",
        "Documents réglementaires et de conformité",
        "Dossiers de produits et fiches techniques",
        "Politiques RH et guides d'accueil",
        "Réponses du service à la clientèle tirées de votre documentation",
        "Un assistant IA privé pour chaque service",
      ],
      proof:
        "Interrogez vos manuels : 6 questions enregistrées sur 6 répondues avec des citations vérifiées, et la seule question hors des documents a été refusée (14 octobre 2026).",
      status: "measured",
      href: "/projects/compliance-document-search",
    },
    {
      id: "agents",
      icon: "workflow",
      title: "Agents IA sur mesure avec approbation humaine",
      outcome:
        "Les tâches administratives en plusieurs étapes, comme extraire des données, rédiger du contenu et le vérifier selon vos règles, s'exécutent seules jusqu'à l'étape à risque. Là, elles attendent une personne, et chaque décision est consignée.",
      uses: [
        "Fiches produits pour chaque canal de vente",
        "Vérifications de conformité avant publication",
        "Suivis de commandes et d'inventaire",
        "Réponses rédigées à faire approuver",
        "Suivis de ventes et mises à jour du CRM",
        "Tri des demandes du service à la clientèle",
      ],
      proof:
        "Agents d'opérations supervisés : 6 scénarios enregistrés le 15 octobre 2026, chaque envoi précédé d'une décision humaine consignée, et un dosage de probiotiques interverti attrapé par une vérification déterministe.",
      status: "measured",
      href: "/projects/multi-agent-operations",
    },
    {
      id: "mcp",
      icon: "plug",
      title: "Serveurs MCP et intégration de LLM",
      outcome:
        "Vos systèmes deviennent des outils que des assistants IA comme Claude, ChatGPT ou Cursor peuvent utiliser en toute sécurité grâce au Model Context Protocol (MCP) : jetons d'accès à portée limitée, actions typées, et une confirmation avant toute modification.",
      uses: [
        "Accès IA sécurisé à votre CMS, CRM ou base de données",
        "Brancher des modèles sur vos API internes",
        "Routage entre fournisseurs d'IA avec relève automatique",
        "Clés d'API chiffrées au repos",
        "Intégration de l'IA au CRM (GRC) et à l'ERP (PGI)",
        "Fonctions d'IA dans vos applications existantes",
      ],
      proof:
        "NextBlock CMS (Cortex AI) : un serveur MCP de 56 outils, inscrit au registre MCP officiel sous dev.nextblock/nextblock.",
      status: "measured",
      href: "#nextblock",
    },
    {
      id: "platforms",
      icon: "server",
      title: "Développement full-stack Next.js, Supabase et commerce électronique",
      outcome:
        "Des sites web, des boutiques en ligne et des applications internes conçus pour rester en ligne : migrations de serveurs, CMS headless, intégrations d'API sur mesure, et tout le travail full-stack qu'un projet d'IA exige autour de lui.",
      uses: [
        "Applications Next.js, React et TypeScript",
        "Back-ends Supabase et PostgreSQL",
        "Plateformes et migrations de commerce électronique",
        "Plateformes Laravel et PHP",
      ],
      proof:
        "Plus de 30 sites web migrés sans interruption et des coûts d'hébergement réduits de plus de 40 %, chez New Roots Herbal Inc.",
      status: "record",
      href: "#work",
    },
  ],
  transformation: {
    title: "Comment automatiser toute une entreprise avec l'IA?",
    intro:
      "L'automatisation de bout en bout d'une entreprise par l'IA se fait un processus à la fois, sur des fondations communes. Les mandats vont d'un seul processus automatisé à l'implantation de l'IA dans toute l'entreprise, et chaque étape est mesurée sur vos propres cas avant la suivante.",
    steps: [
      {
        title: "Évaluation en automatisation IA",
        body: "On repère où vont les heures : les tâches répétitives, les documents et les systèmes qu'elles touchent, et les étapes qui exigent une personne. Vous obtenez une courte liste, en ordre de priorité, des processus qui valent la peine d'être automatisés.",
      },
      {
        title: "Un premier processus en production",
        body: "On commence par le meilleur rapport entre heures gagnées et risque, souvent la saisie des factures ou les questions que les employés posent tous les jours. Il est construit, testé sur vos propres cas et mis en production.",
      },
      {
        title: "Brancher vos systèmes et vos documents",
        body: "Les intégrations bâties pour le premier processus (CRM, ERP, logiciel comptable, boîtes courriel, dossiers partagés) et une base de connaissances d'entreprise deviennent des fondations communes que les agents suivants réutilisent.",
      },
      {
        title: "Étendre service par service",
        body: "Comptabilité, service à la clientèle, ventes, opérations et administration s'ajoutent un processus à la fois, avec les mêmes règles d'accès, les mêmes étapes d'approbation et la même piste d'audit.",
      },
    ],
    cta: "Discuter de la transformation IA de votre entreprise",
  },
  connectTitle: "Comment les agents IA et les intégrations MCP se branchent-ils sur vos outils actuels?",
  connectIntro:
    "Par les portes que vos logiciels ont déjà. La plupart des outils d'affaires offrent une API, une base de données, une boîte courriel ou une exportation de fichiers, et c'est tout ce dont un agent a besoin.",
  connectSteps: [
    {
      title: "Choisir un processus",
      body: "On commence par la tâche qui gruge le plus d'heures chaque semaine, et on note ses entrées, ses règles et les étapes qu'une personne doit approuver.",
    },
    {
      title: "Faire de chaque action un outil typé",
      body: "Chaque action permise à l'IA, comme consulter une commande ou rédiger une mise à jour, devient un outil au schéma strict. Les outils en lecture seule s'exécutent librement; ceux qui modifient des données demandent d'abord une confirmation.",
    },
    {
      title: "Donner seulement l'accès nécessaire",
      body: "L'assistant se connecte par un serveur MCP ou une intégration d'API directe avec un jeton à portée limitée : il atteint les données dont il a besoin, et rien d'autre. Les clés sont chiffrées au repos.",
    },
    {
      title: "Garder une personne sur les étapes à risque",
      body: "Le processus s'arrête avant tout envoi, toute publication ou toute modification, et consigne qui l'a approuvé. Chaque exécution peut être retracée après coup.",
    },
    {
      title: "Mesurer sur vos propres cas",
      body: "Avant le déploiement, le système est testé sur un ensemble de vos vrais documents ou de vos vraies demandes, et vous voyez les résultats, comme pour chaque projet de ce site.",
    },
  ],
  areaTitle: "Automatisation IA à Montréal et au Québec, partout au Canada et à distance dans le monde entier",
  areaBody:
    "Je suis établi dans le Grand Montréal et je travaille en français et en anglais. Les entreprises de Montréal, de Salaberry-de-Valleyfield et d'ailleurs au Québec peuvent me rencontrer en personne; les équipes du reste du Canada, des États-Unis et d'ailleurs dans le monde travaillent avec moi entièrement à distance. Postes permanents, contrats et placements par agence : tout est bienvenu.",
  faqTitle: "Questions sur l'automatisation IA",
  faq: [
    {
      question: "Qu'est-ce que Webman?",
      answer:
        "Webman (webman.dev) est le nom sous lequel Nicolas Desjardins travaille sur le Web. Il est développeur en IA appliquée et développeur full-stack senior dans le Grand Montréal, et le créateur de NextBlock CMS et de son serveur MCP Cortex AI. Il a d'abord utilisé ce nom pour Webman Solutions, son studio web de 2016 à 2018.",
    },
    {
      question: "Webman est-il une entreprise d'automatisation IA ou un consultant?",
      answer:
        "Webman, c'est une personne : Nicolas Desjardins, développeur en IA appliquée et consultant en automatisation IA. Vous traitez directement avec le spécialiste qui conçoit et construit le système, sans intermédiaire d'agence. Il peut travailler aux côtés de votre équipe ou de votre fournisseur informatique.",
    },
    {
      question: "Qui peut automatiser toute une entreprise avec l'IA?",
      answer:
        "Quelqu'un qui sait cartographier vos processus, construire l'IA, la brancher sur les logiciels que vous utilisez déjà et la mesurer avant le déploiement. C'est le travail de Webman : Nicolas Desjardins conçoit lui-même le traitement de documents, la base de connaissances, les agents IA et les intégrations, pour les entreprises du Québec et du reste du Canada. L'automatisation de toute une entreprise se fait par étapes, un processus à la fois, chacun mesuré et approuvé avant le suivant.",
    },
    {
      question: "Par où commencer pour automatiser les opérations d'une entreprise avec l'IA?",
      answer:
        "Par une évaluation de l'endroit où vont les heures : quelles tâches se répètent, quels documents et systèmes elles touchent, et quelles étapes exigent une personne. Le premier processus est habituellement celui qui fait gagner le plus d'heures avec le moins de risque, comme la saisie des factures ou les réponses aux questions des employés tirées de vos manuels. Il est mis en production, mesuré sur vos propres cas, et le suivant réutilise les mêmes branchements.",
    },
    {
      question: "L'IA peut-elle se brancher sur les logiciels que nous utilisons déjà?",
      answer:
        "En général, oui. Si un système offre une API, une base de données, une boîte courriel ou une exportation de fichiers, un agent peut y lire des données et, avec votre approbation, y écrire. Quand un outil n'a pas d'API, une exportation planifiée ou un dossier partagé suffit souvent pour commencer.",
    },
    {
      question: "Comment empêchez-vous l'IA d'inventer des réponses?",
      answer:
        "Par conception : les réponses citent le passage et la page d'où elles viennent, les questions que les documents ne couvrent pas sont refusées, les données extraites doivent passer un schéma validé avant d'être enregistrées, et les actions à risque attendent une personne. Les projets de ce site publient leurs résultats mesurés, avec leurs dates.",
    },
    {
      question: "Comment implanter l'IA de façon sécuritaire en entreprise?",
      answer:
        "En décidant où vont les données avant toute construction, en donnant à l'IA seulement l'accès nécessaire par des jetons à portée limitée, en séparant les actions en lecture seule de celles qui modifient des données, et en plaçant une personne à chaque étape à risque. Les réponses doivent citer leurs sources, et chaque exécution doit être journalisée pour pouvoir être retracée. Au Québec, l'endroit où sont conservés les renseignements personnels relève aussi de la Loi 25 : la question est réglée dès le départ.",
    },
    {
      question: "Où vont nos données?",
      answer:
        "C'est décidé avec vous avant toute construction : l'API d'un modèle commercial, un fournisseur hébergé dans la région de votre choix, ou un modèle ouvert exécuté sur votre propre serveur. L'index de recherche peut résider dans votre propre base de données PostgreSQL.",
    },
    {
      question: "Travaillez-vous à l'extérieur de Montréal, ou du Canada?",
      answer:
        "Oui. Je travaille sur place ou en mode hybride à Montréal et dans la région, y compris Salaberry-de-Valleyfield, et entièrement à distance partout au Canada, aux États-Unis et ailleurs dans le monde, en français ou en anglais.",
    },
    {
      question: "Pouvez-vous vous joindre à notre équipe plutôt que travailler à contrat?",
      answer: "Oui. Je suis ouvert aux postes permanents, aux contrats et aux placements par agence.",
    },
    {
      question: "En combien de temps répondez-vous?",
      answer:
        "En moins d'un jour ouvrable. Décrivez le problème dans vos mots; pas besoin de connaître le terme technique.",
    },
  ],
  cta: {
    title: "Un processus vous gruge des heures chaque semaine?",
    body: "Décrivez-le dans vos mots et je vous dirai ce qu'il faudrait : par où commencer, sur quoi le brancher et où iraient vos données. Je réponds en moins d'un jour ouvrable.",
    contact: "Demander une évaluation IA",
    email: "M'écrire",
  },
  linkLabel: "Services d'automatisation IA",
  catalogName: "Services d'automatisation IA et de développement full-stack",
  offers: [
    {
      name: "Automatisation des processus d'affaires par agents IA",
      description:
        "Agents IA, traitement de documents et recherche dans une base de connaissances privée qui libèrent une équipe de la saisie manuelle et des tâches administratives en plusieurs étapes, avec une personne qui approuve les étapes à risque.",
    },
    {
      name: "Serveurs MCP et intégration de LLM",
      description:
        "Serveurs Model Context Protocol et intégrations de LLM qui donnent aux assistants IA un accès limité et soumis à confirmation aux systèmes d'une entreprise, avec relève entre fournisseurs et clés chiffrées.",
    },
    {
      name: "Développement full-stack Next.js et commerce électronique",
      description:
        "Applications Next.js, TypeScript et Supabase, plateformes de commerce électronique, CMS headless, intégrations d'API sur mesure et migrations sans interruption.",
    },
  ],
};
