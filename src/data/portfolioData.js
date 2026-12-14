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
  headline: "Backend Software Engineer (4.5+ YOE)",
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
  inlineSkills: ["Python", "Django", "PostgreSQL", "Celery", "Docker"],
};

export const SKILL_GROUPS = [
  {
    label: "Core",
    items: [
      "Python",
      "Django",
      "Django REST Framework (DRF)",
      "PostgreSQL",
      "Celery",
      "Redis",
      "Docker",
      "GitHub Actions (CI/CD)",
    ],
  },
  {
    label: "Integrations & APIs",
    items: [
      "WhatsApp Cloud APIs",
      "Firebase Cloud Messaging (FCM)",
      "Google Analytics",
      "OpenAI API",
      "Gemini API",
      "MCP",
    ],
  },
  {
    label: "Infrastructure & Web",
    items: [
      "AWS (EC2, S3)",
      "GCP",
      "DigitalOcean",
      "Nginx",
      "Gunicorn",
      "React.js",
      "GraphQL",
      "MongoDB",
      "JavaScript",
    ],
  },
  {
    label: "Scraping & Payments",
    items: ["BeautifulSoup", "Selenium", "Stripe", "Razorpay", "PhonePe"],
  },
];

export const PRIMARY_PROJECTS = [
  {
    id: "yt-vidclipper",
    shortLabel: "Youtube Clipper",
    name: "YT VidClipper",
    hook: "Clip, speed edit, download or share a YouTube video interval without downloading the full file.",
    contextLabel: "Personal",
    githubUrl: "https://github.com/divyanshusoni21/Yt-Vidclipper",
    liveUrl: "https://yt-vidclipper-fe.vercel.app/",
    stack: [
      "Python",
      "Django",
      "PostgreSQL",
      "Celery",
      "Redis",
      "Docker",
      "yt-dlp",
      "FFmpeg",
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
      "Built a IP rate-limited media processing pipeline that extracts 5s–5m segments directly from YouTube streams into 720p & 480p MP4s concurrently without full downloads, plus 0.25x–2x speed processing.",
      "Isolated CPU-heavy video jobs from emails and periodic disk cleanup across two Celery workers—supporting mid-crash re-queueing, smart retries, in-flight SIGTERM cancellation, and Redis poison-pill & timeout protection.",
      "Deployed via Docker Compose on a GCP VM, with GitHub Actions running automated Django tests, Docker build checks on PRs, and auto-deploy on main.",
    ],
    media: [
      {
        type: "iframe",
        src: "https://player.mux.com/lxrwvLRgq4mb02nnja5l37Q93gAbljQwFuRtCqSDsgB00",
        aspectRatio: "937/652",
        alt: "YT VidClipper live demo video",
      },
    ],
  },
  {
    id: "dailystockhunt",
    shortLabel: "DailyStockHunt",
    name: "DailyStockHunt",
    hook: "Indian Stock Market news platform with automated news ingestion, GPT sentiment analysis, and real-time investor alerts.",
    contextLabel: "Contract + Relish",
    githubUrl: null,
    liveUrl: "https://dailystockhunt.com/",
    stack: [
      "Python",
      "Django",
      "Celery",
      "Docker",
      "PostgreSQL",
      "MongoDB",
      "BeautifulSoup",
      "Selenium",
      "OpenAI API",
      "FCM",
      "React",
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
      "Built a dedicated Celery worker running every 3 minutes during market hours with Redis locks to parse public NSE PDF & XML filings concurrently, using OpenAI Structured Outputs for sentiment analysis and Hindi translations.",
      "Integrates ICICI Breeze, Accord APIS  to power live Nifty/NSE/BSE heatmaps, circuit-stock updates, big movers and FII/DII flows",
      "Implemented Multi-Channel Alert Engine (bulk/block deal, ASM/GSM, IPO, and watchlist news, price) , delivers alerts via Brevo email, Firebase push notifications",
    ],
    media: [
      { type: "image", src: dailystockhunt1, alt: "DailyStockHunt portal" },
      { type: "image", src: dailystockhunt2, alt: "DailyStockHunt market feed" },
      { type: "image", src: dailystockhunt3, alt: "DailyStockHunt sentiment view" },
    ],
  },
  {
    id: "whatsapp-bsp",
    shortLabel: "WhatsApp BSP",
    name: "WhatsApp BSP + CRM",
    hook: "1:1 WhatsApp customer chat, bulk template campaigns via Meta's Cloud API.",
    contextLabel: "In house Relish",
    githubUrl: null,
    liveUrl: null,
    stack: [
      "Python",
      "Django",
      "Celery",
      "PostgreSQL",
      "WhatsApp Cloud API",
      "SSE",
      "FCM",
      "React",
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
      "Architected an idempotent Celery campaign pipeline handling 5,000+ broadcasts at Meta's 80 msg/s limit, preventing duplicates and memory spikes via SHA-256 keys, PostgreSQL SKIP LOCKED, and batched dispatch.",
      "Built an automated post-send failure auditor that flags undeliverable numbers and schedules 26-hour retries for transient Meta delivery errors.",
      "Implemented multimedia 1:1 chat via Redis Pub/Sub SSE and Firebase push (with voice-note conversion using FFmpeg), dynamic CRM variable mapping and working/non-working hours auto-replies",
    ],
    media: [
      { type: "image", src: wabsp1, alt: "WhatsApp BSP campaign dashboard" },
      { type: "image", src: wabsp2, alt: "WhatsApp BSP flow builder" },
      { type: "image", src: wabsp3, alt: "WhatsApp BSP analytics" },
      { type: "image", src: wabsp4, alt: "WhatsApp BSP CRM tags" },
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
    "Django REST API",
  ],
  architectureFlow: [],
  highlights: [
    "Built a stdio MCP server in Python (async httpx, uvx) exposing clip, status, download, and cancellation tools alongside a limits resource so agents respect API rate caps and clip duration.",
      "Eliminated N LLM polling round-trips by polling job status every 3s inside create_clip with live MCP progress notifications and graceful timeout fallback.",
      "Implemented timestamp normalization (HH:MM:SS, MM:SS, seconds) to prevent TimeField parsing bugs, plus 64 KB chunked MP4 streaming."
  ],
  media: [
    {
      type: "iframe",
      src: "https://player.mux.com/87IQ02FSSmZ00001ZpkkGpRkMUFhFT9oQ5YVMjpRTO2UJM",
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
    hook: "Automated LinkedIn brand-voice extractor & scheduled post engine powered by Gemini APIs.",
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
    hook: "B2B industrial catalog, custom lead CRM, and server-side PDF quotation engine.",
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
    period: "Sept 2026 – Present",
    locationMeta: "Remote",
    availabilityBadge: "Available Immediately for Full-Time",
    companyUrl: "https://dailystockhunt.com/",
    companyUrlLabel: "Live Product",
    stack: ["Python", "Django", "Celery", "Redis", "MongoDB", "OpenAI API", "FCM", "React"],
    highlights: [
      "Engaged on a flexible, part-time contract post-agency handover to architect Phase 2 backend features ahead of commercial launch.",
      "Scaled live Celery + Redis + ThreadPoolExecutor scraping pipelines running on dynamic 5-min market-hour cron schedules.",
      "Integrated OpenAI GPT sentiment & Hindi translation workflows, Firebase FCM real-time alerts, and React UI integrations.",
    ],
  },
  {
    id: "relish",
    tabLabel: "Relish Development Solutions",
    role: "Backend Engineer",
    company: "Relish Development Solutions",
    period: "Nov 2021 – Sept 2026",
    locationMeta: "Remote · Intern Nov 2021–May 2022, Full-Time from Jun 2022",
    availabilityBadge: "4.5+ Years Production Ownership",
    companyUrl: "https://relishdevelopers.com/",
    companyUrlLabel: "Official Website",
    stack: [
      "Python",
      "Django / DRF",
      "PostgreSQL",
      "Celery",
      "Redis",
      "Docker",
      "AWS / DigitalOcean",
      "GitHub Actions",
    ],
    highlights: [
      "Complete backend ownership across 5+ client and in-house products (WhatsApp BSP, DailyStockHunt, DailyPoster AI, VMCO Gulf, InboxFortify).",
      "Architected crash-resilient distributed Celery pipelines handling ~80 msg/sec Meta Cloud API broadcasts and SSE live chat streaming.",
      "Eliminated database & memory bottlenecks using PostgreSQL B-tree indexing, select/prefetch_related, and chunked bulk_create.",
      "Led containerized production deployments using Docker Compose, Nginx, Gunicorn, AWS (EC2/S3), and GitHub Actions CI/CD.",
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
    src: "https://player.mux.com/gKFnryDaKB9THNrRfzEztDQN6PUu5mEqmQ00LdRz0102Fs",
    aspectRatio: "3/2",
    tags: ["Intro", "Backend Engineering", "Overview"],
  },
];
