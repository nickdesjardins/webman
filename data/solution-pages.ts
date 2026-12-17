/**
 * Full copy of the dedicated AI automation service pages (/ai-automation/<slug>
 * and /fr/ai-automation/<slug>). Server-only: the route passes one page, in
 * both editions, to the client view as props, so this long copy never joins
 * the shared client bundle. Names, paths and summaries used by links across
 * the site live in data/solutions.ts.
 *
 * The /ai-automation hub keeps the broad intent (AI automation for businesses,
 * company-wide automation, the consultant query); each page here owns one
 * narrower intent so the pages never compete for the same search. Every page
 * is backed by measured proof elsewhere on the site, and the same copy feeds
 * the page's Service and FAQPage graph in lib/json-ld.ts.
 *
 * Rules: proof follows the site-wide status labels (data/services.ts); uses
 * with no proof on the site (customer service, sales, accounting, CRM/ERP) are
 * typical uses, never given numbers; self-descriptions say "developer", never
 * "engineer" (see data/site.ts). The French edition is
 * data/fr/solution-pages.ts and satisfies the same type.
 */
import type { AutomationStep, FaqItem } from "@/data/automation";
import type { ServiceStatus } from "@/data/services";

export interface SolutionUse {
  title: string;
  body: string;
}

export interface SolutionProof {
  title: string;
  body: string;
  status: ServiceStatus;
  /** "/projects/x" (edition-relative) or "#anchor" (a section of the home page). */
  href: string;
}

export interface SolutionPageCopy {
  /** Matches a SolutionLink slug in data/solutions.ts. */
  slug: string;
  /** <title>, about 60 characters, ending in "| Webman". */
  metaTitle: string;
  /** Meta description, about 155 characters. */
  description: string;
  /** schema.org Service serviceType. */
  serviceType: string;
  eyebrow: string;
  /** The page's only h1. */
  title: string;
  lead: string;
  /** A quotable definition: the direct answer to "what is X?". */
  definition: { title: string; body: string };
  problemsTitle: string;
  problems: string[];
  howTitle: string;
  howIntro: string;
  steps: AutomationStep[];
  usesTitle: string;
  uses: SolutionUse[];
  integrationsTitle: string;
  integrationsIntro: string;
  /** Kinds of systems it connects to (categories, not vendor claims). */
  connects: string[];
  /** Technologies used in the proof projects. */
  stack: string[];
  securityTitle: string;
  securityIntro: string;
  security: string[];
  proofTitle: string;
  proof: SolutionProof[];
  faqTitle: string;
  faq: FaqItem[];
  /** Slugs of the other service pages to link at the bottom. */
  related: string[];
  cta: { title: string; body: string; contact: string };
}

export const solutionPages: SolutionPageCopy[] = [
  {
    slug: "company-knowledge-base",
    metaTitle: "AI Company Knowledge Base: Chat With Your Documents | Webman",
    description:
      "A private AI assistant that answers from your company's own documents and quotes the page. Built by Nicolas Desjardins (Webman), Montreal.",
    serviceType: "AI knowledge management system (retrieval-augmented generation)",
    eyebrow: "Enterprise AI knowledge management · Retrieval-augmented generation (RAG)",
    title: "An AI knowledge base built from your company's own documents",
    lead:
      "Your procedures, manuals, contracts and product files already hold the answers your team keeps asking for. I build private AI knowledge assistants that search those documents, answer in plain language, and quote the exact passage and page, so anyone can check the answer in seconds. When the documents do not cover a question, the assistant says so instead of guessing.",
    definition: {
      title: "What is an AI company knowledge base?",
      body: "An AI company knowledge base is a private assistant connected to your internal documents, so your team can chat with your company documents instead of digging through them. Staff ask questions in plain language and get answers drawn only from your own files, with the source quoted. The technique behind it is called retrieval-augmented generation (RAG): the system first finds the most relevant passages in your documents, then has a language model answer from those passages alone.",
    },
    problemsTitle: "Signs your company needs an AI knowledge base",
    problems: [
      "The same questions reach the same two or three experts every day.",
      "Procedures live in PDFs, shared drives and old emails, and nobody is sure which version is current.",
      "New employees take months to learn where things are written down.",
      "Customer service answers depend on who picks up the phone.",
      "Generic chatbots answer confidently but cannot show where the answer came from.",
      "Regulated work needs answers that can be traced back to the source document.",
    ],
    howTitle: "How a private AI knowledge assistant works",
    howIntro:
      "Under the hood it is AI document search, followed by an answer that must quote what the search found. This is the pipeline behind the Ask your manuals project, adapted to your documents and your systems.",
    steps: [
      {
        title: "Collect and read your documents",
        body: "PDFs, Word files, manuals, policies and web pages are read page by page, keeping headings and page numbers so every answer can point back to its source.",
      },
      {
        title: "Index them for meaning and for exact words",
        body: "Each passage is stored with a vector embedding for meaning and a keyword index for exact terms such as part numbers, procedure codes or regulation numbers. Both can live in your own PostgreSQL database.",
      },
      {
        title: "Find the best passages",
        body: "A question runs both searches at once, the results are fused, and a re-ranking model keeps only the few passages that actually answer it.",
      },
      {
        title: "Answer only from those passages",
        body: "The language model must answer from the retrieved passages and return the quotes it used. Every quote is checked against the stored document before anyone sees it.",
      },
      {
        title: "Decline when the documents are silent",
        body: "If no passage supports an answer, the assistant says the documents do not cover the question. A wrong answer costs more than no answer.",
      },
    ],
    usesTitle: "Use cases for a company knowledge base",
    uses: [
      {
        title: "Procedures and quality manuals",
        body: "Staff ask how to run a procedure and get the steps from the current version, with the page.",
      },
      {
        title: "Regulatory and compliance documents",
        body: "Compliance teams check what a regulation or a licence actually says, quoted word for word.",
      },
      {
        title: "Customer service",
        body: "Agents answer customers from your product documentation and policies instead of from memory.",
      },
      {
        title: "HR policies and onboarding",
        body: "New employees ask about benefits, leave or tools and get the answer from the handbook.",
      },
      {
        title: "Product and technical files",
        body: "Sales and support find a specification, a dosage or a compatibility detail in seconds.",
      },
      {
        title: "AI agents that need facts",
        body: "The same knowledge base feeds your AI agents, so automated work relies on the same sources as your people.",
      },
    ],
    integrationsTitle: "Technologies and integrations",
    integrationsIntro:
      "The knowledge base reads documents where they already live and answers where your team already works.",
    connects: [
      "PDF, Word and text documents",
      "Shared drives and document folders",
      "Intranets and help centers",
      "Your website or web app",
      "Internal chat or a private web page",
      "Your AI agents, through an API or MCP",
    ],
    stack: [
      "PostgreSQL",
      "pgvector (HNSW)",
      "Full-text search (tsvector)",
      "Reciprocal Rank Fusion",
      "Cross-encoder re-ranking",
      "FastAPI",
      "Pydantic",
      "PyMuPDF",
      "OpenRouter, Claude or OpenAI models",
    ],
    securityTitle: "Security and privacy of your documents",
    securityIntro:
      "Internal documents are often the most sensitive data a company has, so where they go is decided with you before anything is built.",
    security: [
      "The search index can live in your own PostgreSQL database, on your own server or in a cloud region you choose.",
      "The language model can be a commercial API, a provider hosted in your region, or an open model running on your own hardware.",
      "Adding documents requires an operator key, and usage can be capped per person and per day.",
      "An answer cannot cite a page the system never read: quotes are matched against the stored text, and page numbers come from the database, never from the model.",
      "For Quebec companies, where personal information is stored is also a Law 25 question, so it is settled up front.",
    ],
    proofTitle: "Proof you can check",
    proof: [
      {
        title: "Ask your manuals (open-source build)",
        body: "6 of 6 recorded questions answered with verified quotes, and the one question the documents did not cover was declined (14 October 2026). Public code and a live demo.",
        status: "measured",
        href: "/projects/compliance-document-search",
      },
      {
        title: "Hybrid search in production at New Roots Herbal Inc.",
        body: "Hybrid retrieval (keyword plus vector search) with strict validation replaced legacy third-party vendors and saved more than $90,000 in software licensing.",
        status: "record",
        href: "#experience",
      },
    ],
    faqTitle: "Questions about AI knowledge bases",
    faq: [
      {
        question: "Who builds AI assistants that use company documents?",
        answer:
          "Nicolas Desjardins, who works as Webman (webman.dev), builds private AI knowledge assistants for businesses in Montreal, across Quebec and Canada, and remotely worldwide. He designs the retrieval pipeline, connects it to your documents and systems, and measures it on your own questions before rollout.",
      },
      {
        question: "Can we chat with our company documents without sending them everywhere?",
        answer:
          "Yes. The index can stay in your own database, and the model can run with a provider in the region you choose or on your own server. Only the few passages needed to answer a question are sent to the model.",
      },
      {
        question: "How is this different from ChatGPT?",
        answer:
          "A general chatbot answers from what it learned on the public internet. A company knowledge base answers only from your documents, quotes the passage it used, and says so when your documents do not cover the question.",
      },
      {
        question: "Which documents can it read?",
        answer:
          "Text-based PDFs, Word documents, web pages and plain text are the usual starting point. Scanned documents need a text-recognition (OCR) step first, which is added when your files need it.",
      },
      {
        question: "How do you know the answers are right?",
        answer:
          "Before rollout, the assistant is tested on a set of your real questions with known answers, and you see the results. In production, every answer carries its quotes, so anyone can check it against the source.",
      },
    ],
    related: ["ai-agents", "document-processing", "ai-integration"],
    cta: {
      title: "Build your company's AI knowledge base",
      body: "Tell me which documents your team searches most and who asks the questions. I reply within one business day with what it would take.",
      contact: "Get an AI automation assessment",
    },
  },
  {
    slug: "ai-agents",
    metaTitle: "Custom AI Agents & AI Workflow Automation | Webman",
    description:
      "AI agents that run multi-step business workflows and wait for a person before anything risky. Custom AI agent development by Nicolas Desjardins (Webman).",
    serviceType: "AI agent development and AI workflow automation",
    eyebrow: "AI agents · AI workflow and business process automation",
    title: "Custom AI agents for your business operations",
    lead:
      "An AI agent does more than answer a question: it looks things up in your systems, drafts the work, checks it against your rules, and hands it to the next step. I build custom AI agents that take repetitive, multi-step work off your team and stop for a person before anything is sent, published or changed, with every decision on record.",
    definition: {
      title: "What is an AI agent for business?",
      body: "An AI agent is software that uses a language model to carry out a task in several steps, calling tools along the way: a database lookup, a document search, a draft, a check, a message. Unlike a fixed automation script, it handles varied inputs and recovers from a failed check. Unlike a chatbot, it acts. Business-grade agents add the limits that make this safe: typed tools, strict permissions, deterministic rule checks and human approval on the risky steps.",
    },
    problemsTitle: "When an AI agent is the right tool",
    problems: [
      "A task follows the same steps every time, but the inputs are messy: emails, notes, product data.",
      "Staff copy information between systems by hand: from the inbox to the CRM, from the ERP to a spreadsheet.",
      "Drafting product listings, replies or reports takes hours, and someone still has to check them against the rules.",
      "Classic automation tools break as soon as an input does not match the template.",
      "You want automation, but nothing may reach a customer or a regulator without a person's approval.",
    ],
    howTitle: "How supervised AI agents work",
    howIntro:
      "This is the design of the Supervised operations agents project, which pauses for a person before every dispatch.",
    steps: [
      {
        title: "Map the workflow",
        body: "Write down the inputs, the rules, the systems involved and the exact steps where a person must decide.",
      },
      {
        title: "Give each action a typed tool",
        body: "Lookups, drafts and updates become tools with strict schemas. Read-only tools run freely; tools that change data are limited to what the workflow needs.",
      },
      {
        title: "Check the work with rules, not only with AI",
        body: "A validator reviews each draft, and deterministic checks enforce the rules a model can miss, such as a number that must match your records. When a check fails, the agent revises within a fixed budget, then escalates to a person.",
      },
      {
        title: "Pause for approval",
        body: "Before anything is sent, published or changed, the workflow stops and waits, even across restarts. The reviewer approves, edits or rejects.",
      },
      {
        title: "Act and log",
        body: "Only after a recorded human decision does the agent act, for example through a signed webhook to your system. Every step and decision is kept in an audit log.",
      },
    ],
    usesTitle: "Use cases for AI agents in a business",
    uses: [
      {
        title: "Product listings and catalog content",
        body: "Draft product pages and marketplace listings from your inventory data, checked against your rules before publication.",
      },
      {
        title: "Sales automation and CRM updates",
        body: "Draft follow-up emails and update CRM records after a meeting or an order, for a person to approve.",
      },
      {
        title: "Customer service automation",
        body: "Sort incoming requests, look up the order or the account, and draft a reply from your own documentation.",
      },
      {
        title: "Compliance checks",
        body: "Check marketing copy, labels or documents against licences and regulations before anything goes out.",
      },
      {
        title: "Order and inventory operations",
        body: "Follow up on late orders, low stock or mismatched records, and prepare the action for approval.",
      },
      {
        title: "Administrative automation",
        body: "Prepare reports, fill in forms and route requests to the right person, with each step recorded.",
      },
    ],
    integrationsTitle: "Technologies and integrations",
    integrationsIntro:
      "Agents reach your systems through the doors those systems already have: an API, a database, an inbox, a file export or an MCP server.",
    connects: [
      "CRM and ERP systems",
      "Accounting and inventory software",
      "Email inboxes",
      "E-commerce platforms",
      "Databases (read-only by default)",
      "Webhooks to any system",
      "Your company knowledge base",
    ],
    stack: [
      "LangGraph",
      "Python",
      "FastAPI",
      "Pydantic",
      "PostgreSQL checkpoints",
      "HMAC-signed webhooks",
      "Model Context Protocol (MCP)",
      "OpenRouter, Claude or OpenAI models",
    ],
    securityTitle: "Security, control and accountability",
    securityIntro:
      "An agent should never have more access, or more freedom, than the person who would otherwise do the job.",
    security: [
      "Database access is read-only and parameterized unless the workflow explicitly needs to write.",
      "Nothing is sent, published or changed without a recorded human decision; a rejection ends the run with nothing sent.",
      "Deterministic checks overrule the model on mechanical rules such as amounts, dosages or mandatory statements.",
      "Outgoing calls are signed, retried safely and written to an audit log, so every action can be traced.",
      "API keys and tokens are scoped to the workflow and kept out of the logs.",
    ],
    proofTitle: "Proof you can check",
    proof: [
      {
        title: "Supervised operations agents (open-source build)",
        body: "6 scenarios recorded on 15 October 2026: every dispatch behind a recorded human decision, and a swapped probiotic dosage caught by a deterministic check after the AI validator missed it. 520 tests passing on 19 November 2026.",
        status: "measured",
        href: "/projects/multi-agent-operations",
      },
      {
        title: "AI asset pipeline at New Roots Herbal Inc.",
        body: "A multi-model generative AI pipeline (Claude, OpenAI Codex and Gemini) cut product catalog asset turnaround from several weeks to 40 minutes per SKU.",
        status: "record",
        href: "#experience",
      },
    ],
    faqTitle: "Questions about AI agents",
    faq: [
      {
        question: "Who develops custom AI agents for companies?",
        answer:
          "Nicolas Desjardins (Webman), an applied AI developer in the Greater Montreal Area, builds custom AI agents for businesses in Quebec, across Canada and remotely worldwide. Each agent is designed around one of your workflows, connected to your systems, and tested on your own cases before rollout.",
      },
      {
        question: "What is the difference between an AI agent and workflow automation tools?",
        answer:
          "Rule-based automation tools move data along a fixed path and stop when an input does not fit. An AI agent reads varied inputs, drafts content and decides which tool to call next. The two work well together: fixed rules where the path is known, an agent where judgment on messy input is needed, and a person on the risky steps.",
      },
      {
        question: "Can AI agents handle customer service or sales?",
        answer:
          "They can do the preparation: sort requests, look up the order or the account, draft the reply or the follow-up, and update the CRM. Whether a reply goes out on its own or waits for a person is your decision, and it can differ by type of request.",
      },
      {
        question: "What stops an AI agent from making a costly mistake?",
        answer:
          "Limits built into the design: read-only access by default, typed tools, deterministic rule checks that overrule the model, a bounded number of retries, and human approval before any action that sends, publishes or changes something.",
      },
      {
        question: "Do the agents depend on a single AI provider?",
        answer:
          "No. They run on an ordered chain of models with automatic fallback, so a failing or withdrawn model does not stop the work, and the chain itself is configuration that can point to another provider.",
      },
    ],
    related: ["company-knowledge-base", "document-processing", "ai-integration"],
    cta: {
      title: "Automate your business with AI agents",
      body: "Describe the workflow that takes the most hours each week. I reply within one business day with what an agent could take over and where a person stays in charge.",
      contact: "Get an AI automation assessment",
    },
  },
  {
    slug: "document-processing",
    metaTitle: "AI Document Processing & Invoice Automation | Webman",
    description:
      "Invoices, forms and emails turned into validated data for your accounting software or ERP. AI document processing by Nicolas Desjardins (Webman), Montreal.",
    serviceType: "AI document processing and data entry automation",
    eyebrow: "AI document processing · Invoice and email automation",
    title: "AI document processing: invoices, forms and emails without retyping",
    lead:
      "Every invoice, purchase order, form or email that someone retypes is time lost and a chance for error. I build AI document processing that reads these documents, extracts the data your systems need, checks it, and delivers clean records to your accounting software, ERP or database. Every total is re-added to the cent, and nothing comes out until it passes a validated schema.",
    definition: {
      title: "What is AI document processing?",
      body: "AI document processing uses language models to read unstructured documents, such as PDFs, scans, email threads and receipts, and turn them into structured data: supplier, dates, line items, taxes, totals. Unlike template-based OCR, it handles a new layout without a new template. Business-grade extraction adds what a model alone does not give: schema validation, recomputed totals, a fallback when a provider fails, and a person to review the exceptions.",
    },
    problemsTitle: "Signs your documents are ready for AI automation",
    problems: [
      "Staff retype supplier invoices and purchase orders into the accounting software.",
      "Every supplier uses a different layout, so template-based tools keep breaking.",
      "A shared inbox receives orders, questions and invoices mixed together, and someone sorts it by hand.",
      "Typing errors in amounts or taxes are found at month end, not at entry.",
      "Expense receipts and forms pile up until someone has a free afternoon.",
    ],
    howTitle: "How AI document processing works",
    howIntro:
      "This is the pipeline behind the Invoice reader project, which read 21 of 21 test invoices fully correct on its dated benchmark.",
    steps: [
      {
        title: "Receive the document",
        body: "Documents arrive by email, upload, shared folder or API. Size limits and input checks run before any AI model is called.",
      },
      {
        title: "Extract to a strict schema",
        body: "The model must return the exact fields your system expects, in a fixed structure, at temperature 0, so the output is predictable.",
      },
      {
        title: "Fall back when a provider fails",
        body: "If a model is slow, down or returns malformed data, the request moves to another provider automatically, so the intake queue keeps moving.",
      },
      {
        title: "Validate and recompute",
        body: "Line totals are re-added to the cent, currencies are normalized, and any record that fails validation is flagged instead of saved.",
      },
      {
        title: "Deliver to your systems",
        body: "Clean records go to your accounting software, ERP or database through its API or an import file, and exceptions go to a person.",
      },
    ],
    usesTitle: "Use cases for AI document automation",
    uses: [
      {
        title: "Invoice automation",
        body: "Supplier invoices read from PDFs, scans or emails and entered into accounting with the totals checked.",
      },
      {
        title: "Purchase orders and receipts",
        body: "Orders matched to their documents, and receipts captured for expense reports.",
      },
      {
        title: "Email automation",
        body: "Incoming emails sorted by type, key details extracted, and replies drafted for a person to send.",
      },
      {
        title: "Forms and applications",
        body: "Intake forms, applications and requests turned into clean records in your database or CRM.",
      },
      {
        title: "Accounting automation",
        body: "Fewer manual entries for your bookkeeper, with every extracted amount validated before it lands.",
      },
      {
        title: "Administrative paperwork",
        body: "Certificates, delivery notes and other recurring documents filed and indexed automatically.",
      },
    ],
    integrationsTitle: "Technologies and integrations",
    integrationsIntro:
      "Extracted data goes wherever your team already works, through an API, a database or an import file.",
    connects: [
      "Accounting software",
      "ERP systems",
      "CRM systems",
      "Email inboxes",
      "Shared folders and document storage",
      "Databases and spreadsheets (CSV)",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Pydantic v2",
      "Strict JSON schema outputs",
      "Multi-provider model fallback",
      "OpenRouter, Claude or OpenAI models",
      "Pytest",
      "GitHub Actions",
    ],
    securityTitle: "Security and accuracy safeguards",
    securityIntro:
      "Financial documents carry names, amounts and account details, so the pipeline is built to protect them and to refuse bad data.",
    security: [
      "Inputs are size-limited and checked before any model sees them, and instructions hidden inside a document are neutralized.",
      "Logs record the model and the timing, never the supplier name or the invoice number in normal operation.",
      "Nothing is saved until it passes a validated schema and the totals add up.",
      "The model, and the region where documents are processed, are chosen with you, including an open model on your own server.",
      "Exceptions go to a person, and every record can be traced back to its source document.",
    ],
    proofTitle: "Proof you can check",
    proof: [
      {
        title: "Invoice reader (open-source build)",
        body: "21 of 21 test invoices fully correct on the 7 October 2026 benchmark, ten provider failure classes covered by offline tests, and $0.00 marginal cost per request on the default model chain.",
        status: "measured",
        href: "/projects/invoice-data-extraction",
      },
    ],
    faqTitle: "Questions about AI document processing",
    faq: [
      {
        question: "Can AI read our invoices and enter them into our accounting software?",
        answer:
          "Yes. The AI extracts the supplier, dates, line items, taxes and totals into a fixed structure, recomputes the totals, and sends the record to your accounting software or ERP through its API or an import file. Invoices that fail a check go to a person instead.",
      },
      {
        question: "Do we need a template for each supplier?",
        answer:
          "No. Unlike template-based OCR, a language model reads whatever layout it is given. New suppliers work without setup, and the schema check catches anything that does not fit.",
      },
      {
        question: "How accurate is AI invoice extraction?",
        answer:
          "It depends on your documents, which is why each project is measured on a set of your real invoices before rollout. The open-source Invoice reader read 21 of 21 test invoices fully correct on its dated benchmark, and every figure on its page can be re-derived from saved records.",
      },
      {
        question: "Can you automate our email inbox too?",
        answer:
          "Yes. Incoming emails can be sorted by type (order, invoice, question, complaint), their key details extracted, and a reply drafted from your documentation. Replies can wait for a person to approve them before they are sent.",
      },
      {
        question: "What happens when the AI is not sure?",
        answer:
          "The record is not saved. Anything that fails validation, or that your rules flag for review, goes to a person with the source document attached.",
      },
    ],
    related: ["ai-agents", "company-knowledge-base", "ai-integration"],
    cta: {
      title: "Stop retyping invoices and forms",
      body: "Describe the documents your team retypes and where the data goes. I reply within one business day with what it would take.",
      contact: "Get an AI automation assessment",
    },
  },
  {
    slug: "ai-integration",
    metaTitle: "AI Integration Services for CRM, ERP & Your Systems | Webman",
    description:
      "Connect AI to your CRM, ERP, databases and internal tools, safely. MCP servers, LLM integration and custom AI development by Nicolas Desjardins (Webman).",
    serviceType: "AI integration services and custom AI development",
    eyebrow: "Enterprise AI integration · MCP servers · Custom AI development",
    title: "AI integration with the CRM, ERP and software you already run",
    lead:
      "AI is only as useful as what it can reach. I connect language models and AI assistants to your CRM, ERP, databases and internal tools, so they can look up real records and, with your approval, update them. Every integration is custom-built around the software you already use, with scoped access, provider fallback and a log of every call.",
    definition: {
      title: "What does AI integration mean for a business?",
      body: "AI integration connects a language model to your own systems so it works with your real data instead of guessing. It can be a direct API integration inside an application, or a Model Context Protocol (MCP) server that lets assistants such as Claude, ChatGPT or Cursor use your systems as tools. Either way, each action is a typed tool with a strict schema, access is limited to what the task needs, and changes wait for a confirmation.",
    },
    problemsTitle: "Common AI integration problems",
    problems: [
      "Your team uses AI assistants, but they cannot see your CRM, ERP or internal data, so they guess or someone copies and pastes.",
      "An AI pilot worked in a demo but was never connected to the real systems.",
      "One AI provider's outage or price change would stop everything built on it.",
      "Nobody knows what each AI call costs, or whether a prompt change made the answers worse.",
      "Giving an AI tool full access to a production system feels like a risk, because it is.",
    ],
    howTitle: "How AI is connected to your systems",
    howIntro:
      "The same approach runs Cortex AI, the MCP server built into NextBlock CMS, and the AI quality gate project.",
    steps: [
      {
        title: "Inventory the doors",
        body: "List the APIs, databases, inboxes and exports your systems already offer, and the actions the AI should be allowed to take.",
      },
      {
        title: "Turn each action into a typed tool",
        body: "Each lookup or update becomes a tool with a strict schema, annotated as read-only or destructive.",
      },
      {
        title: "Scope the access",
        body: "The AI connects through an MCP server or a direct API integration with a scoped token, so it reaches only the records it needs. Keys are encrypted at rest.",
      },
      {
        title: "Confirm before changing anything",
        body: "Tools that change data return a confirmation first and run only after a person agrees.",
      },
      {
        title: "Route, measure and monitor",
        body: "A gateway routes each call to the right model, falls back when a provider fails, records what each answer cost, and runs a quality check before changes ship.",
      },
    ],
    usesTitle: "Use cases for AI integration",
    uses: [
      {
        title: "CRM and ERP AI integration",
        body: "Let assistants look up customers, orders and inventory, and prepare updates for approval.",
      },
      {
        title: "AI inside your own applications",
        body: "Add AI features, such as search, summaries or drafting, to an existing web app or internal tool.",
      },
      {
        title: "MCP servers for your systems",
        body: "Make your CMS, database or internal API usable by Claude, ChatGPT, Cursor and other MCP clients.",
      },
      {
        title: "Provider routing and fallback",
        body: "Send easy questions to cheap models and hard ones to strong models, with automatic failover.",
      },
      {
        title: "Cost and quality monitoring",
        body: "Trace every AI call with its tokens and cost, and block releases that make the answers worse.",
      },
      {
        title: "Custom AI development",
        body: "Build the AI component your off-the-shelf software does not offer, around your own data and rules.",
      },
    ],
    integrationsTitle: "Technologies and integrations",
    integrationsIntro:
      "If a system has an API, a database, an email inbox or a file export, it can be connected. When it has none, a scheduled export or a shared folder is often enough to start.",
    connects: [
      "CRM systems",
      "ERP systems",
      "Accounting software",
      "E-commerce platforms",
      "Content management systems",
      "PostgreSQL and other databases",
      "Internal REST APIs",
      "Webhooks",
    ],
    stack: [
      "Model Context Protocol (MCP)",
      "Streamable HTTP",
      "Vercel AI SDK",
      "OpenRouter",
      "Claude, OpenAI and open models",
      "FastAPI",
      "Redis semantic cache",
      "Langfuse tracing",
      "Next.js",
      "TypeScript",
      "Supabase",
    ],
    securityTitle: "Security for enterprise AI integration",
    securityIntro:
      "Connecting AI to production systems is where security matters most, so the limits are designed in, not added later.",
    security: [
      "Scoped bearer tokens give each assistant access to only the tools and records it needs.",
      "Tools that change data ask for confirmation first, and tool annotations declare which actions are read-only or destructive.",
      "API keys are encrypted at rest (AES-256-GCM).",
      "Every call is traced with its model, tokens and cost, so usage can be audited.",
      "Where data is processed, and by which provider, is decided with you, including open models on your own server.",
    ],
    proofTitle: "Proof you can check",
    proof: [
      {
        title: "Cortex AI, the NextBlock CMS MCP server",
        body: "An MCP server with 56 tools, scoped bearer tokens and confirmation-gated changes, listed in the official MCP Registry as dev.nextblock/nextblock.",
        status: "measured",
        href: "#nextblock",
      },
      {
        title: "AI quality gate (open-source build)",
        body: "Measured on 23 October 2026: no look-alike question got a wrong cached answer (0 of 78), and a 250-question replay avoided 79.8% of the list-price model spend.",
        status: "measured",
        href: "/projects/llmops-gateway",
      },
    ],
    faqTitle: "Questions about AI integration",
    faq: [
      {
        question: "Who offers AI integration services in Canada?",
        answer:
          "Nicolas Desjardins (Webman), an applied AI developer in the Greater Montreal Area, connects AI to CRM, ERP and internal systems for businesses in Quebec, across Canada and remotely worldwide, in English and French. He builds each integration himself and tests it on your own data before it reaches production.",
      },
      {
        question: "Can AI connect to our existing ERP and CRM systems?",
        answer:
          "Usually, yes. Most CRM and ERP systems offer an API, and some allow database or export access. The AI gets a typed tool for each action it may take, read-only lookups run freely, and updates wait for a confirmation. When a system has no API, a scheduled export is often enough to start.",
      },
      {
        question: "What is an MCP server?",
        answer:
          "The Model Context Protocol (MCP) is an open standard that lets AI assistants such as Claude, ChatGPT or Cursor use outside systems as tools. An MCP server for your company exposes your systems as a set of typed, permissioned actions, so any compatible assistant can use them safely.",
      },
      {
        question: "Are we locked into one AI provider?",
        answer:
          "No. Integrations are built so the model is a setting: calls can be routed between providers, fall back automatically when one fails, and move to an open model on your own server if you need to.",
      },
      {
        question: "Do you build custom AI or configure off-the-shelf tools?",
        answer:
          "Both, depending on what the job needs. When an existing tool does the job, it is used. Custom AI development covers what off-the-shelf software cannot do with your data, your rules and your systems.",
      },
      {
        question: "How do you control AI costs?",
        answer:
          "Each call is traced with its tokens and cost, repeated questions can be answered from a semantic cache, and easy questions go to cheaper models. The AI quality gate project avoided 79.8% of list-price spend on a 250-question replay.",
      },
    ],
    related: ["ai-agents", "company-knowledge-base", "document-processing"],
    cta: {
      title: "Discuss your AI integration",
      body: "Tell me which systems your team uses and what you want AI to do with them. I reply within one business day with what it would take.",
      contact: "Get an AI automation assessment",
    },
  },
];
