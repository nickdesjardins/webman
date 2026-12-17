/**
 * Édition française des pages de services en automatisation IA
 * (/fr/ai-automation/<slug>). Même structure et mêmes types que
 * data/solution-pages.ts. Rédigée pour le marché québécois (courriel, CRM ou GRC,
 * ERP ou PGI, Loi 25), pas traduite mot à mot.
 */
import type { SolutionPageCopy } from "@/data/solution-pages";

export const solutionPages: SolutionPageCopy[] = [
  {
    slug: "company-knowledge-base",
    metaTitle: "Base de connaissances IA : interrogez vos documents | Webman",
    description:
      "Un assistant IA privé qui répond à partir des documents de votre entreprise et cite la page. Conçu par Nicolas Desjardins (Webman), à Montréal.",
    serviceType: "Système de gestion des connaissances par IA (génération augmentée par récupération)",
    eyebrow: "Gestion des connaissances d'entreprise par IA · Génération augmentée par récupération (RAG)",
    title: "Une base de connaissances IA bâtie sur les documents de votre entreprise",
    lead:
      "Vos procédures, manuels, contrats et fiches produits contiennent déjà les réponses que votre équipe cherche tous les jours. Je conçois des assistants IA privés qui fouillent ces documents, répondent en langage courant et citent le passage exact et la page, pour que chacun puisse vérifier la réponse en quelques secondes. Quand les documents ne couvrent pas la question, l'assistant le dit au lieu de deviner.",
    definition: {
      title: "Qu'est-ce qu'une base de connaissances IA d'entreprise?",
      body: "C'est un assistant privé branché sur vos documents internes, pour que votre équipe interroge les documents de l'entreprise au lieu de les fouiller. Vos employés posent leurs questions en langage courant et obtiennent des réponses tirées uniquement de vos fichiers, avec la source citée. La technique s'appelle la génération augmentée par récupération (RAG) : le système trouve d'abord les passages les plus pertinents dans vos documents, puis un modèle de langage répond à partir de ces seuls passages.",
    },
    problemsTitle: "Les signes qu'il vous faut une base de connaissances IA",
    problems: [
      "Les mêmes questions aboutissent chaque jour chez les deux ou trois mêmes experts.",
      "Les procédures dorment dans des PDF, des lecteurs partagés et de vieux courriels, et personne ne sait quelle version est à jour.",
      "Les nouveaux employés mettent des mois à savoir où trouver l'information.",
      "Les réponses du service à la clientèle dépendent de la personne qui décroche.",
      "Les robots conversationnels génériques répondent avec aplomb, mais sans pouvoir montrer d'où vient la réponse.",
      "Le travail réglementé exige des réponses qu'on peut retracer jusqu'au document source.",
    ],
    howTitle: "Comment fonctionne un assistant IA privé",
    howIntro:
      "Sous le capot, c'est une recherche documentaire par IA, suivie d'une réponse qui doit citer ce que la recherche a trouvé. Voici le pipeline du projet Interrogez vos manuels, adapté à vos documents et à vos systèmes.",
    steps: [
      {
        title: "Recueillir et lire vos documents",
        body: "Les PDF, fichiers Word, manuels, politiques et pages web sont lus page par page, en conservant les titres et les numéros de page pour que chaque réponse renvoie à sa source.",
      },
      {
        title: "Indexer le sens et les mots exacts",
        body: "Chaque passage est enregistré avec un vecteur pour le sens et un index par mots-clés pour les termes exacts, comme un numéro de pièce, un code de procédure ou un article de règlement. Les deux peuvent résider dans votre propre base PostgreSQL.",
      },
      {
        title: "Trouver les meilleurs passages",
        body: "Une question lance les deux recherches en même temps, les résultats sont fusionnés, et un modèle de reclassement ne garde que les quelques passages qui y répondent vraiment.",
      },
      {
        title: "Répondre uniquement à partir de ces passages",
        body: "Le modèle de langage doit répondre à partir des passages retrouvés et rendre les citations utilisées. Chaque citation est vérifiée dans le document enregistré avant que quiconque la voie.",
      },
      {
        title: "Refuser quand les documents sont muets",
        body: "Si aucun passage n'appuie une réponse, l'assistant indique que les documents ne couvrent pas la question. Une mauvaise réponse coûte plus cher que pas de réponse.",
      },
    ],
    usesTitle: "Cas d'utilisation d'une base de connaissances d'entreprise",
    uses: [
      {
        title: "Procédures et manuels qualité",
        body: "On demande comment exécuter une procédure et on obtient les étapes de la version en vigueur, avec la page.",
      },
      {
        title: "Documents réglementaires et de conformité",
        body: "L'équipe de conformité vérifie ce que dit vraiment un règlement ou une licence, cité mot pour mot.",
      },
      {
        title: "Service à la clientèle",
        body: "Les agents répondent aux clients à partir de votre documentation et de vos politiques, pas de mémoire.",
      },
      {
        title: "Politiques RH et accueil des employés",
        body: "Les nouveaux employés posent leurs questions sur les avantages, les congés ou les outils et obtiennent la réponse du guide.",
      },
      {
        title: "Fiches produits et dossiers techniques",
        body: "Les ventes et le soutien trouvent une spécification, un dosage ou une compatibilité en quelques secondes.",
      },
      {
        title: "Des agents IA qui s'appuient sur les faits",
        body: "La même base de connaissances alimente vos agents IA : le travail automatisé s'appuie sur les mêmes sources que vos employés.",
      },
    ],
    integrationsTitle: "Technologies et intégrations",
    integrationsIntro:
      "La base de connaissances lit les documents là où ils se trouvent déjà et répond là où votre équipe travaille déjà.",
    connects: [
      "Documents PDF, Word et texte",
      "Lecteurs partagés et dossiers de documents",
      "Intranets et centres d'aide",
      "Votre site web ou votre application",
      "Clavardage interne ou page web privée",
      "Vos agents IA, par API ou MCP",
    ],
    stack: [
      "PostgreSQL",
      "pgvector (HNSW)",
      "Recherche plein texte (tsvector)",
      "Reciprocal Rank Fusion",
      "Reclassement par cross-encoder",
      "FastAPI",
      "Pydantic",
      "PyMuPDF",
      "Modèles OpenRouter, Claude ou OpenAI",
    ],
    securityTitle: "Sécurité et confidentialité de vos documents",
    securityIntro:
      "Les documents internes sont souvent les données les plus sensibles d'une entreprise : où ils vont est donc décidé avec vous avant toute construction.",
    security: [
      "L'index de recherche peut résider dans votre propre base PostgreSQL, sur votre serveur ou dans la région infonuagique de votre choix.",
      "Le modèle de langage peut être une API commerciale, un fournisseur hébergé dans votre région, ou un modèle ouvert exécuté sur votre propre matériel.",
      "L'ajout de documents exige une clé d'opérateur, et l'utilisation peut être plafonnée par personne et par jour.",
      "Une réponse ne peut pas citer une page que le système n'a jamais lue : les citations sont comparées au texte enregistré, et les numéros de page viennent de la base de données, jamais du modèle.",
      "Au Québec, l'endroit où sont conservés les renseignements personnels relève aussi de la Loi 25 : la question est réglée dès le départ.",
    ],
    proofTitle: "Des preuves vérifiables",
    proof: [
      {
        title: "Interrogez vos manuels (projet open source)",
        body: "6 questions enregistrées sur 6 répondues avec des citations vérifiées, et la seule question hors des documents a été refusée (14 octobre 2026). Code public et démo en ligne.",
        status: "measured",
        href: "/projects/compliance-document-search",
      },
      {
        title: "Recherche hybride en production chez New Roots Herbal Inc.",
        body: "Une recherche hybride (mots-clés et vecteurs) sous validation stricte a remplacé des fournisseurs tiers hérités et économisé plus de 90 000 $ en licences logicielles.",
        status: "record",
        href: "#experience",
      },
    ],
    faqTitle: "Questions sur les bases de connaissances IA",
    faq: [
      {
        question: "Qui conçoit des assistants IA à partir des documents d'une entreprise?",
        answer:
          "Nicolas Desjardins, qui travaille sous le nom Webman (webman.dev), conçoit des assistants IA privés pour les entreprises de Montréal, du Québec et du reste du Canada, et à distance ailleurs dans le monde. Il construit le pipeline de recherche, le branche sur vos documents et vos systèmes, et le mesure sur vos propres questions avant le déploiement.",
      },
      {
        question: "Peut-on interroger nos documents sans les envoyer n'importe où?",
        answer:
          "Oui. L'index peut rester dans votre propre base de données, et le modèle peut tourner chez un fournisseur dans la région de votre choix ou sur votre propre serveur. Seuls les quelques passages nécessaires pour répondre à une question sont envoyés au modèle.",
      },
      {
        question: "Quelle est la différence avec ChatGPT?",
        answer:
          "Un robot conversationnel général répond à partir de ce qu'il a appris sur le Web public. Une base de connaissances d'entreprise répond uniquement à partir de vos documents, cite le passage utilisé et le dit quand vos documents ne couvrent pas la question.",
      },
      {
        question: "Quels documents peut-elle lire?",
        answer:
          "Les PDF textuels, les documents Word, les pages web et le texte brut sont le point de départ habituel. Les documents numérisés demandent d'abord une étape de reconnaissance de texte (OCR), ajoutée quand vos fichiers l'exigent.",
      },
      {
        question: "Comment savoir si les réponses sont justes?",
        answer:
          "Avant le déploiement, l'assistant est testé sur un ensemble de vos vraies questions dont la réponse est connue, et vous voyez les résultats. En production, chaque réponse porte ses citations : n'importe qui peut la vérifier à la source.",
      },
    ],
    related: ["ai-agents", "document-processing", "ai-integration"],
    cta: {
      title: "Bâtissez la base de connaissances IA de votre entreprise",
      body: "Dites-moi quels documents votre équipe consulte le plus et qui pose les questions. Je réponds en moins d'un jour ouvrable avec ce qu'il faudrait.",
      contact: "Demander une évaluation IA",
    },
  },
  {
    slug: "ai-agents",
    metaTitle: "Agents IA sur mesure : automatisation des processus | Webman",
    description:
      "Des agents IA qui exécutent vos tâches administratives en plusieurs étapes et attendent une personne avant tout geste à risque. Par Nicolas Desjardins (Webman).",
    serviceType: "Développement d'agents IA et automatisation des processus d'affaires",
    eyebrow: "Agents IA · Automatisation des flux de travail et des processus d'affaires",
    title: "Des agents IA sur mesure pour vos opérations",
    lead:
      "Un agent IA fait plus que répondre à une question : il consulte vos systèmes, rédige le travail, le vérifie selon vos règles et le passe à l'étape suivante. Je conçois des agents IA sur mesure qui libèrent votre équipe du travail répétitif en plusieurs étapes et s'arrêtent pour une personne avant tout envoi, toute publication ou toute modification, chaque décision étant consignée.",
    definition: {
      title: "Qu'est-ce qu'un agent IA pour une entreprise?",
      body: "Un agent IA est un logiciel qui utilise un modèle de langage pour accomplir une tâche en plusieurs étapes, en appelant des outils au passage : une recherche dans la base de données, une recherche documentaire, une rédaction, une vérification, un message. Contrairement à un script d'automatisation figé, il s'adapte à des données variées et se reprend après une vérification ratée. Contrairement à un robot conversationnel, il agit. Les agents conçus pour l'entreprise ajoutent les limites qui rendent tout cela sûr : outils typés, permissions strictes, vérifications déterministes et approbation humaine aux étapes à risque.",
    },
    problemsTitle: "Quand un agent IA est le bon outil",
    problems: [
      "Une tâche suit toujours les mêmes étapes, mais les données d'entrée sont désordonnées : courriels, notes, données produits.",
      "Vos employés recopient l'information d'un système à l'autre : de la boîte courriel au CRM, de l'ERP au chiffrier.",
      "Rédiger des fiches produits, des réponses ou des rapports prend des heures, et quelqu'un doit encore les vérifier selon les règles.",
      "Les outils d'automatisation classiques plantent dès qu'une donnée ne correspond pas au modèle prévu.",
      "Vous voulez automatiser, mais rien ne doit atteindre un client ou un organisme de réglementation sans l'accord d'une personne.",
    ],
    howTitle: "Comment fonctionnent les agents IA supervisés",
    howIntro:
      "C'est la conception du projet Agents d'opérations supervisés, qui s'arrête pour une personne avant chaque envoi.",
    steps: [
      {
        title: "Cartographier le processus",
        body: "On note les entrées, les règles, les systèmes en jeu et les étapes précises où une personne doit trancher.",
      },
      {
        title: "Donner un outil typé à chaque action",
        body: "Consultations, rédactions et mises à jour deviennent des outils au schéma strict. Les outils en lecture seule s'exécutent librement; ceux qui modifient des données sont limités à ce que le processus exige.",
      },
      {
        title: "Vérifier avec des règles, pas seulement avec l'IA",
        body: "Un validateur révise chaque brouillon, et des vérifications déterministes appliquent les règles qu'un modèle peut manquer, comme un chiffre qui doit correspondre à vos dossiers. Quand une vérification échoue, l'agent corrige dans une limite fixe, puis renvoie le tout à une personne.",
      },
      {
        title: "S'arrêter pour l'approbation",
        body: "Avant tout envoi, toute publication ou toute modification, le processus s'arrête et attend, même après un redémarrage. La personne responsable approuve, modifie ou rejette.",
      },
      {
        title: "Agir et consigner",
        body: "L'agent n'agit qu'après une décision humaine consignée, par exemple par un webhook signé vers votre système. Chaque étape et chaque décision sont conservées dans un journal d'audit.",
      },
    ],
    usesTitle: "Cas d'utilisation des agents IA en entreprise",
    uses: [
      {
        title: "Fiches produits et contenu de catalogue",
        body: "Rédiger des pages produits et des annonces de places de marché à partir de vos données d'inventaire, vérifiées selon vos règles avant publication.",
      },
      {
        title: "Automatisation des ventes et mises à jour du CRM",
        body: "Rédiger les courriels de suivi et mettre à jour le CRM après une rencontre ou une commande, à faire approuver.",
      },
      {
        title: "Automatisation du service à la clientèle",
        body: "Classer les demandes entrantes, retrouver la commande ou le compte, et rédiger une réponse à partir de votre documentation.",
      },
      {
        title: "Vérifications de conformité",
        body: "Vérifier les textes marketing, les étiquettes ou les documents selon les licences et les règlements avant toute diffusion.",
      },
      {
        title: "Commandes et inventaire",
        body: "Relancer les commandes en retard, les stocks bas ou les dossiers qui ne concordent pas, et préparer l'action à approuver.",
      },
      {
        title: "Automatisation des tâches administratives",
        body: "Préparer des rapports, remplir des formulaires et acheminer les demandes à la bonne personne, chaque étape étant consignée.",
      },
    ],
    integrationsTitle: "Technologies et intégrations",
    integrationsIntro:
      "Les agents atteignent vos systèmes par les portes que ceux-ci ont déjà : une API, une base de données, une boîte courriel, une exportation de fichiers ou un serveur MCP.",
    connects: [
      "CRM (GRC) et ERP (PGI)",
      "Logiciels comptables et d'inventaire",
      "Boîtes courriel",
      "Plateformes de commerce électronique",
      "Bases de données (lecture seule par défaut)",
      "Webhooks vers tout système",
      "Votre base de connaissances d'entreprise",
    ],
    stack: [
      "LangGraph",
      "Python",
      "FastAPI",
      "Pydantic",
      "Points de reprise PostgreSQL",
      "Webhooks signés HMAC",
      "Model Context Protocol (MCP)",
      "Modèles OpenRouter, Claude ou OpenAI",
    ],
    securityTitle: "Sécurité, contrôle et imputabilité",
    securityIntro:
      "Un agent ne devrait jamais avoir plus d'accès, ni plus de latitude, que la personne qui ferait le travail autrement.",
    security: [
      "L'accès aux bases de données est en lecture seule et paramétré, sauf si le processus doit explicitement écrire.",
      "Rien n'est envoyé, publié ou modifié sans une décision humaine consignée; un rejet met fin à l'exécution sans rien envoyer.",
      "Les vérifications déterministes l'emportent sur le modèle pour les règles mécaniques comme les montants, les dosages ou les mentions obligatoires.",
      "Les appels sortants sont signés, relancés de façon sûre et inscrits dans un journal d'audit : chaque action peut être retracée.",
      "Les clés d'API et les jetons sont limités au processus et tenus à l'écart des journaux.",
    ],
    proofTitle: "Des preuves vérifiables",
    proof: [
      {
        title: "Agents d'opérations supervisés (projet open source)",
        body: "6 scénarios enregistrés le 15 octobre 2026 : chaque envoi précédé d'une décision humaine consignée, et un dosage de probiotiques interverti attrapé par une vérification déterministe après que le validateur IA l'eut laissé passer. 520 tests réussis le 19 novembre 2026.",
        status: "measured",
        href: "/projects/multi-agent-operations",
      },
      {
        title: "Pipeline d'actifs IA chez New Roots Herbal Inc.",
        body: "Un pipeline d'IA générative multimodèle (Claude, OpenAI Codex et Gemini) a ramené le délai de production des actifs du catalogue de plusieurs semaines à 40 minutes par SKU.",
        status: "record",
        href: "#experience",
      },
    ],
    faqTitle: "Questions sur les agents IA",
    faq: [
      {
        question: "Qui développe des agents IA sur mesure pour les entreprises?",
        answer:
          "Nicolas Desjardins (Webman), développeur en IA appliquée dans le Grand Montréal, conçoit des agents IA sur mesure pour les entreprises du Québec, du reste du Canada et d'ailleurs, à distance. Chaque agent est pensé pour un de vos processus, branché sur vos systèmes et testé sur vos propres cas avant le déploiement.",
      },
      {
        question: "Quelle est la différence entre un agent IA et les outils d'automatisation des flux de travail?",
        answer:
          "Les outils d'automatisation à règles font suivre les données sur un chemin fixe et s'arrêtent quand une donnée ne cadre pas. Un agent IA lit des données variées, rédige du contenu et choisit le prochain outil à appeler. Les deux vont bien ensemble : des règles fixes là où le chemin est connu, un agent là où il faut du jugement sur des données désordonnées, et une personne aux étapes à risque.",
      },
      {
        question: "Des agents IA peuvent-ils s'occuper du service à la clientèle ou des ventes?",
        answer:
          "Ils peuvent faire la préparation : classer les demandes, retrouver la commande ou le compte, rédiger la réponse ou le suivi, et mettre à jour le CRM. Qu'une réponse parte seule ou attende une personne, c'est vous qui décidez, et ça peut varier selon le type de demande.",
      },
      {
        question: "Qu'est-ce qui empêche un agent IA de faire une erreur coûteuse?",
        answer:
          "Des limites intégrées à la conception : accès en lecture seule par défaut, outils typés, vérifications déterministes qui l'emportent sur le modèle, nombre de reprises limité, et approbation humaine avant toute action qui envoie, publie ou modifie quelque chose.",
      },
      {
        question: "Les agents dépendent-ils d'un seul fournisseur d'IA?",
        answer:
          "Non. Ils fonctionnent sur une chaîne ordonnée de modèles avec relève automatique : un modèle défaillant ou retiré n'arrête pas le travail, et la chaîne elle-même est une configuration qui peut pointer vers un autre fournisseur.",
      },
    ],
    related: ["company-knowledge-base", "document-processing", "ai-integration"],
    cta: {
      title: "Automatisez votre entreprise avec des agents IA",
      body: "Décrivez le processus qui vous prend le plus d'heures chaque semaine. Je réponds en moins d'un jour ouvrable avec ce qu'un agent pourrait prendre en charge et là où une personne garde le contrôle.",
      contact: "Demander une évaluation IA",
    },
  },
  {
    slug: "document-processing",
    metaTitle: "Traitement de documents et de factures par IA | Webman",
    description:
      "Factures, formulaires et courriels transformés en données validées pour votre logiciel comptable ou votre ERP. Par Nicolas Desjardins (Webman), Montréal.",
    serviceType: "Traitement de documents par IA et automatisation de la saisie de données",
    eyebrow: "Traitement de documents par IA · Factures et courriels",
    title: "Traitement de documents par IA : factures, formulaires et courriels sans ressaisie",
    lead:
      "Chaque facture, bon de commande, formulaire ou courriel qu'on ressaisit, c'est du temps perdu et une occasion d'erreur. Je conçois du traitement de documents par IA qui lit ces documents, en extrait les données dont vos systèmes ont besoin, les vérifie et livre des enregistrements propres à votre logiciel comptable, à votre ERP ou à votre base de données. Chaque total est recalculé au cent près, et rien ne sort avant d'avoir passé un schéma validé.",
    definition: {
      title: "Qu'est-ce que le traitement de documents par IA?",
      body: "Le traitement de documents par IA utilise des modèles de langage pour lire des documents non structurés, comme des PDF, des numérisations, des fils de courriels et des reçus, et les transformer en données structurées : fournisseur, dates, lignes de facture, taxes, totaux. Contrairement à la reconnaissance de texte à gabarits, il s'adapte à une nouvelle mise en page sans nouveau gabarit. Un traitement conçu pour l'entreprise ajoute ce qu'un modèle seul n'offre pas : validation par schéma, totaux recalculés, relève quand un fournisseur flanche, et une personne pour les exceptions.",
    },
    problemsTitle: "Les signes que vos documents sont mûrs pour l'automatisation",
    problems: [
      "Vos employés ressaisissent les factures et les bons de commande des fournisseurs dans le logiciel comptable.",
      "Chaque fournisseur a sa propre mise en page, et les outils à gabarits brisent sans arrêt.",
      "Une boîte courriel partagée reçoit pêle-mêle commandes, questions et factures, et quelqu'un trie le tout à la main.",
      "Les erreurs de frappe dans les montants ou les taxes sont découvertes à la fin du mois, pas à la saisie.",
      "Les reçus et les formulaires s'empilent en attendant que quelqu'un ait un après-midi de libre.",
    ],
    howTitle: "Comment fonctionne le traitement de documents par IA",
    howIntro:
      "Voici le pipeline du projet Lecteur de factures, qui a lu 21 factures de test sur 21 sans erreur à son banc d'essai daté.",
    steps: [
      {
        title: "Recevoir le document",
        body: "Les documents arrivent par courriel, téléversement, dossier partagé ou API. Les limites de taille et les vérifications d'entrée passent avant tout appel à un modèle d'IA.",
      },
      {
        title: "Extraire selon un schéma strict",
        body: "Le modèle doit rendre exactement les champs attendus par votre système, dans une structure fixe, à température 0, pour un résultat prévisible.",
      },
      {
        title: "Basculer quand un fournisseur flanche",
        body: "Si un modèle est lent, en panne ou rend des données mal formées, la requête passe automatiquement à un autre fournisseur, et la file d'attente continue d'avancer.",
      },
      {
        title: "Valider et recalculer",
        body: "Les totaux de ligne sont recalculés au cent près, les devises sont normalisées, et tout enregistrement qui échoue la validation est signalé au lieu d'être sauvegardé.",
      },
      {
        title: "Livrer à vos systèmes",
        body: "Les enregistrements propres vont à votre logiciel comptable, à votre ERP ou à votre base de données par API ou par fichier d'importation, et les exceptions vont à une personne.",
      },
    ],
    usesTitle: "Cas d'utilisation de l'automatisation documentaire",
    uses: [
      {
        title: "Automatisation des factures",
        body: "Factures fournisseurs lues à partir de PDF, de numérisations ou de courriels et saisies en comptabilité avec les totaux vérifiés.",
      },
      {
        title: "Bons de commande et reçus",
        body: "Commandes rapprochées de leurs documents, et reçus saisis pour les comptes de dépenses.",
      },
      {
        title: "Automatisation des courriels",
        body: "Courriels entrants triés par type, détails clés extraits, et réponses rédigées pour qu'une personne les envoie.",
      },
      {
        title: "Formulaires et demandes",
        body: "Formulaires d'inscription, demandes et requêtes transformés en enregistrements propres dans votre base de données ou votre CRM.",
      },
      {
        title: "Automatisation de la comptabilité",
        body: "Moins de saisie manuelle pour votre teneur de livres, chaque montant extrait étant validé avant d'arriver.",
      },
      {
        title: "Paperasse administrative",
        body: "Certificats, bons de livraison et autres documents récurrents classés et indexés automatiquement.",
      },
    ],
    integrationsTitle: "Technologies et intégrations",
    integrationsIntro:
      "Les données extraites vont là où votre équipe travaille déjà, par API, par base de données ou par fichier d'importation.",
    connects: [
      "Logiciels comptables",
      "ERP (PGI)",
      "CRM (GRC)",
      "Boîtes courriel",
      "Dossiers partagés et stockage de documents",
      "Bases de données et chiffriers (CSV)",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Pydantic v2",
      "Sorties JSON à schéma strict",
      "Relève multifournisseur",
      "Modèles OpenRouter, Claude ou OpenAI",
      "Pytest",
      "GitHub Actions",
    ],
    securityTitle: "Sécurité et garde-fous de précision",
    securityIntro:
      "Les documents financiers contiennent des noms, des montants et des coordonnées : le pipeline est conçu pour les protéger et pour refuser les mauvaises données.",
    security: [
      "Les entrées sont limitées en taille et vérifiées avant qu'un modèle les voie, et les instructions cachées dans un document sont neutralisées.",
      "Les journaux consignent le modèle et la durée, jamais le nom du fournisseur ni le numéro de facture en fonctionnement normal.",
      "Rien n'est sauvegardé avant d'avoir passé un schéma validé et que les totaux concordent.",
      "Le modèle, et la région où les documents sont traités, sont choisis avec vous, y compris un modèle ouvert sur votre propre serveur.",
      "Les exceptions vont à une personne, et chaque enregistrement peut être retracé jusqu'à son document source.",
    ],
    proofTitle: "Des preuves vérifiables",
    proof: [
      {
        title: "Lecteur de factures (projet open source)",
        body: "21 factures de test sur 21 entièrement exactes au banc d'essai du 7 octobre 2026, dix catégories de pannes de fournisseur couvertes par des tests hors ligne, et 0,00 $ de coût marginal par requête sur la chaîne de modèles par défaut.",
        status: "measured",
        href: "/projects/invoice-data-extraction",
      },
    ],
    faqTitle: "Questions sur le traitement de documents par IA",
    faq: [
      {
        question: "L'IA peut-elle lire nos factures et les saisir dans notre logiciel comptable?",
        answer:
          "Oui. L'IA extrait le fournisseur, les dates, les lignes, les taxes et les totaux dans une structure fixe, recalcule les totaux et envoie l'enregistrement à votre logiciel comptable ou à votre ERP par API ou par fichier d'importation. Les factures qui échouent une vérification vont plutôt à une personne.",
      },
      {
        question: "Faut-il un gabarit pour chaque fournisseur?",
        answer:
          "Non. Contrairement à la reconnaissance de texte à gabarits, un modèle de langage lit la mise en page qu'on lui donne. Un nouveau fournisseur fonctionne sans configuration, et la vérification par schéma attrape tout ce qui ne cadre pas.",
      },
      {
        question: "Quelle est la précision de l'extraction de factures par IA?",
        answer:
          "Elle dépend de vos documents : c'est pourquoi chaque projet est mesuré sur un ensemble de vos vraies factures avant le déploiement. Le Lecteur de factures open source a lu 21 factures de test sur 21 sans erreur à son banc d'essai daté, et chaque chiffre de sa page peut être recalculé à partir des enregistrements conservés.",
      },
      {
        question: "Pouvez-vous aussi automatiser notre boîte courriel?",
        answer:
          "Oui. Les courriels entrants peuvent être triés par type (commande, facture, question, plainte), leurs détails clés extraits, et une réponse rédigée à partir de votre documentation. Les réponses peuvent attendre l'approbation d'une personne avant l'envoi.",
      },
      {
        question: "Que se passe-t-il quand l'IA n'est pas certaine?",
        answer:
          "L'enregistrement n'est pas sauvegardé. Tout ce qui échoue la validation, ou que vos règles signalent pour révision, va à une personne avec le document source joint.",
      },
    ],
    related: ["ai-agents", "company-knowledge-base", "ai-integration"],
    cta: {
      title: "Cessez de ressaisir factures et formulaires",
      body: "Décrivez les documents que votre équipe ressaisit et où vont les données. Je réponds en moins d'un jour ouvrable avec ce qu'il faudrait.",
      contact: "Demander une évaluation IA",
    },
  },
  {
    slug: "ai-integration",
    metaTitle: "Intégration de l'IA à votre CRM, ERP et logiciels | Webman",
    description:
      "Branchez l'IA sur votre CRM, votre ERP, vos bases de données et vos outils internes, en toute sécurité. Serveurs MCP et IA sur mesure par Nicolas Desjardins.",
    serviceType: "Services d'intégration de l'IA et développement IA sur mesure",
    eyebrow: "Intégration de l'IA en entreprise · Serveurs MCP · IA sur mesure",
    title: "L'IA intégrée au CRM, à l'ERP et aux logiciels que vous utilisez déjà",
    lead:
      "L'IA n'est utile que si elle atteint vos données. Je branche des modèles de langage et des assistants IA sur votre CRM, votre ERP, vos bases de données et vos outils internes, pour qu'ils consultent de vrais dossiers et, avec votre accord, les mettent à jour. Chaque intégration est construite sur mesure autour de vos logiciels actuels, avec un accès limité, une relève entre fournisseurs et un journal de chaque appel.",
    definition: {
      title: "Que veut dire intégrer l'IA à une entreprise?",
      body: "Intégrer l'IA, c'est brancher un modèle de langage sur vos propres systèmes pour qu'il travaille avec vos vraies données au lieu de deviner. Ce peut être une intégration d'API directe dans une application, ou un serveur Model Context Protocol (MCP) qui permet à des assistants comme Claude, ChatGPT ou Cursor d'utiliser vos systèmes comme des outils. Dans les deux cas, chaque action est un outil typé au schéma strict, l'accès se limite à ce que la tâche exige, et les modifications attendent une confirmation.",
    },
    problemsTitle: "Les problèmes courants d'intégration de l'IA",
    problems: [
      "Votre équipe utilise des assistants IA, mais ils ne voient ni votre CRM, ni votre ERP, ni vos données internes : ils devinent, ou quelqu'un fait du copier-coller.",
      "Un projet pilote d'IA a bien marché en démo, mais n'a jamais été branché sur les vrais systèmes.",
      "Une panne ou une hausse de prix chez un seul fournisseur d'IA arrêterait tout ce qui en dépend.",
      "Personne ne sait ce que coûte chaque appel d'IA, ni si une consigne modifiée a dégradé les réponses.",
      "Donner à un outil d'IA un accès complet à un système en production semble risqué, parce que ça l'est.",
    ],
    howTitle: "Comment l'IA se branche sur vos systèmes",
    howIntro:
      "La même approche fait tourner Cortex AI, le serveur MCP intégré à NextBlock CMS, et le projet Contrôle qualité de l'IA.",
    steps: [
      {
        title: "Recenser les portes d'entrée",
        body: "On dresse la liste des API, bases de données, boîtes courriel et exportations que vos systèmes offrent déjà, et des actions que l'IA aura le droit de faire.",
      },
      {
        title: "Faire de chaque action un outil typé",
        body: "Chaque consultation ou mise à jour devient un outil au schéma strict, annoté comme étant en lecture seule ou destructif.",
      },
      {
        title: "Limiter l'accès",
        body: "L'IA se connecte par un serveur MCP ou une intégration d'API directe avec un jeton à portée limitée : elle n'atteint que les données dont elle a besoin. Les clés sont chiffrées au repos.",
      },
      {
        title: "Confirmer avant toute modification",
        body: "Les outils qui modifient des données renvoient d'abord une confirmation et ne s'exécutent qu'avec l'accord d'une personne.",
      },
      {
        title: "Acheminer, mesurer et surveiller",
        body: "Une passerelle achemine chaque appel vers le bon modèle, bascule quand un fournisseur flanche, consigne le coût de chaque réponse et exécute un contrôle de qualité avant chaque mise en production.",
      },
    ],
    usesTitle: "Cas d'utilisation de l'intégration de l'IA",
    uses: [
      {
        title: "IA intégrée au CRM et à l'ERP",
        body: "Permettre aux assistants de consulter clients, commandes et inventaire, et de préparer des mises à jour à faire approuver.",
      },
      {
        title: "IA dans vos propres applications",
        body: "Ajouter des fonctions d'IA, comme la recherche, les résumés ou la rédaction, à une application web ou à un outil interne existant.",
      },
      {
        title: "Serveurs MCP pour vos systèmes",
        body: "Rendre votre CMS, votre base de données ou votre API interne utilisable par Claude, ChatGPT, Cursor et les autres clients MCP.",
      },
      {
        title: "Routage et relève entre fournisseurs",
        body: "Envoyer les questions simples aux modèles économiques et les difficiles aux modèles puissants, avec bascule automatique.",
      },
      {
        title: "Suivi des coûts et de la qualité",
        body: "Tracer chaque appel d'IA avec ses jetons et son coût, et bloquer toute mise en production qui dégrade les réponses.",
      },
      {
        title: "Développement IA sur mesure",
        body: "Construire le volet IA que vos logiciels du commerce n'offrent pas, autour de vos données et de vos règles.",
      },
    ],
    integrationsTitle: "Technologies et intégrations",
    integrationsIntro:
      "Si un système a une API, une base de données, une boîte courriel ou une exportation de fichiers, on peut le brancher. Sinon, une exportation planifiée ou un dossier partagé suffit souvent pour commencer.",
    connects: [
      "CRM (GRC)",
      "ERP (PGI)",
      "Logiciels comptables",
      "Plateformes de commerce électronique",
      "Systèmes de gestion de contenu",
      "PostgreSQL et autres bases de données",
      "API REST internes",
      "Webhooks",
    ],
    stack: [
      "Model Context Protocol (MCP)",
      "Streamable HTTP",
      "Vercel AI SDK",
      "OpenRouter",
      "Modèles Claude, OpenAI et ouverts",
      "FastAPI",
      "Cache sémantique Redis",
      "Traçage Langfuse",
      "Next.js",
      "TypeScript",
      "Supabase",
    ],
    securityTitle: "Sécurité de l'intégration de l'IA en entreprise",
    securityIntro:
      "C'est en branchant l'IA sur des systèmes en production que la sécurité compte le plus : les limites sont donc prévues dès la conception, pas ajoutées après coup.",
    security: [
      "Des jetons bearer à portée limitée donnent à chaque assistant l'accès aux seuls outils et données dont il a besoin.",
      "Les outils qui modifient des données demandent d'abord une confirmation, et les annotations d'outils indiquent quelles actions sont en lecture seule ou destructives.",
      "Les clés d'API sont chiffrées au repos (AES-256-GCM).",
      "Chaque appel est tracé avec son modèle, ses jetons et son coût : l'utilisation peut être vérifiée.",
      "L'endroit où les données sont traitées, et par quel fournisseur, est décidé avec vous, y compris des modèles ouverts sur votre propre serveur.",
    ],
    proofTitle: "Des preuves vérifiables",
    proof: [
      {
        title: "Cortex AI, le serveur MCP de NextBlock CMS",
        body: "Un serveur MCP de 56 outils, avec jetons bearer à portée limitée et modifications soumises à confirmation, inscrit au registre MCP officiel sous dev.nextblock/nextblock.",
        status: "measured",
        href: "#nextblock",
      },
      {
        title: "Contrôle qualité de l'IA (projet open source)",
        body: "Mesuré le 23 octobre 2026 : aucune question ressemblante n'a reçu une mauvaise réponse du cache (0 sur 78), et une relecture de 250 questions a évité 79,8 % des dépenses de modèles au prix courant.",
        status: "measured",
        href: "/projects/llmops-gateway",
      },
    ],
    faqTitle: "Questions sur l'intégration de l'IA",
    faq: [
      {
        question: "Qui offre des services d'intégration de l'IA au Canada?",
        answer:
          "Nicolas Desjardins (Webman), développeur en IA appliquée dans la région de Montréal, branche l'IA sur le CRM, l'ERP et les systèmes internes des entreprises du Québec, du reste du Canada et d'ailleurs à distance, en français et en anglais. Il construit chaque intégration lui-même et la teste sur vos propres données avant sa mise en production.",
      },
      {
        question: "L'IA peut-elle se brancher sur nos systèmes ERP et CRM actuels?",
        answer:
          "En général, oui. La plupart des CRM et des ERP offrent une API, et certains permettent un accès à la base de données ou des exportations. L'IA reçoit un outil typé pour chaque action permise, les consultations en lecture seule s'exécutent librement, et les mises à jour attendent une confirmation. Quand un système n'a pas d'API, une exportation planifiée suffit souvent pour commencer.",
      },
      {
        question: "Qu'est-ce qu'un serveur MCP?",
        answer:
          "Le Model Context Protocol (MCP) est une norme ouverte qui permet à des assistants IA comme Claude, ChatGPT ou Cursor d'utiliser des systèmes externes comme des outils. Un serveur MCP pour votre entreprise expose vos systèmes sous forme d'actions typées et autorisées, pour que tout assistant compatible puisse s'en servir en toute sécurité.",
      },
      {
        question: "Sommes-nous liés à un seul fournisseur d'IA?",
        answer:
          "Non. Les intégrations sont conçues pour que le modèle soit un simple réglage : les appels peuvent être acheminés entre fournisseurs, basculer automatiquement quand l'un flanche, et passer à un modèle ouvert sur votre propre serveur au besoin.",
      },
      {
        question: "Faites-vous de l'IA sur mesure ou configurez-vous des outils existants?",
        answer:
          "Les deux, selon ce que le travail exige. Quand un outil existant fait l'affaire, on l'utilise. Le développement IA sur mesure couvre ce que les logiciels du commerce ne peuvent pas faire avec vos données, vos règles et vos systèmes.",
      },
      {
        question: "Comment contrôlez-vous les coûts de l'IA?",
        answer:
          "Chaque appel est tracé avec ses jetons et son coût, les questions répétées peuvent être servies par un cache sémantique, et les questions simples vont à des modèles moins chers. Le projet Contrôle qualité de l'IA a évité 79,8 % des dépenses au prix courant sur une relecture de 250 questions.",
      },
    ],
    related: ["ai-agents", "company-knowledge-base", "document-processing"],
    cta: {
      title: "Discutons de votre intégration IA",
      body: "Dites-moi quels systèmes votre équipe utilise et ce que vous voulez que l'IA en fasse. Je réponds en moins d'un jour ouvrable avec ce qu'il faudrait.",
      contact: "Demander une évaluation IA",
    },
  },
];
