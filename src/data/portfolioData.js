import dailystockhunt1 from "../assets/dailystockhunt.png";
import dailystockhunt2 from "../assets/dailystockhunt-2.png";
import dailystockhunt3 from "../assets/dailystockhunt-3.png";
import wabsp1 from "../assets/wa-bsp.png";
import wabsp2 from "../assets/wa-bsp-2.png";
import wabsp3 from "../assets/wa-bsp-3.png";
import wabsp4 from "../assets/wa-bsp-4.png";
import dailyposter1 from "../assets/dailyposterai.png";
import dailyposter2 from "../assets/dailyposterai-2.png";
import dailyposter3 from "../assets/dailyposterai-3.png";
import vmco1 from "../assets/vmco.png";
import vmco2 from "../assets/vmco-2.png";
import inboxfortify1 from "../assets/inboxfortify.png";
import inboxfortify2 from "../assets/inboxfortify-2.png";
import inboxfortify3 from "../assets/inboxfortify-3.png";

export const PROFILE = {
  name: "Divyanshu Soni",
  headline: "Backend Engineer (4.5+ YOE)",
  location: "Rajasthan, India",
  availability: "Immediate Joiner",
  phone: "+91 73729 58746",
  phoneHref: "tel:+917372958746",
  email: "divyanshusoni061@gmail.com",
  avatarUrl: "https://github.com/divyanshusoni21.png",
  resumeUrl:
    "https://drive.google.com/file/d/1DG-GgNwjYZfNuzGi1RcHKIijPtYj5qfa/view",
  linkedinUrl: "https://www.linkedin.com/in/divyanshusoni/",
  githubUrl: "https://github.com/divyanshusoni21",
  twitterUrl: "https://x.com/Divyanshus061",
  inlineSkills: ["Python", "Django", "PostgreSQL", "Celery", "Redis" , "Docker", "CI/CD"],
};

export const SKILL_GROUPS = [
  {
    label: "Backend & APIs",
    items: [
      "Python",
      "Django",
      "Django REST Framework (DRF)",
      "Celery",
      "Pydantic",
      "Webhooks",
      "Server-Sent Events (SSE)",
      "JWT / OAuth2",
    ],
  },
  {
    label: "Databases & ORM",
    items: ["PostgreSQL", "SQL", "Redis", "MongoDB", "ORM Optimization"],
  },
  {
    label: "Infrastructure & CI/CD",
    items: [
      "Docker",
      "Docker Compose",
      "AWS (EC2, S3)",
      "GCP",
      "Nginx",
      "Gunicorn",
      "GitHub Actions (CI/CD)",
    ],
  },
  {
    label: "AI, Messaging & Payments",
    items: [
      "OpenAI API",
      "Gemini API",
      "MCP",
      "WhatsApp Cloud APIs",
      "Firebase Cloud Messaging (FCM)",
      "Stripe",
      "Razorpay",
    ],
  },
];

export const PRIMARY_PROJECTS = [
  {
    id: "yt-vidclipper",
    shortLabel: "Youtube Clipper",
    name: "YT VidClipper",
    hook: "Clip, speed-edit, download, or share a YouTube video interval without downloading the full file.",
    contextLabel: "Personal",
    githubUrl: "https://github.com/divyanshusoni21/Yt-Vidclipper",
    liveUrl: "https://yt-vidclipper-fe.vercel.app/",
    stack: [
      "Python",
      "Django",
      "FFmpeg",
      "yt-dlp",
      "Celery",
      "Redis",
      "PostgreSQL",
      "Docker",
      "Nginx",
      "GCP",
      "CI/CD",
    ],
    architectureFlow: [
      // "React Clip UI",
      // "Django REST API",
      // "Redis Queue",
      // "Celery + ThreadPool",
      // "yt-dlp (download_ranges)",
      // "FFmpeg Speed Engine",
    ],
    highlights: [
      "Engineered an IP rate-limited media pipeline using yt-dlp and FFmpeg to extract 5s–5m clips directly from YouTube streams into 720p & 480p MP4s concurrently, plus 0.25x–2x speed processing, offloading video streaming and downloads to Nginx.",
      "Isolated CPU-heavy video jobs from emails and disk cleanup across two Celery worker pools—supporting mid-crash re-queueing, smart retries, in-flight SIGTERM cancellation, and Redis poison-pill/timeout protection.",
      "Deployed via Docker Compose on a GCP VM, with GitHub Actions running automated Django tests, Docker build checks on PRs, and auto-deploy on main.",
    ],
    media: [
      {
        type: "iframe",
        videoSlug: "yt-vidclipper",
        aspectRatio: "937/652",
        alt: "YT VidClipper live demo video",
      },
    ],
  },

  {
    id: "whatsapp-bsp",
    shortLabel: "WhatsApp BSP",
    name: "WhatsApp BSP + CRM",
    hook: "1:1 WhatsApp customer chat and bulk template campaign platform via Meta's Cloud API.",
    contextLabel: "In house Relish",
    githubUrl: null,
    liveUrl: null,
    stack: [
      "Python",
      "Django",
      "PostgreSQL",
      "Redis",
      "Celery",
      "WhatsApp Cloud APIs",
      "SSE",
      "FCM",
      "Docker",
    ],
    architectureFlow: [
      // "Campaign API",
      // "ORM Chunk Iterator (500)",
      // "Celery Dispatch / Send",
      // "Meta Cloud API (~80/s)",
      // "Webhook + 26h Retry",
      // "SSE Live Chat",
    ],
    highlights: [
      "Architected an idempotent, queue-isolated Celery campaign pipeline handling 5,000+ recipients per campaign (rate-limited at 20 msg/s per worker, scaling to Meta's 80 msg/s cap)—preventing duplicates and fan-out memory spikes via SHA-256 keys, PostgreSQL SKIP LOCKED, and batched dispatch.",
      "Built HMAC-verified (X-Hub-Signature-256) Meta webhook ingestion offloaded to a dedicated Celery queue, feeding an automated post-send failure auditor that flags permanently undeliverable numbers and schedules 26-hour retries for transient delivery errors.",
      "Enabled low-latency multimedia 1:1 chat via a JWT-authenticated Redis Pub/Sub SSE broker and role-based FCM web push, with FFmpeg OGG/Opus voice-note conversion, dynamic CRM variable mapping, and timezone-aware off-hours auto-replies.",
    ],
    media: [
      { type: "image", src: wabsp1, alt: "WhatsApp BSP campaign dashboard" },
      { type: "image", src: wabsp2, alt: "WhatsApp BSP flow builder" },
      { type: "image", src: wabsp3, alt: "WhatsApp BSP analytics" },
      { type: "image", src: wabsp4, alt: "WhatsApp BSP CRM tags" },
    ],
  },
  {
    id: "dailystockhunt",
    shortLabel: "DailyStockHunt",
    name: "DailyStockHunt",
    hook: "Indian stock market news platform with automated filing ingestion, structured LLM sentiment analysis, and real-time investor alerts.",
    contextLabel: "Contract + Relish",
    githubUrl: null,
    liveUrl: "https://dailystockhunt.com/",
    stack: [
      "Python",
      "Django",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Celery",
      "Pydantic",
      "Pandas",
      "S3",
      "OpenAI API",
      "FCM",
      "Docker",
    ],
    architectureFlow: [
      // "Dynamic Cron (3m/15m)",
      // "Celery + ThreadPool",
      // "BS4 / Selenium Scrapers",
      // "Dedup + Filteration",
      // "OpenAI Sentiment & Translation",
      // "MongoDB && FCM Push Alert",
    ],
    highlights: [
      "Built an atomic bulk CSV ingestion pipeline (Bhavcopy and P/E datasets via batched bulk create and update) into PostgreSQL, powering a 10-signal Pandas quantitative screener REST API with post-commit O(1) version-token cache invalidation, per-key stampede locks, and post-cache pagination.",
      "Orchestrated 20+ market-aware Celery Beat pipelines across isolated queues, including a 3-minute market-hour worker with Redis NX+TTL locks, soft/hard task timeouts, and PyMuPDF metadata-fingerprinted deduplication parsing 30+ public NSE PDF & XML filings per run into MongoDB—preventing overlapping runs and duplicate filings.",
      "Engineered a multi-channel alert engine (watchlist/symbol intraday price thresholds, bulk/block deals, ASM/GSM, IPO, and instant/EOD stock news), delivering Brevo emails, category-targeted FCM web-push multicasts, and keyset cursor-paginated in-app notifications without duplicate or skipped bursts.",
      "Integrated OpenAI Structured Outputs service with Pydantic schemas across 7 market-intelligence workflows, bilingual EN/HI translation, and per-call token, latency, and USD cost auditing.",
    ],
    media: [
      { type: "image", src: dailystockhunt1, alt: "DailyStockHunt portal" },
      { type: "image", src: dailystockhunt2, alt: "DailyStockHunt market feed" },
      { type: "image", src: dailystockhunt3, alt: "DailyStockHunt sentiment view" },
    ],
  },
];

export const YT_CLIPPER_MCP_PROJECT = {
  id: "yt-vidclipper-mcp",
  shortLabel: "MCP",
  name: "YT VidClipper MCP Server",
  hook: "Model Context Protocol (MCP) server letting AI agents clip, monitor, cancel, and download YouTube videos directly from chat.",
  contextLabel: "Personal",
  githubUrl: "https://github.com/divyanshusoni21/yt-vidclipper-mcp",
  liveUrl: null,
  stack: [
    "Python",
    "MCP (Model Context Protocol)",
    "async httpx",
    "uvx",
    "Django REST API",
  ],
  architectureFlow: [],
  highlights: [
    "Built a stdio Model Context Protocol (MCP) server in Python (async httpx, uvx) exposing create clip, status, download, and cancellation tools alongside a limits resource so agents respect API rate caps and clip duration.",
    "Eliminated N LLM polling round-trips by polling job status every 3s inside the clip-creation tool with live MCP progress notifications and graceful timeout fallback.",
    "Implemented timestamp normalization (HH:MM:SS, MM:SS, seconds) to prevent TimeField parsing bugs, plus 64 KB chunked MP4 streaming.",
  ],
  media: [
    {
      type: "iframe",
      videoSlug: "yt-vidclipper-mcp",
      aspectRatio: "127/87",
      alt: "YT VidClipper MCP demo video",
    },
  ],
};

export const MORE_PROJECTS = [
  {
    id: "dailyposter-ai",
    shortLabel: "DailyPoster AI",
    name: "DailyPoster AI",
    hook: "In-house LinkedIn auto-post generator and publisher backend creating brand guidelines and posts via Gemini API and Celery workers.",
    contextLabel: "In-House · Relish",
    githubUrl: null,
    liveUrl: "https://dailyposter.ai/",
    stack: ["Python", "Django", "Gemini API", "Celery", "PostgreSQL"],
    architectureFlow: [
      // "Brand URL Input",
      // "RapidAPI Crawl",
      // "Async Celery Worker",
      // "Gemini Brand Extractor",
      // "Scheduled LinkedIn Post",
    ],
    highlights: [
      "Extracts brand voice, audience personas, and visual rules automatically from company websites & LinkedIn profiles.",
      "Runs multi-step Gemini prompt pipelines asynchronously inside Celery workers to keep APIs non-blocking.",
      "Powers automated post generation, preview approval, and scheduled publishing workflows.",
    ],
    media: [
      { type: "image", src: dailyposter1, alt: "DailyPoster AI dashboard" },
      { type: "image", src: dailyposter2, alt: "DailyPoster AI brand rules" },
      { type: "image", src: dailyposter3, alt: "DailyPoster AI post generator" },
    ],
  },
  {
    id: "vmco-gulf",
    shortLabel: "VMCO Gulf",
    name: "VMCO Gulf",
    hook: "B2B product catalog, lead capture backend, and automated WeasyPrint quote PDF generation.",
    contextLabel: "Client · Relish",
    githubUrl: null,
    liveUrl: "https://vmcogulf.com/",
    stack: ["Python", "Django", "PostgreSQL", "WeasyPrint PDF", "Celery", "Docker"],
    architectureFlow: [
      // "Buyer Quote Request",
      // "Django Lead API",
      // "Custom Admin CRM",
      // "WeasyPrint PDF Render",
      // "Async Email Dispatch",
    ],
    highlights: [
      "Designed and owned the Django backend, B2B product catalog schema, and custom internal admin CRM.",
      "Built server-side WeasyPrint PDF quotation rendering with asynchronous Celery email delivery to B2B buyers.",
      "Containerized full production stack with Docker, Nginx, and PostgreSQL.",
    ],
    media: [
      { type: "image", src: vmco1, alt: "VMCO Gulf catalog" },
      { type: "image", src: vmco2, alt: "VMCO Gulf admin CRM" },
    ],
  },
  {
    id: "inboxfortify",
    shortLabel: "InboxFortify",
    name: "InboxFortify",
    hook: "Email deliverability & sender-reputation SaaS with GraphQL APIs and Stripe billing.",
    contextLabel: "Client · Relish",
    githubUrl: null,
    liveUrl: "https://www.inboxfortify.com/",
    stack: ["Python", "Django", "GraphQL", "Stripe", "PostgreSQL"],
    architectureFlow: [],
    highlights: [
      "Built the core Django + GraphQL schema powering domain warmup and sender-reputation dashboards.",
      "Engineered subscription lifecycle billing with Stripe Checkout and idempotent webhook event processing.",
      "Implemented secure multi-tenant authentication and PostgreSQL query optimizations.",
    ],
    media: [
      { type: "image", src: inboxfortify1, alt: "InboxFortify landing" },
      { type: "image", src: inboxfortify2, alt: "InboxFortify dashboard" },
      { type: "image", src: inboxfortify3, alt: "InboxFortify Stripe billing" },
    ],
  },
];

export const ALL_PROJECTS = [...PRIMARY_PROJECTS, YT_CLIPPER_MCP_PROJECT, ...MORE_PROJECTS];

export const JOURNEY_ITEMS = [
  {
    id: "contract-dsh",
    tabLabel: "Contract (DailyStockHunt)",
    role: "Backend Engineer (Contract)",
    company: "DailyStockHunt",
    period: "Sep 2026 – Dec 2026",
    locationMeta: "Remote · Part-time contract (retained post-Relish)",
    availabilityBadge: "Available Immediately for Full-Time",
    companyUrl: "https://dailystockhunt.com/",
    companyUrlLabel: "Live Product",
    stack: ["Python", "Django / DRF", "PostgreSQL", "Pandas", "Redis", "REST APIs"],
    highlights: [
      "Retained on a part-time contract post-Relish to build Phase 2 backend data ingestion pipelines and quantitative screening APIs.",
      "Built an atomic bulk CSV ingestion pipeline (Bhavcopy and P/E datasets via batched bulk create and update) into PostgreSQL, powering a 10-signal Pandas quantitative screener REST API with post-commit O(1) version-token cache invalidation, per-key stampede locks, and post-cache pagination.",
    ],
  },
  {
    id: "relish",
    tabLabel: "Relish Development Solutions",
    role: "Backend Engineer",
    company: "Relish Development Solutions",
    period: "Nov 2021 – Sep 2026",
    locationMeta: "Remote · Intern (Nov 2021 – May 2022), Full-time (Jun 2022 – Sep 2026)",
    availabilityBadge: "4.5+ Years Production Ownership",
    companyUrl: "https://relishdevelopers.com/",
    companyUrlLabel: "Official Website",
    stack: [
      "Python",
      "Django / DRF",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Celery",
      "Docker",
      "AWS (EC2, S3)",
      "OpenAI / Gemini API",
      "Stripe / Razorpay",
    ],
    highlights: [
      "Complete backend ownership across client and in-house products (WhatsApp BSP, DailyStockHunt, DailyPoster AI, VMCO Gulf)—managing architecture, PostgreSQL/MongoDB & Django ORM optimization, payment integrations (Stripe, Razorpay), and containerized deployments.",
      "WhatsApp BSP: Architected an idempotent, queue-isolated Celery campaign pipeline (5,000+ recipients, scaling to Meta's 80 msg/s cap via SHA-256 keys & SKIP LOCKED), HMAC-verified webhook ingestion with 26-hour failure retries, and JWT-authenticated Redis Pub/Sub SSE 1:1 multimedia chat.",
      "DailyStockHunt: Orchestrated 20+ market-aware Celery Beat pipelines with Redis NX+TTL locks and PyMuPDF deduplication (30+ NSE PDF/XML filings/run), a multi-channel Brevo/FCM/in-app alert engine, and Pydantic-backed OpenAI Structured Outputs across 7 workflows with cost auditing.",
      "Additional Products: Architected DailyPoster AI's LinkedIn auto-post generator & publisher (Gemini API + Celery) and built VMCO Gulf's B2B product catalog, lead capture backend, and automated WeasyPrint quote PDF generation.",
    ],
  },
];

export const ON_CAMERA_VIDEOS = [
  {
    id: "video_intro",
    tabLabel: "Video Intro",
    title: "Video Introduction",
    category: "Introduction",
    description:
      "A quick introduction covering my background as a Backend Software Engineer, the systems I've built, and what I enjoy working on.",
    videoSlug: "video_intro",
    aspectRatio: "3/2",
    tags: ["Intro", "Backend Engineering", "Overview"],
  },
];
