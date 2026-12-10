// Case-study content mirrored from the Tekvers reference site (https://www.tekvers.com/projects).
export type CaseStudy = {
  slug: string; name: string; tagline: string; pills: string[]; image: string; overview: string;
  industry: string; stack: string; servicesLabel: string; liveUrl?: string; liveLabel?: string;
  background: string[]; challenge: string[]; solution: string[];
  steps: { title: string; body: string }[]; delivered: string[]; outcomes: string[]; outcomeNote: string;
  tech: string[]; services: { href: string; label: string }[]; reading: { href: string; title: string; kind: string }[];
};

export const caseStudies: CaseStudy[] = [
 {
  "slug": "zallo",
  "name": "Zallo",
  "tagline": "Gateway-led suite—production multi-tenant AI receptionist (zallo.ai) plus NestJS/Next.js business SKUs (CRM, POS, finance, HRM, inventory, CMS) with a shared portal UI.",
  "pills": [
   "Software",
   "ERP",
   "AI",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/erp-saas-solution.jpeg",
  "overview": "Zallo: a gateway-led suite with a production multi-tenant AI receptionist (zallo.ai) plus NestJS/Next.js business SKUs with a shared portal UI. An end-to-end receptionist loop: answer → book → SMS follow-up.",
  "industry": "Multi-product enterprise suite",
  "stack": "NestJS, Next.js, TypeScript, Supabase Postgres + RLS",
  "servicesLabel": "ERP & Digital Transformation, Software Development, Cloud & DevOps",
  "liveUrl": "https://zallo.ai",
  "liveLabel": "zallo.ai",
  "background": [
   "Zallo is a multi-product business software suite that evolved from a .NET ERP into per-product NestJS APIs and Next.js portals. Its flagship product is the AI Receptionist at zallo.ai: Twilio and Vapi voice that books against real availability, answers FAQs, transfers to humans, recovers missed calls by SMS, and includes tenant and admin portals with Stripe billing. A central Platform gateway handles identity, entitlements, a unified suite home, and handoff between products. Sibling modules—CRM, POS, Finance, HRM, Inventory, Procurement, Manufacturing, Projects, Reports, AI CMS, and Medical Billing—are independently deployable and share the same patterns and Supabase Postgres foundation."
  ],
  "challenge": [
   "Appointment businesses lose bookings when phones go unanswered, and operators also need modular back-office products instead of a single legacy monolith on one release train."
  ],
  "solution": [
   "Zallo: a gateway-led suite with a production multi-tenant AI receptionist (zallo.ai) plus NestJS/Next.js business SKUs with a shared portal UI.",
   "An end-to-end receptionist loop: answer → book → SMS follow-up."
  ],
  "steps": [
   {
    "title": "Wedge then suite",
    "body": "Ship the receptionist as the revenue wedge, then expand through entitled sibling products rather than a forced monolith rewrite."
   },
   {
    "title": "Gateway first",
    "body": "Identity, entitlements, and handoff live in the Platform gateway so each product stays focused on its domain."
   },
   {
    "title": "Shared foundations",
    "body": "Common contracts and a shared portal UI library keep every product consistent and fast to build."
   }
  ],
  "delivered": [
   "AI receptionist product (voice, portals, APIs, SMS, Stripe billing, marketing site)",
   "Platform gateway for auth, entitlements, and suite home",
   "Modular product APIs and portals across CRM, POS, finance, HRM, inventory, manufacturing, projects, reports, and CMS",
   "Shared TypeScript contracts and portal UI library",
   "Docker Compose and Caddy deployment for the receptionist",
   "Vertical presets from med spa to adjacent appointment businesses"
  ],
  "outcomes": [
   "End-to-end receptionist loop: answer → book → SMS follow-up",
   "Independent module delivery with shared identity patterns",
   "Clearer commercial packaging per Zallo product",
   "Modern NestJS/Next.js path off a legacy .NET ERP"
  ],
  "outcomeNote": "Zallo behaves like a product family—clinics get a production AI front desk, operators add business modules as needed, and identity and entitlements stay centralized without forcing one release train.",
  "tech": [
   "NestJS",
   "Next.js",
   "TypeScript",
   "Supabase Postgres + RLS",
   "Twilio",
   "Vapi",
   "Stripe",
   "Tailwind",
   "Docker Compose",
   "Caddy",
   "CQRS"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   },
   {
    "href": "/services/ai-receptionist",
    "label": "AI Receptionist"
   }
  ],
  "reading": []
 },
 {
  "slug": "velay",
  "name": "Velay",
  "tagline": "Velay—Pakistan sports & gaming venue SaaS with live court ops, map booking, Pakistan payments, and multi-surface realtime.",
  "pills": [
   "Software",
   "AI",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/velay.jpeg",
  "overview": "Velay: Pakistan sports & gaming venue SaaS with live court ops, map booking, Pakistan payments, and multi-surface realtime. An end-to-end booking → live session → checkout loop across App, Pro, Dashboard, and API.",
  "industry": "Multi-tenant venue booking SaaS",
  "stack": "NestJS, PostgreSQL, Redis, Expo",
  "servicesLabel": "Software Development, Cloud & DevOps, AI & Machine Learning",
  "liveUrl": "https://vellay.app",
  "liveLabel": "vellay.app",
  "background": [
   "Pakistani sports and gaming venues still ran on phone calls, WhatsApp threads, and walk-ins—double bookings, empty slots, cash-only trails, and no live view of who was playing. Players could not discover courts reliably; staff juggled whiteboards. In 2025–2026 Tekvers delivered Velay as a multi-tenant SaaS: one NestJS 11 API (TypeORM, PostgreSQL, Redis, BullMQ, Socket.IO, JWT, Firebase Admin) powering five client surfaces—consumer Expo app, Velay Pro vendor Expo app, consumer Next.js web, tenant React/Vite dashboard, and platform operator console—so discovery → booking → live session → checkout lives in one loop."
  ],
  "challenge": [
   "Sports venues needed booking, live floor operations, payments, inventory, and customer channels in one system—but existing tools were generic SaaS or offline spreadsheets that could not handle multi-tenant isolation, Pakistan payment reality, or realtime facility views."
  ],
  "solution": [
   "Velay: Pakistan sports & gaming venue SaaS with live court ops, map booking, Pakistan payments, and multi-surface realtime.",
   "An end-to-end booking → live session → checkout loop across App, Pro, Dashboard, and API."
  ],
  "steps": [
   {
    "title": "Multi-tenant domain from day one",
    "body": "Venues, facilities, slots, bookings, payments, tournaments, and inventory sit behind tenant isolation, location-scoped payout accounts, and separate platform and tenant deployments—built to scale across venues from the start."
   },
   {
    "title": "Realtime as product, not polish",
    "body": "Live facility cards (Idle · Soon · Live · Overtime · Inactive) update instantly via Socket.IO, with an automatic polling fallback so floor operations keep running on flaky networks."
   },
   {
    "title": "Pakistan-first channels & payments",
    "body": "Walk-in, consumer app, call, and WhatsApp bookings feed the same pipeline; cash and bank-transfer proof work in production with JazzCash and Easypaisa support ready to switch on; vendor bonus tiers reward consumer-app bookings."
   }
  ],
  "delivered": [
   "NestJS 11 multi-tenant API with TypeORM, PostgreSQL, Redis, BullMQ, Socket.IO",
   "Consumer Expo/React Native app with map-first venue discovery",
   "Velay Pro vendor Expo app for live floor ops and walk-ins",
   "Next.js consumer web and marketing surfaces",
   "React 19 / Vite tenant dashboard and platform operator console",
   "Payments: cash, bank-transfer proof, partial payments, overtime at checkout",
   "Tournament lifecycle, inventory, expenses, and support modules",
   "FCM notifications for consumer and vendor apps",
   "Production deployment for API, tenant portal, and platform console"
  ],
  "outcomes": [
   "End-to-end booking → live session → checkout loop across App, Pro, Dashboard, and API",
   "Broad admin and consumer coverage for venues, facilities, bookings, payments, tournaments, and inventory",
   "Tenant-isolated multi-location operations with live facility views",
   "Usable Pakistan payment flows from day one of launch",
   "Vendor incentives aligned to growing consumer-app demand"
  ],
  "outcomeNote": "Venues now run bookings, live floor ops, and payments from Velay—staff see who’s playing, players book without phone tag, and multi-location brands scale on one platform.",
  "tech": [
   "NestJS",
   "PostgreSQL",
   "Redis",
   "Expo",
   "Next.js",
   "Socket.IO",
   "BullMQ"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   },
   {
    "href": "/services/ai-machine-learning",
    "label": "AI & Machine Learning"
   }
  ],
  "reading": [
   {
    "href": "/guides/velay-stack-guide",
    "title": "Choosing a Tech Stack for Multi-tenant venue booking SaaS in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/velay-checklist-guide",
    "title": "Multi-tenant venue booking SaaS Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/velay-buyers-guide-guide",
    "title": "Multi-tenant venue booking SaaS Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/velay-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Multi-tenant venue booking SaaS",
    "kind": "Article"
   },
   {
    "href": "/blog/velay-roi-2026",
    "title": "ROI of Multi-tenant venue booking SaaS: Outcomes Patterned After Velay",
    "kind": "Article"
   },
   {
    "href": "/blog/velay-architecture-2026",
    "title": "Architecture Lessons from Velay: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/velay-playbook-2026",
    "title": "Velay: Multi-tenant venue booking SaaS Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "erp-saas-platform",
  "name": "ERP SaaS Platform",
  "tagline": "Full-stack multi-tenant ERP—ASP.NET Core 9 Clean Architecture API with React/Vite admin; Core, Admin, CRM, POS, and additional domain modules on SQL Server with GraphQL + REST.",
  "pills": [
   "Software",
   "ERP",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/erp-saas-solution.jpeg",
  "overview": "ERP SaaS Platform: Full-stack multi-tenant ERP—ASP.NET Core 9 Clean Architecture API with React/Vite admin; Core, Admin, CRM, POS, and additional domain modules on SQL Server with GraphQL + REST. Enterprise-shaped multi-tenant ERP foundation with a production CRM/POS core.",
  "industry": "Multi-tenant ERP SaaS platform",
  "stack": "ASP.NET Core 9, React 18, TypeScript, Vite",
  "servicesLabel": "ERP & Digital Transformation, Software Development, Cloud & DevOps",
  "background": [
   "Mid-market operators need modular ERP—CRM, finance, inventory, HR, procurement, and manufacturing—running on shared tenancy behind a modern admin experience, instead of a patchwork of disconnected tools. Each new customer should be able to onboard quickly without a custom fork of the product.",
   "Tekvers built a full-stack multi-tenant SaaS ERP on ASP.NET Core 9 using Clean Architecture, paired with a React 18 / TypeScript / Vite admin portal. SQL Server persistence combines EF Core with Dapper for high-performance stored-procedure execution. Authentication uses JWT with refresh tokens, and every entity is tenant-scoped so customers share infrastructure while their data stays isolated. The platform exposes both GraphQL and REST APIs, and a guided super-admin setup flow bootstraps new environments.",
   "The platform is organized into Core, Admin, Sales/POS, CRM, Finance, Inventory, HRM, Procurement, Manufacturing, Projects, and Reports modules. CRM is the most mature domain, covering the full lead → customer/opportunity → quote → sales order journey with activities, campaigns, territories, and return orders, while inventory supports batch and serial tracking and manufacturing supports production orders."
  ],
  "challenge": [
   "Enterprises needed a modular multi-tenant ERP foundation with modern admin UX, CRM/POS depth, and expandable finance/inventory/HR domains—without a risky legacy monolith or premature microservice sprawl."
  ],
  "solution": [
   "ERP SaaS Platform: Full-stack multi-tenant ERP—ASP.NET Core 9 Clean Architecture API with React/Vite admin; Core, Admin, CRM, POS, and additional domain modules on SQL Server with GraphQL + REST.",
   "Enterprise-shaped multi-tenant ERP foundation with a production CRM/POS core."
  ],
  "steps": [
   {
    "title": "Platform & tenancy first",
    "body": "Super-admin setup, secure login and session refresh, tenants, users, roles and permissions, and audit/system logging establish the SaaS kernel before deep domain work begins."
   },
   {
    "title": "CRM + POS as the operating cores",
    "body": "An end-to-end CRM pipeline with line items and conversions, plus sales invoices and POS sessions and transactions, gives teams day-to-day sales tooling through both REST and GraphQL."
   },
   {
    "title": "Modular expansion on one platform",
    "body": "Finance, inventory/SCM (including batch and serial tracking), HRM, procurement, manufacturing, projects, and reports are delivered as modules behind the same tenancy and admin shell, so each domain can grow on its own roadmap."
   }
  ],
  "delivered": [
   "ASP.NET Core 9 Clean Architecture solution with layered API, application, domain, and infrastructure projects",
   "React 18 TypeScript Vite admin portal with Redux Toolkit / Redux-Saga module routing",
   "Multi-tenant shared-database model with guided super-admin setup",
   "JWT authentication with refresh tokens; roles and permissions management",
   "CRM module: customers, contacts, leads, opportunities, quotes, sales orders, activities, campaigns, territories, return orders",
   "Sales/POS: invoices, POS sessions, POS transactions",
   "Finance, Inventory/SCM, HRM, Procurement, Manufacturing, Projects, and Reports modules",
   "HotChocolate GraphQL alongside a REST API",
   "Automated database migrations and schema deployment on startup"
  ],
  "outcomes": [
   "Enterprise-grade multi-tenant ERP foundation with a production CRM/POS core",
   "Modular boundaries that support continued domain delivery on one platform",
   "Admin portal spanning all ERP domains in a single, consistent interface",
   "Clear roadmap for deepening finance, HR, and procurement capabilities"
  ],
  "outcomeNote": "The ERP SaaS Platform gives operators a scalable core—new tenants onboard without custom builds, CRM and POS run day-to-day sales, and finance, inventory, and HR modules expand behind the same tenancy and admin shell.",
  "tech": [
   "ASP.NET Core 9",
   "React 18",
   "TypeScript",
   "Vite",
   "SQL Server",
   "EF Core",
   "Dapper",
   "HotChocolate GraphQL",
   "Redux Toolkit",
   "Redux-Saga",
   "JWT",
   "Redis"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   }
  ],
  "reading": [
   {
    "href": "/guides/erp-saas-platform-stack-guide",
    "title": "Choosing a Tech Stack for Multi-tenant ERP SaaS platform in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/erp-saas-platform-checklist-guide",
    "title": "Multi-tenant ERP SaaS platform Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/erp-saas-platform-buyers-guide-guide",
    "title": "Multi-tenant ERP SaaS platform Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/erp-saas-platform-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Multi-tenant ERP SaaS platform",
    "kind": "Article"
   },
   {
    "href": "/blog/erp-saas-platform-roi-2026",
    "title": "ROI of Multi-tenant ERP SaaS platform: Outcomes Patterned After ERP SaaS Platform",
    "kind": "Article"
   },
   {
    "href": "/blog/erp-saas-platform-architecture-2026",
    "title": "Architecture Lessons from ERP SaaS Platform: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/erp-saas-platform-playbook-2026",
    "title": "ERP SaaS Platform: Multi-tenant ERP SaaS platform Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "zizzle",
  "name": "Zizzle",
  "tagline": "Zizle social platform—NestJS microservices, Next.js web, Flutter mobile, Python ML services, Kafka/Redis/MySQL/MongoDB, and AWS EKS deployment.",
  "pills": [
   "UI/UX",
   "Software",
   "AI",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/degn-website.png",
  "overview": "Zizzle: a Zizle social platform with NestJS microservices, Next.js web, Flutter mobile, Python ML services, Kafka/Redis/MySQL/MongoDB, and AWS EKS deployment. Independent deployment across social product surfaces.",
  "industry": "Social platform microservices ecosystem",
  "stack": "NestJS, TypeORM/MySQL, MongoDB, Redis",
  "servicesLabel": "Software Development, AI & Machine Learning, Cloud & DevOps",
  "background": [
   "Zizle is a social platform built as a microservices ecosystem rather than a single application. It spans 19 backend API services, 6 frontend apps, 6 Python services, 2 Flutter apps with dev, staging, UAT, and production flavors, and 4 Node utilities. Automated deployment tooling and detailed operations guides support the team running it on AWS."
  ],
  "challenge": [
   "Feeds, chat, media, notifications, search, scoring, moderation, and growth/airdrop features needed specialized runtimes and independent deployability across web, mobile, and workers—something a single monolith could not deliver."
  ],
  "solution": [
   "Zizzle: a Zizle social platform with NestJS microservices, Next.js web, Flutter mobile, Python ML services, Kafka/Redis/MySQL/MongoDB, and AWS EKS deployment.",
   "Independent deployment across social product surfaces."
  ],
  "steps": [
   {
    "title": "Service autonomy",
    "body": "Auth, posts, chat, community, media, notifications, search, and scoring deploy independently."
   },
   {
    "title": "Specialized runtimes",
    "body": "Python powers recommendation and moderation, where ML fits better than general Node APIs."
   },
   {
    "title": "Multi-surface clients",
    "body": "Web and Flutter apps consume the ecosystem, while marketing sites ship on their own schedule."
   }
  ],
  "delivered": [
   "NestJS/Node social backend services",
   "Next.js/React frontend apps and Flutter mobile flavors",
   "Django/Python ML services for recommendations and moderation",
   "Node utilities for realtime presence, scheduled jobs, and push",
   "Admin API with roles and permissions",
   "AWS EKS Docker/Jenkins deployment pipeline"
  ],
  "outcomes": [
   "Independent deployment across social product surfaces",
   "Room for AI-assisted feed and trust and safety pipelines",
   "Clear ownership boundaries for multiple teams",
   "Scalable infrastructure on AWS EKS"
  ],
  "outcomeNote": "Zizle can evolve web, mobile, realtime, and intelligence features on separate tracks—without one release train holding back the social ecosystem.",
  "tech": [
   "NestJS",
   "TypeORM/MySQL",
   "MongoDB",
   "Redis",
   "Kafka",
   "Next.js",
   "Flutter",
   "Django/Python ML",
   "Docker",
   "Jenkins",
   "AWS ECR/EKS"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/ai-machine-learning",
    "label": "AI & Machine Learning"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": []
 },
 {
  "slug": "degn-dapp",
  "name": "DEGN DApp",
  "tagline": "Multi-client Solana wallet and trading platform—NestJS/MongoDB APIs, Turnkey custodial wallets, Jupiter spot trading, admin dashboard, and Android/React Native clients.",
  "pills": [
   "Software",
   "AI",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/degn-buy-dapp.png",
  "overview": "Tekvers built a multi-client Solana wallet and trading platform: NestJS and MongoDB APIs, Turnkey custodial wallets, Jupiter spot trading, an admin dashboard, and Android and React Native clients. Together they form one product family around degn.app.",
  "industry": "Solana wallet & trading ecosystem",
  "stack": "NestJS, MongoDB, Next.js, React",
  "servicesLabel": "Software Development, Cloud & DevOps, Cybersecurity",
  "liveUrl": "https://degn.app",
  "liveLabel": "degn.app",
  "background": [
   "DEGN is a multi-platform Solana wallet and trading product. Users sign in with an email one-time code, hold funds in Turnkey-powered custodial wallets, trade through Jupiter and track their portfolios, all on one platform. Tekvers built the core NestJS and MongoDB API, an admin dashboard, Android and React Native clients, and a dedicated Jupiter DEX trading service.",
   "Without DEGN, Solana traders juggle separate wallets, DEX interfaces, fiat on-ramps and portfolio trackers, which adds friction and security risk. DEGN brings together OTP authentication, custodial wallets with OTP-protected key export, buy, sell and send transactions, a token catalog with price charts and categories, referrals and MoonPay fiat on-ramp support.",
   "The platform also covers fiat exchange and Hyperliquid perpetual trading, so the product can grow from spot trading into more advanced markets on the same API."
  ],
  "challenge": [
   "Solana traders needed custodial wallet UX, spot swaps, portfolio balances, referrals, and ops tooling in one product family instead of fragmented third-party tools—with mobile and admin surfaces on a shared API."
  ],
  "solution": [
   "Tekvers built a multi-client Solana wallet and trading platform: NestJS and MongoDB APIs, Turnkey custodial wallets, Jupiter spot trading, an admin dashboard, and Android and React Native clients.",
   "Together they form one product family around degn.app."
  ],
  "steps": [
   {
    "title": "Trading core & token ops",
    "body": "Buy, sell and send transactions, token listings, a spotlight section, price charts and categories, with scheduled market data updates from CoinGecko and CoinMarketCap and a dedicated Jupiter quote and swap service for DEX trading."
   },
   {
    "title": "Wallet, fiat, and advanced markets",
    "body": "Turnkey custodial wallets with OTP-protected export, MoonPay buy and sell support, fiat exchange orders, and APIs for Hyperliquid perpetual markets, positions, orders and PnL."
   },
   {
    "title": "Multi-client delivery",
    "body": "Shared NestJS services power the Android Compose app, the React Native app (Zustand plus Solana web3) and the admin dashboard for users, tokens, balances, transactions and market monitoring. The marketing website is kept as a separate surface."
   }
  ],
  "delivered": [
   "NestJS API covering auth, accounts, users, tokens, transactions, referrals, fiat exchange, perpetual trading, wallet export, and admin",
   "Turnkey custodial wallets with OTP-protected export",
   "Jupiter-powered spot trading plus a dedicated DEX trading service",
   "Token catalog, price graphs, categories, and referral rewards APIs",
   "React admin dashboard for operations",
   "Kotlin Jetpack Compose Android client and React Native client",
   "MoonPay fiat on-ramp support and fiat-exchange order flows",
   "Docker and Vercel deployment for APIs and hosted frontends"
  ],
  "outcomes": [
   "Cohesive Solana wallet and trading product family live at degn.app",
   "Custodial UX with portfolio balances and referral rewards",
   "Ops tooling for token catalog and market monitoring",
   "Shared API that lets new clients and markets launch faster"
  ],
  "outcomeNote": "DEGN traders sign in with a one-time code and then manage their custodial wallets and make Jupiter swaps in one ecosystem built by Tekvers. They use fewer separate tools and see a clearer portfolio, and the operations team has full admin visibility.",
  "tech": [
   "NestJS",
   "MongoDB",
   "Next.js",
   "React",
   "React Native",
   "Kotlin Compose",
   "Turnkey",
   "Jupiter",
   "Solana",
   "Docker",
   "Vercel"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   },
   {
    "href": "/services/cybersecurity",
    "label": "Cybersecurity"
   },
   {
    "href": "/services/ai-machine-learning",
    "label": "AI & Machine Learning"
   }
  ],
  "reading": [
   {
    "href": "/guides/degn-dapp-stack-guide",
    "title": "Choosing a Tech Stack for Solana wallet & trading ecosystem in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/degn-dapp-checklist-guide",
    "title": "Solana wallet & trading ecosystem Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/degn-dapp-buyers-guide-guide",
    "title": "Solana wallet & trading ecosystem Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/degn-dapp-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Solana wallet & trading ecosystem",
    "kind": "Article"
   },
   {
    "href": "/blog/degn-dapp-roi-2026",
    "title": "ROI of Solana wallet & trading ecosystem: Outcomes Patterned After DEGN DApp",
    "kind": "Article"
   },
   {
    "href": "/blog/degn-dapp-architecture-2026",
    "title": "Architecture Lessons from DEGN DApp: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/degn-dapp-playbook-2026",
    "title": "DEGN DApp: Solana wallet & trading ecosystem Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "taxi-platform",
  "name": "Taxi App Platform",
  "tagline": "ASP.NET Core 8 + SQL Server booking API with layered GBP fare engine, React ops admin, and React/Next.js rider sites—Stripe and PayPal payments.",
  "pills": [
   "Software",
   "AI",
   "Cloud & Security",
   "Marketing"
  ],
  "image": "/images/portfolio/heathrow.jpeg",
  "overview": "Taxi App Platform: ASP.NET Core 8 + SQL Server booking API with layered GBP fare engine, React ops admin, and React/Next.js rider sites—Stripe and PayPal payments. A multi-application UK transfer booking and dispatch foundation.",
  "industry": "Multi-package UK transfer booking platform",
  "stack": "ASP.NET Core 8, EF Core, SQL Server, JWT",
  "servicesLabel": "Software Development, Cloud & DevOps, Digital Marketing",
  "liveUrl": "https://airporttransferstaxi.co.uk",
  "liveLabel": "airporttransferstaxi.co.uk",
  "background": [
   "A UK airport and port transfer operator needed a modern booking and operations platform. Tekvers built a multi-application system around an ASP.NET Core 8 booking API with EF Core and SQL Server. Operators manage the business from a React admin dashboard, while riders book through multiple web experiences—a React booking app, a Next.js 15 booking site, and a Next.js 16 marketing and quote site."
  ],
  "challenge": [
   "The operator needed online booking, fleet and pricing configuration, accurate composite fares, and secure online payments across an admin dashboard and several rider-facing websites."
  ],
  "solution": [
   "Taxi App Platform: ASP.NET Core 8 + SQL Server booking API with layered GBP fare engine, React ops admin, and React/Next.js rider sites—Stripe and PayPal payments.",
   "A multi-application UK transfer booking and dispatch foundation."
  ],
  "steps": [
   {
    "title": "API as the operational brain",
    "body": "Admin and rider apps all use the same ASP.NET Core API, documented with Swagger and Postman, covering authentication, customers, bookings, drivers, vehicles, payments, and fixed fares."
   },
   {
    "title": "Layered fare engine",
    "body": "A configurable fare engine combines pricing rules so operators can tune GBP airport and port pricing without changing the websites."
   },
   {
    "title": "Multiple rider experiences",
    "body": "React and Next.js booking flows share one journey—route, vehicle, sign-in, details, payment, confirmation—while the marketing site offers instant location and route quotes."
   }
  ],
  "delivered": [
   "ASP.NET Core 8 booking, fleet, pricing, and payments API on SQL Server",
   "React 18 operations dashboard (bookings, customers, drivers, vehicles, zones, pricing, roles)",
   "Rider booking apps in React and Next.js 15 with multi-step flows",
   "Next.js 16 marketing and instant-quote website",
   "Stripe and PayPal payment integration",
   "Booking statistics and direct-booking search, assign, and payment actions",
   "Postman collection for major API flows"
  ],
  "outcomes": [
   "Multi-application UK transfer booking and dispatch foundation",
   "Composite fare calculation with clear, configurable rules",
   "Admin fleet and pricing configuration in one dashboard",
   "Online card and PayPal payments for riders"
  ],
  "outcomeNote": "Operators manage jobs, fleet, and fares from one ASP.NET Core platform while riders book and pay online through fast, modern websites—giving the business a scalable foundation for growth.",
  "tech": [
   "ASP.NET Core 8",
   "EF Core",
   "SQL Server",
   "JWT",
   "React 18",
   "Next.js 15/16",
   "Stripe",
   "PayPal",
   "Tailwind",
   "Swagger"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   },
   {
    "href": "/services/digital-marketing",
    "label": "Digital Marketing"
   },
   {
    "href": "/services/ai-machine-learning",
    "label": "AI & Machine Learning"
   }
  ],
  "reading": [
   {
    "href": "/guides/taxi-platform-stack-guide",
    "title": "Choosing a Tech Stack for Multi-package UK transfer booking platform in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/taxi-platform-checklist-guide",
    "title": "Multi-package UK transfer booking platform Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/taxi-platform-buyers-guide-guide",
    "title": "Multi-package UK transfer booking platform Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/taxi-platform-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Multi-package UK transfer booking platform",
    "kind": "Article"
   },
   {
    "href": "/blog/taxi-platform-roi-2026",
    "title": "ROI of Multi-package UK transfer booking platform: Outcomes Patterned After Taxi App Platform",
    "kind": "Article"
   },
   {
    "href": "/blog/taxi-platform-architecture-2026",
    "title": "Architecture Lessons from Taxi App Platform: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/taxi-platform-playbook-2026",
    "title": "Taxi App Platform: Multi-package UK transfer booking platform Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "ak-traders",
  "name": "A.K. Traders",
  "tagline": "Next.js marketing site for a Pakistan freight forwarder—services, regional network coverage, and streamlined quote and contact journeys.",
  "pills": [
   "Software",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/ak-traders.jpeg",
  "overview": "A.K. Traders: Next.js marketing site for a Pakistan freight forwarder—services, regional network coverage, and streamlined quote and contact journeys. Credible digital brand presence for a 50-year freight forwarder.",
  "industry": "Freight forwarding brand website",
  "stack": "Next.js, TypeScript, Tailwind CSS, Framer Motion",
  "servicesLabel": "Software Development, Cybersecurity",
  "liveUrl": "https://aktraders.pk",
  "liveLabel": "aktraders.pk",
  "background": [
   "A.K. Traders® has been a freight forwarder and customs clearance partner since 1974, with offices in Quetta and Lahore and trade corridors into Afghanistan, Iran, and the CIS. Buyers evaluating logistics partners start on the web: they want clear service definitions, credible regional coverage, and a low-friction way to request a quote—usually before they pick up the phone.",
   "The previous digital presence did not match that bar. Prospects needed a structured brand site that explained sea, air, road, warehousing, customs, and transit trade in one place, with office details and WhatsApp as the real-world conversion path. Tekvers built a Next.js 14 App Router marketing application—content-driven pages, full SEO metadata, and rich quote and contact forms—as the brand's digital front door.",
   "The engagement focused on what matters most for a forwarder's growth: a fast, credible corporate site and lead-capture experience that turns regional search traffic into sales conversations, built on a foundation that can grow into CRM and inbox automation as the business scales."
  ],
  "challenge": [
   "A long-established freight brand needed a modern, SEO-ready multi-page website that presented services, network, and industries clearly—and gave prospects an easy way to request quotes and get in touch."
  ],
  "solution": [
   "A.K.",
   "Traders: Next.js marketing site for a Pakistan freight forwarder—services, regional network coverage, and streamlined quote and contact journeys. Credible digital brand presence for a 50-year freight forwarder."
  ],
  "steps": [
   {
    "title": "Brand information architecture",
    "body": "We structured the site around how logistics buyers actually shop: Home, About, Services, Network, Industries, Testimonials, Blog, Contact, and Quote—mirroring corridors (Pakistan, Afghanistan, Iran, CIS) and six service lines including customs clearance and transit trade."
   },
   {
    "title": "Conversion-focused quote and contact journeys",
    "body": "Contact and Quote pages offer detailed forms (shipment type, origin/destination, cargo weight, Incoterms, and more) plus Quetta and Lahore office cards and one-tap WhatsApp chat, so prospects can reach the sales team on the channel they prefer."
   },
   {
    "title": "SEO and motion polish",
    "body": "Site-wide metadata (Open Graph, Twitter, robots) supports search and social sharing. The homepage hero, service cards, and section reveals use Framer Motion for a premium first impression on mobile and desktop."
   }
  ],
  "delivered": [
   "Next.js 14 App Router site for aktraders.pk",
   "Nine public marketing pages with responsive header and footer navigation",
   "Services, Network, Industries, Testimonials, and Blog content pages",
   "Multi-step quote request and contact forms",
   "WhatsApp click-to-chat integration and office location presentation",
   "Complete SEO metadata (title, description, Open Graph, Twitter, robots)",
   "Framer Motion homepage animations",
   "Structured, typed content modules for easy updates"
  ],
  "outcomes": [
   "Credible digital brand presence for a 50-year freight forwarder",
   "Clear service and corridor storytelling for Pakistan–regional trade",
   "Quote and contact paths that support sales follow-up via phone and WhatsApp",
   "Scalable foundation ready for CRM integration as operations grow"
  ],
  "outcomeNote": "A.K. Traders now meets modern buyers with a structured logistics brand site—services, network, and quote requests in one place. Tekvers delivered a production marketing foundation the brand can extend with CRM-backed forms and deeper service pages as the business demands.",
  "tech": [
   "Next.js",
   "TypeScript",
   "Tailwind CSS",
   "Framer Motion"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cybersecurity",
    "label": "Cybersecurity"
   }
  ],
  "reading": [
   {
    "href": "/guides/ak-traders-stack-guide",
    "title": "Choosing a Tech Stack for Freight forwarding brand website in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/ak-traders-checklist-guide",
    "title": "Freight forwarding brand website Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/ak-traders-buyers-guide-guide",
    "title": "Freight forwarding brand website Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/ak-traders-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Freight forwarding brand website",
    "kind": "Article"
   },
   {
    "href": "/blog/ak-traders-roi-2026",
    "title": "ROI of Freight forwarding brand website: Outcomes Patterned After A.K. Traders",
    "kind": "Article"
   },
   {
    "href": "/blog/ak-traders-architecture-2026",
    "title": "Architecture Lessons from A.K. Traders: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/ak-traders-playbook-2026",
    "title": "A.K. Traders: Freight forwarding brand website Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "aaa-plumbing",
  "name": "AAA Plumbing and Heating",
  "tagline": "Programmatic SEO Next.js site for a UK plumbing brand—dynamic service pages, local guides, and a Supabase-backed visitor analytics dashboard.",
  "pills": [
   "Web",
   "Marketing"
  ],
  "image": "/images/portfolio/portfolio-website.png",
  "overview": "AAA Plumbing and Heating: Programmatic SEO Next.js site for a UK plumbing brand—dynamic service pages, local guides, and a Supabase-backed visitor analytics dashboard. Scalable local presence across Berkshire and Middlesex without hand-built page sprawl.",
  "industry": "Local services & programmatic SEO",
  "stack": "Next.js, TypeScript, Tailwind CSS, Framer Motion",
  "servicesLabel": "Web Development, Digital Marketing",
  "liveUrl": "https://aaaplumbingandheating.co.uk",
  "liveLabel": "aaaplumbingandheating.co.uk",
  "background": [
   "Regional home-service companies win when high-intent local searches convert—boiler repair in a specific town, emergency plumber near a postcode. Manually writing hundreds of near-duplicate pages does not scale and quickly drifts out of date. AAA Plumbing and Heating (Gas Safe, Berkshire & Middlesex) needed coverage across towns and service types, plus visibility into which visits actually lead to a call.",
   "Tekvers shipped a Next.js App Router marketing and SEO system: structured service and guide content, blog posts, segmented sitemaps, AI-crawler discovery files, JSON-LD trust markup, and prominent phone-led calls to action. Alongside the public site, a private analytics dashboard on Supabase PostgreSQL records visitor sessions, funnel steps, and call-intent events—so the business can see which SEO pages drive real phone enquiries.",
   "Conversion is deliberately phone-first, matching how customers book emergency and home-service work. Content is managed as structured data, keeping the site fast, consistent, and easy to expand into new towns and services."
  ],
  "challenge": [
   "A regional plumbing and heating business needed rankable service and location pages at scale, trustworthy contact and phone CTAs, and clear visibility into which visits turn into calls."
  ],
  "solution": [
   "AAA Plumbing and Heating: Programmatic SEO Next.js site for a UK plumbing brand—dynamic service pages, local guides, and a Supabase-backed visitor analytics dashboard.",
   "Scalable local presence across Berkshire and Middlesex without hand-built page sprawl."
  ],
  "steps": [
   {
    "title": "Structured local content model",
    "body": "Services, guides, keyword and local topics, locations, and blog posts are modelled as structured content, with around 1,000 service-and-keyword combinations. New coverage ships as data, not one-off page builds."
   },
   {
    "title": "Programmatic generation and crawl hygiene",
    "body": "Dynamic service, guide, and blog pages; a sitemap index split into core and keyword sections; permanent redirects for legacy URLs; and indexing controls that keep private and non-production pages out of search."
   },
   {
    "title": "Visitor analytics on Supabase",
    "body": "A consent-aware analytics layer records sessions and events securely. Funnel steps track landing → browse → service → guide → contact → call, and the dashboard surfaces qualified journeys and SEO category performance."
   }
  ],
  "delivered": [
   "Next.js App Router marketing and SEO architecture for AAA Plumbing and Heating",
   "Nine plumbing and heating service pages (boiler, emergency, bathrooms, landlord certificates, and more)",
   "Programmatic local and keyword guides",
   "Blog listing and article pages",
   "Segmented sitemaps, robots and manifest, JSON-LD organization and breadcrumbs",
   "AI-crawler discovery files for LLM search visibility",
   "Cookie consent, visitor analytics, and a private analytics dashboard",
   "Supabase PostgreSQL data model for sessions and events"
  ],
  "outcomes": [
   "Scalable local presence across Berkshire and Middlesex without hand-built page sprawl",
   "Phone-led conversion paths with consistent business details and structured data",
   "Owner visibility into the sessions that reach call CTAs",
   "Expansion to new towns and keywords as data, not redesigns"
  ],
  "outcomeNote": "AAA Plumbing covers towns and services programmatically—and can see which pages push visitors toward a call. Tekvers turned SEO scale into a data problem and added a lean Supabase analytics layer so organic growth is measurable, not guessed.",
  "tech": [
   "Next.js",
   "TypeScript",
   "Tailwind CSS",
   "Framer Motion",
   "Supabase"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/digital-marketing",
    "label": "Digital Marketing"
   }
  ],
  "reading": [
   {
    "href": "/guides/aaa-plumbing-stack-guide",
    "title": "Choosing a Tech Stack for Local services & programmatic SEO in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/aaa-plumbing-checklist-guide",
    "title": "Local services & programmatic SEO Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/aaa-plumbing-buyers-guide-guide",
    "title": "Local services & programmatic SEO Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/aaa-plumbing-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Local services & programmatic SEO",
    "kind": "Article"
   },
   {
    "href": "/blog/aaa-plumbing-roi-2026",
    "title": "ROI of Local services & programmatic SEO: Outcomes Patterned After AAA Plumbing and Heating",
    "kind": "Article"
   },
   {
    "href": "/blog/aaa-plumbing-architecture-2026",
    "title": "Architecture Lessons from AAA Plumbing and Heating: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/aaa-plumbing-playbook-2026",
    "title": "AAA Plumbing and Heating: Local services & programmatic SEO Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "accounting-system",
  "name": "Accounting System",
  "tagline": "ASP.NET Core 8 double-entry accounting API—REST + HotChocolate GraphQL, SQL Server, Identity/JWT, and journal-to-ledger workflow.",
  "pills": [
   "Software",
   "ERP"
  ],
  "image": "/images/portfolio/noblepos.png",
  "overview": "Accounting System: ASP.NET Core 8 double-entry accounting API—REST + HotChocolate GraphQL, SQL Server, Identity/JWT, and journal-to-ledger workflow. An integrable double-entry core that works with any front end.",
  "industry": "Enterprise accounting API",
  "stack": "ASP.NET Core 8, SQL Server, HotChocolate GraphQL, REST APIs",
  "servicesLabel": "ERP & Digital Transformation, Software Development",
  "background": [
   "Finance teams that outgrow spreadsheets need a trustworthy double-entry core. Chart of accounts, balanced journals, posting into the general ledger, fiscal year control, and auditability are the foundation every finance product is built on.",
   "Tekvers built an API-first ASP.NET Core 8 accounting platform. Client applications—admin tools, mobile apps, or partner systems—connect through REST endpoints or a HotChocolate GraphQL API. Data lives in SQL Server, using EF Core for transactions and optimized stored procedures for trial balance and balance sheet reporting. Built-in roles—Admin, Accountant, Auditor, Manager, User—control access across the system.",
   "The API-first design lets the client choose the right user experience for each audience while relying on a single, consistent ledger engine underneath."
  ],
  "challenge": [
   "Organizations needed a role-aware double-entry accounting backend—chart of accounts, journal workflow, general ledger, and core financial reports—exposed as integrable APIs that any front end or partner system could use."
  ],
  "solution": [
   "Accounting System: ASP.NET Core 8 double-entry accounting API—REST + HotChocolate GraphQL, SQL Server, Identity/JWT, and journal-to-ledger workflow.",
   "An integrable double-entry core that works with any front end."
  ],
  "steps": [
   {
    "title": "Domain and journal workflow",
    "body": "We modelled account types (Asset, Liability, Equity, Revenue, Expense) with parent hierarchies, then journal entries that enforce balanced lines, post into the general ledger, and require Manager or Admin approval."
   },
   {
    "title": "Dual API surface and data access",
    "body": "REST endpoints cover chart of accounts, journals, ledger, currencies, fiscal years, users, and audit. GraphQL adds accounting queries, user and permission management, currency and fiscal-year operations, and reports such as trial balance, balance sheet, and ledger by account."
   },
   {
    "title": "Identity, setup, and operations",
    "body": "ASP.NET Core Identity with role-based access, token authentication, structured logging, interactive API documentation, and health monitoring. First-run setup creates roles, permissions, an administrator, a base currency, and the current fiscal year."
   }
  ],
  "delivered": [
   "ASP.NET Core 8 Web API with clean domain, application, and infrastructure layering",
   "REST endpoints for authentication, users, chart of accounts, journals, ledger, currencies, fiscal years, and audit",
   "HotChocolate GraphQL API for queries and mutations including trial balance and balance sheet",
   "SQL Server persistence with EF Core migrations and Dapper-powered reporting",
   "Secure authentication and built-in roles (Admin, Accountant, Auditor, Manager, User)",
   "Journal post, approve, and reject workflow with debit/credit validation",
   "Multi-currency and fiscal-year administration (activate and close)",
   "API documentation, structured logging, and health monitoring"
  ],
  "outcomes": [
   "Integrable double-entry core that works with any front end",
   "Clear separation of transactional processing and reporting for performance",
   "Role-separated access for accountants, managers, and auditors",
   "A solid ledger foundation ready for additional reports and user interfaces"
  ],
  "outcomeNote": "Accounting System gives finance product teams a callable ledger foundation—create accounts, post balanced journals, query the general ledger and core statements—so the next investment goes into user experience and new reports, not reinventing double-entry from scratch.",
  "tech": [
   "ASP.NET Core 8",
   "SQL Server",
   "HotChocolate GraphQL",
   "REST APIs",
   "JWT",
   "EF Core",
   "Dapper"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/accounting-system-stack-guide",
    "title": "Choosing a Tech Stack for Enterprise accounting API in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/accounting-system-checklist-guide",
    "title": "Enterprise accounting API Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/accounting-system-buyers-guide-guide",
    "title": "Enterprise accounting API Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/accounting-system-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Enterprise accounting API",
    "kind": "Article"
   },
   {
    "href": "/blog/accounting-system-roi-2026",
    "title": "ROI of Enterprise accounting API: Outcomes Patterned After Accounting System",
    "kind": "Article"
   },
   {
    "href": "/blog/accounting-system-architecture-2026",
    "title": "Architecture Lessons from Accounting System: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/accounting-system-playbook-2026",
    "title": "Accounting System: Enterprise accounting API Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "ai-content-detection-api",
  "name": "AI Content Detection API",
  "tagline": "FastAPI and Transformers foundation for an explainable AI-text detection API built for self-hosting.",
  "pills": [
   "Software",
   "AI"
  ],
  "image": "/images/portfolio/crm-system.png",
  "overview": "AI Content Detection API: FastAPI and Transformers foundation for an explainable AI-text detection API built for self-hosting. A shared understanding of the target stack and API shape for an explainable detector.",
  "industry": "Machine learning API",
  "stack": "Python, FastAPI, Transformers, PyTorch",
  "servicesLabel": "AI & Machine Learning, Software Development",
  "background": [
   "Publishers, educators, and moderation teams want a self-hosted signal for likely machine-generated text—ideally with explainable features such as perplexity, burstiness, and lexical diversity rather than an opaque third-party score.",
   "Tekvers set up the technical foundation for this detection service: a Python project built on FastAPI and Uvicorn for serving, Pydantic for data contracts, and Transformers, PyTorch, scikit-learn, NLTK, and textstat for combining model-based and linguistic signals. The project structure gives detector modules a clear home.",
   "Alongside the stack, Tekvers defined the API contract the service is designed around: a detection response that returns an AI-likelihood score, a label, and a breakdown of contributing features, so product and ML teams can align on behaviour early."
  ],
  "challenge": [
   "Teams evaluating AI-text detection needed a transparent, self-hostable API direction, with a stack and contract designed for explainable results from the start."
  ],
  "solution": [
   "AI Content Detection API: FastAPI and Transformers foundation for an explainable AI-text detection API built for self-hosting.",
   "A shared understanding of the target stack and API shape for an explainable detector."
  ],
  "steps": [
   {
    "title": "Stack selection",
    "body": "Selected FastAPI and Uvicorn for high-performance serving, and Transformers and PyTorch plus stylistic libraries (NLTK, textstat) for the combined linguistic and model signal stack."
   },
   {
    "title": "Modular project structure",
    "body": "Organized the application and detector modules so scoring components can be developed, tested, and swapped independently."
   },
   {
    "title": "Contract-first design",
    "body": "Defined the detection request and response shape (score, label, feature contributions) so product, ML, and integration work can align on a single specification."
   }
  ],
  "delivered": [
   "Python project with pinned API and machine learning dependencies",
   "Modular application and detector package structure",
   "Documented detection API contract",
   "Explainable scoring design based on linguistic and model features",
   "Clear development path: application entry point, detector modules, tests, and deployment"
  ],
  "outcomes": [
   "Shared understanding of the target stack and API shape for an explainable detector",
   "A clean, well-organized foundation for detector development",
   "Self-hostable architecture that keeps sensitive text in-house"
  ],
  "outcomeNote": "Stakeholders get a well-defined baseline for an explainable AI content detection API—dependencies, structure, and contract in place—so ML engineering can focus on model quality from day one.",
  "tech": [
   "Python",
   "FastAPI",
   "Transformers",
   "PyTorch",
   "REST"
  ],
  "services": [
   {
    "href": "/services/ai-machine-learning",
    "label": "AI & Machine Learning"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/ai-content-detection-api-checklist-guide",
    "title": "Machine learning API Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/ai-content-detection-api-buyers-guide-guide",
    "title": "Machine learning API Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/ai-content-detection-api-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Machine learning API",
    "kind": "Article"
   },
   {
    "href": "/blog/ai-content-detection-api-roi-2026",
    "title": "ROI of Machine learning API: Outcomes Patterned After AI Content Detection API",
    "kind": "Article"
   },
   {
    "href": "/blog/ai-content-detection-api-architecture-2026",
    "title": "Architecture Lessons from AI Content Detection API: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/ai-content-detection-api-playbook-2026",
    "title": "AI Content Detection API: Machine learning API Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "outbound",
  "name": "AI Outbound Dialer",
  "tagline": "Outbound that qualifies leads — not inbound that answers them.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/voxity.png",
  "overview": "Outbound sales teams and agencies need to reach leads fast — with consent, DNC compliance, calling windows, and AI that qualifies instead of reading a script into voicemail. AI Outbound Dialer is a standalone product for consented outbound campaigns — separate from inbound AI receptionist. It places calls, qualifies leads, books appointments or warm-transfers, and syncs to your CRM. Campaigns, contacts, dial loop, voice AI, cadences, SMS, call recordings, transcripts, and multiple CRM connectors including native suite CRM, major CRM platforms, and generic webhook.",
  "industry": "Outbound Sales & Agencies",
  "stack": "NestJS API, Next.js portal, TypeScript contracts, Voice AI integration",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "AI Outbound Dialer serves outbound sales & agencies organizations that need integrated operations—not disconnected spreadsheets and siloed departments. Outbound sales teams and agencies need to reach leads fast — with consent, DNC compliance, calling windows, and AI that qualifies instead of reading a script into voicemail. AI Outbound Dialer is a standalone product for consented outbound campaigns — separate from inbound AI receptionist. It places calls, qualifies leads, books appointments or warm-transfers, and syncs to your CRM. Campaigns, contacts, dial loop, voice AI, cadences, SMS, call recordings, transcripts, and multiple CRM connectors including native suite CRM, major CRM platforms, and generic webhook."
  ],
  "challenge": [
   "Form submit at 2pm; first call at 9am next day — lead already bought elsewhere Reps click dial, listen to rings, leave voicemails — AI should qualify first Campaign launches without proper consent tracking or calling window enforcement Qualified lead details re-keyed into CRM after every good call Inbound receptionist products sold as outbound — but they do not run consented campaign dial loops"
  ],
  "solution": [
   "Outbound sales teams and agencies need to reach leads fast — with consent, DNC compliance, calling windows, and AI that qualifies instead of reading a script into voicemail.",
   "AI Outbound Dialer is a standalone product for consented outbound campaigns — separate from inbound AI receptionist. It places calls, qualifies leads, books appointments or warm-transfers, and syncs to your CRM. Campaigns, contacts, dial loop, voice AI, cadences, SMS, call recordings, transcripts, and multiple CRM connectors including native suite CRM, major CRM platforms, and generic webhook."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "We documented current outbound sales & agencies workflows, data sources, and approval paths—then defined module scope and success metrics for AI Outbound Dialer."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of AI Outbound Dialer capabilities with master data migration, user training, and UAT cycles aligned to operational calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare support, executive dashboards, and a backlog for automation, mobile extensions, and analytics."
   }
  ],
  "delivered": [
   "Campaign management with AI disclosure scripts",
   "CSV contact import with consent flags",
   "Dial loop with calling windows and DNC scrub",
   "Voice AI qualification, booking, and warm transfer",
   "Multi-touch cadences with SMS follow-up",
   "Call recordings and transcripts"
  ],
  "outcomes": [
   "Speed-to-lead — webhook-triggered dial queue within configured windows",
   "Multiple CRM connector adapters — qualified leads sync automatically",
   "Consent and DNC built into dial loop — not an afterthought",
   "Standalone outbound product — not conflated with inbound receptionist",
   "Agency-ready — multi-campaign review, recordings, and KPIs"
  ],
  "outcomeNote": "AI Outbound Dialer gives outbound sales & agencies teams a single operating system for the workflows that matter—visibility for leadership, structure for operators, and a foundation for the next phase of growth.",
  "tech": [
   "NestJS API",
   "Next.js portal",
   "TypeScript contracts",
   "Voice AI integration",
   "SMS integration",
   "CRM webhooks"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/real-estate-ai-voice",
    "title": "Real Estate AI Voice: Buyer's Guide for Acquisition & Disposition",
    "kind": "Guide"
   },
   {
    "href": "/guides/ai-outbound-dialer",
    "title": "AI Outbound Dialer: Buyer's Guide for Consented Lead Campaigns",
    "kind": "Guide"
   }
  ]
 },
 {
  "slug": "ai-voice-receptionist",
  "name": "AI Voice Receptionist",
  "tagline": "Zallo Receptionist—multi-tenant AI phone agent with NestJS APIs, Supabase, Vapi/Twilio, Stripe billing, and dual Next.js portals.",
  "pills": [
   "Software",
   "AI"
  ],
  "image": "/images/portfolio/velay.jpeg",
  "overview": "AI Voice Receptionist: Zallo Receptionist—multi-tenant AI phone agent with NestJS APIs, Supabase, Vapi/Twilio, Stripe billing, and dual Next.js portals. Always-on front desk that books against real availability and FAQs.",
  "industry": "Voice AI product",
  "stack": "NestJS, Next.js, Supabase, TypeScript",
  "servicesLabel": "AI Receptionist, AI & Machine Learning, CRM Integrations",
  "background": [
   "Missed calls after hours and during peak periods leak revenue for clinics, medspas, and service businesses. Full-time front-desk coverage is expensive, and voicemail does not qualify leads, answer FAQs, or book appointments. Zallo Receptionist is the voice AI product in the Zallo suite: platform operators onboard businesses; each business configures its calendar, CRM, FAQs, and voice; and callers talk to an AI assistant that can book, reschedule, cancel, and answer questions using live business data.",
   "Tekvers engineered a multi-tenant SaaS platform: NestJS 11 admin and client APIs, Next.js admin and client portals, Supabase PostgreSQL with row-level security, Twilio telephony, Vapi voice orchestration with tool-calling, Stripe subscriptions and entitlements, a containerized production deployment, and a marketing site with an application funnel.",
   "The platform is substantial: more than 100 API operations, voice tools for services, providers, availability, appointments, and FAQs, CRM contacts with segments and lead stages, SMS and email, point-of-sale features, API keys, and outbound integrations."
  ],
  "challenge": [
   "Small and mid-sized businesses needed always-on inbound call handling that books and answers from real business data—while the platform team needed safe multi-tenant onboarding, billing, and operations tooling."
  ],
  "solution": [
   "AI Voice Receptionist: Zallo Receptionist—multi-tenant AI phone agent with NestJS APIs, Supabase, Vapi/Twilio, Stripe billing, and dual Next.js portals.",
   "Always-on front desk that books against real availability and FAQs."
  ],
  "steps": [
   {
    "title": "Tenant isolation and dual portals",
    "body": "Platform operators manage businesses, phone numbers, applications, the billing catalog, and voice operations from the admin portal. Each business's team uses the client portal with granular permissions for calendar, CRM, FAQs, calls, team, and branding, across onboarding, active, and suspended states."
   },
   {
    "title": "Voice tool-calling against live data",
    "body": "Each inbound call is matched to the right business by phone number, and a tailored assistant is configured on the fly. The assistant can list services and providers, check availability, book, find, cancel, and reschedule appointments, search FAQs, and transfer to a human. Transcripts and outcomes are saved after every call."
   },
   {
    "title": "Billing, CRM, and suite-ready modules",
    "body": "Stripe plans, features, and add-ons with self-serve checkout and billing portal; contacts with import/export, tags, segments, and lead stages; public booking links; Google and Microsoft calendar integrations; and a marketing site with an online application flow."
   }
  ],
  "delivered": [
   "Multi-tenant admin and client APIs built with NestJS 11 CQRS",
   "Admin and client Next.js portals for platform operations and business configuration",
   "Supabase PostgreSQL data model with secure authentication and row-level security",
   "Voice AI pipeline with per-business assistants and booking/FAQ tools",
   "Twilio SMS and voicemail handling with phone-number assignment",
   "Stripe subscription catalog, entitlements, and self-serve billing",
   "CRM, scheduling, FAQ knowledge base, SMS/email, API keys, and integration modules",
   "Containerized production deployment; marketing site with application, pricing, and industry pages"
  ],
  "outcomes": [
   "Always-on front desk that books against real availability and FAQs",
   "Centralized business lifecycle for platform operators (application → phone number → active)",
   "Monetization through Stripe plans and feature entitlements",
   "A modular product ready to grow alongside the wider Zallo suite"
  ],
  "outcomeNote": "Businesses stop losing inbound demand to missed calls—Zallo Receptionist handles the first conversation with tool-backed booking and FAQ answers, and hands over to staff when needed. Platform teams run many businesses from one Tekvers-built multi-tenant voice product.",
  "tech": [
   "NestJS",
   "Next.js",
   "Supabase",
   "TypeScript",
   "Vapi",
   "Twilio",
   "Stripe"
  ],
  "services": [
   {
    "href": "/services/ai-receptionist",
    "label": "AI Receptionist"
   },
   {
    "href": "/services/ai-machine-learning",
    "label": "AI & Machine Learning"
   },
   {
    "href": "/services/crm-integrations",
    "label": "CRM Integrations"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/real-estate-ai-voice",
    "title": "Real Estate AI Voice: Buyer's Guide for Acquisition & Disposition",
    "kind": "Guide"
   },
   {
    "href": "/guides/ai-voice-receptionist-stack-guide",
    "title": "Choosing a Tech Stack for Voice AI product in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/ai-voice-receptionist-checklist-guide",
    "title": "Voice AI product Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/blog/ai-voice-receptionist-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Voice AI product",
    "kind": "Article"
   },
   {
    "href": "/blog/ai-voice-receptionist-roi-2026",
    "title": "ROI of Voice AI product: Outcomes Patterned After AI Voice Receptionist",
    "kind": "Article"
   },
   {
    "href": "/blog/ai-voice-receptionist-architecture-2026",
    "title": "Architecture Lessons from AI Voice Receptionist: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/ai-voice-receptionist-playbook-2026",
    "title": "AI Voice Receptionist: Voice AI product Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "airport-transfers-taxi",
  "name": "Airport Transfers Taxi",
  "tagline": "UK airport taxi booking platform with customer website, operations portal (portal.airporttransferstaxi.com), and regiona",
  "pills": [
   "Software"
  ],
  "image": "/images/portfolio/freightlogistic.png",
  "overview": "UK airport taxi booking platform with customer website, operations portal (portal.airporttransferstaxi.com), and regional sites including Southampton Port (southamptonporttaxi.co.uk).",
  "industry": "Custom software",
  "stack": "Next.js, TypeScript, Tailwind CSS",
  "servicesLabel": "Software Development",
  "liveUrl": "https://airporttransferstaxi.com",
  "liveLabel": "airporttransferstaxi.com",
  "background": [
   "Airport Transfers Taxi operates in custom software. Before this build, teams relied on fragmented tools and manual coordination that slowed delivery, limited visibility, and made scaling harder as demand grew."
  ],
  "challenge": [
   "The client needed a production-ready solution for Airport Transfers Taxi."
  ],
  "solution": [
   "UK airport taxi booking platform with customer website, operations portal (portal.airporttransferstaxi.com), and regional sites including Southampton Port (southamptonporttaxi.co.uk)."
  ],
  "steps": [
   {
    "title": "Discovery & architecture",
    "body": "We mapped stakeholders, workflows, and constraints for Airport Transfers Taxi, then defined a pragmatic architecture that balanced speed-to-market with long-term maintainability."
   },
   {
    "title": "Iterative build & integration",
    "body": "UK airport taxi booking platform with customer website, operations portal (portal.airporttransferstaxi.com), and regional sites including Southampton Port (southamptonporttaxi.co.uk)."
   },
   {
    "title": "Hardening & launch",
    "body": "We validated performance, security, and operational readiness before go-live—documenting handoffs so internal teams could own the platform after launch."
   }
  ],
  "delivered": [
   "Delivered a production system tailored to business workflows—delivered as part of a structured rollout with stakeholder sign-off.",
   "Improved operational visibility and user experience—delivered as part of a structured rollout with stakeholder sign-off."
  ],
  "outcomes": [
   "Delivered a production system tailored to business workflows",
   "Improved operational visibility and user experience"
  ],
  "outcomeNote": "Together, these outcomes gave Airport Transfers Taxi a clearer operating model: faster execution, better visibility for leadership, and a technical base that supports the next phase of growth.",
  "tech": [
   "Next.js",
   "TypeScript",
   "Tailwind CSS"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": []
 },
 {
  "slug": "altitude-arena",
  "name": "Altitude Arena",
  "tagline": "Public marketing presence for a UAE bowling and trampoline arena—activity storytelling and conversion CTAs on altitudearena.ae.",
  "pills": [
   "Web",
   "UI/UX"
  ],
  "image": "/images/portfolio/altitudearena.png",
  "overview": "Tekvers delivered a Next.js/React/TypeScript marketing site for altitudearena.ae focused on activity storytelling, clear venue information, and conversion-oriented CTAs for mobile-first visitors.",
  "industry": "Entertainment venue marketing site",
  "stack": "Next.js, React, TypeScript",
  "servicesLabel": "Web Development, UI/UX Design",
  "liveUrl": "https://altitudearena.ae",
  "liveLabel": "altitudearena.ae",
  "background": [
   "Altitude Arena is a bowling and trampoline entertainment venue in the UAE with its public site at altitudearena.ae.",
   "Venue operators in the UAE compete for family and group visits, and discovery happens on phones first. A brochure-style presence that fails to explain activities or next steps loses visitors before they ever arrive. Tekvers built a focused marketing site that sells the experience and guides visitors toward their visit.",
   "The site is built with Next.js, React, and TypeScript and designed around activity clarity and conversion, giving the venue a fast, polished web presence that is easy to keep up to date."
  ],
  "challenge": [
   "A UAE bowling and trampoline venue needed a credible digital front door that showcased the on-site experience and turned online interest into enquiries and visits."
  ],
  "solution": [
   "Tekvers delivered a Next.js/React/TypeScript marketing site for altitudearena.ae focused on activity storytelling, clear venue information, and conversion-oriented CTAs for mobile-first visitors."
  ],
  "steps": [
   {
    "title": "Clear product definition",
    "body": "We defined Altitude Arena's site as a focused venue marketing experience, centred on what families and groups need to decide on a visit."
   },
   {
    "title": "Activity-first information architecture",
    "body": "Content priority went to bowling, trampolines, and visit logistics so first-time guests understand what the venue offers before they look for hours, location, or contact options."
   },
   {
    "title": "Typed, responsive front end",
    "body": "Next.js with React and TypeScript delivered a maintainable marketing application that supports fast iteration on copy, sections, and CTAs."
   }
  ],
  "delivered": [
   "Public marketing site live at altitudearena.ae",
   "Next.js, React, and TypeScript front end",
   "Activity-led storytelling for bowling and trampoline offerings",
   "Visit and enquiry conversion paths",
   "Mobile-first layout for regional discovery traffic",
   "Consistent, polished brand presentation"
  ],
  "outcomes": [
   "Live, professional web presence for a UAE entertainment venue",
   "Activity storytelling that drives visits and enquiries",
   "Mobile-first experience for on-the-go discovery",
   "Maintainable typed front end for quick content and CTA updates"
  ],
  "outcomeNote": "Altitude Arena now has a branded marketing site that sells the bowling and trampoline experience online and helps visitors plan their trip, giving the venue a strong digital presence in a competitive leisure market.",
  "tech": [
   "Next.js",
   "React",
   "TypeScript"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/altitude-arena-checklist-guide",
    "title": "Entertainment venue marketing site Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/altitude-arena-buyers-guide-guide",
    "title": "Entertainment venue marketing site Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/altitude-arena-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Entertainment venue marketing site",
    "kind": "Article"
   },
   {
    "href": "/blog/altitude-arena-roi-2026",
    "title": "ROI of Entertainment venue marketing site: Outcomes Patterned After Altitude Arena",
    "kind": "Article"
   },
   {
    "href": "/blog/altitude-arena-architecture-2026",
    "title": "Architecture Lessons from Altitude Arena: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/altitude-arena-playbook-2026",
    "title": "Altitude Arena: Entertainment venue marketing site Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "arena-sol",
  "name": "Arena SOL",
  "tagline": "Arena Studio Solana P2E marketing site—Three.js 3D character viewer, whitepaper and PDF, SOL Shooter and pump.fun calls to action.",
  "pills": [
   "Web",
   "UI/UX",
   "Marketing"
  ],
  "image": "/images/portfolio/arenastudio.jpeg",
  "overview": "Arena SOL: Arena Studio Solana P2E marketing site—Three.js 3D character viewer, whitepaper and PDF, SOL Shooter and pump.fun calls to action. Immersive Solana gaming brand presence.",
  "industry": "Web3 gaming marketing site",
  "stack": "Next.js, TypeScript, Tailwind CSS, three.js (GLTFLoader)",
  "servicesLabel": "Web Development, UI/UX Design, Social Media Management",
  "liveUrl": "https://arenastudio.fun",
  "liveLabel": "arenastudio.fun",
  "background": [
   "Arena Studio (\"The Ultimate Gaming Arena\") is a play-to-earn gaming brand on Solana. It needed a marketing site that captures the energy of its games and gives players and token holders a clear path to play, buy, and learn more.",
   "Tekvers designed a bold dark interface with a signature orange accent, interactive 3D characters, a promo video, and a games gallery, paired with an in-depth whitepaper. Gameplay and token purchases link out to the live game and pump.fun, keeping the site fast and focused on storytelling and community growth."
  ],
  "challenge": [
   "A Solana P2E project needed a site that felt like entering the arena—3D characters, game CTAs, and a whitepaper—while sending players directly to the game and token purchase."
  ],
  "solution": [
   "Arena SOL: Arena Studio Solana P2E marketing site—Three.js 3D character viewer, whitepaper and PDF, SOL Shooter and pump.fun calls to action.",
   "Immersive Solana gaming brand presence."
  ],
  "steps": [
   {
    "title": "Immersive brand, direct play",
    "body": "3D characters and video create presence, while clear CTAs take players straight to the game and token purchase."
   },
   {
    "title": "Whitepaper as the deep content",
    "body": "A full whitepaper covering the overview, market, Solana, and play-to-earn model, with a downloadable PDF."
   },
   {
    "title": "Built for growth",
    "body": "Dedicated tokenomics and roadmap sections give the project room to publish updates as it develops."
   }
  ],
  "delivered": [
   "Next.js TypeScript marketing site (home, whitepaper, tokenomics, roadmap)",
   "three.js 3D character showcase",
   "Promo video and games gallery",
   "pump.fun and SOL Shooter CTAs",
   "Whitepaper page and downloadable PDF",
   "Social links for X and Instagram"
  ],
  "outcomes": [
   "Immersive Solana gaming brand presence",
   "Clear paths to play and buy",
   "Room to publish tokenomics and roadmap updates",
   "Shareable marketing site for community growth"
  ],
  "outcomeNote": "Arena SOL greets players with 3D spectacle and a readable whitepaper. Tekvers paired Three.js presence with clear calls to action that move visitors straight into the game and the token community.",
  "tech": [
   "Next.js",
   "TypeScript",
   "Tailwind CSS",
   "three.js (GLTFLoader)",
   "styled-components"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   },
   {
    "href": "/services/social-media-management",
    "label": "Social Media Management"
   }
  ],
  "reading": [
   {
    "href": "/guides/arena-sol-stack-guide",
    "title": "Choosing a Tech Stack for Web3 gaming marketing site in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/arena-sol-checklist-guide",
    "title": "Web3 gaming marketing site Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/arena-sol-buyers-guide-guide",
    "title": "Web3 gaming marketing site Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/arena-sol-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Web3 gaming marketing site",
    "kind": "Article"
   },
   {
    "href": "/blog/arena-sol-roi-2026",
    "title": "ROI of Web3 gaming marketing site: Outcomes Patterned After Arena SOL",
    "kind": "Article"
   },
   {
    "href": "/blog/arena-sol-architecture-2026",
    "title": "Architecture Lessons from Arena SOL: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/arena-sol-playbook-2026",
    "title": "Arena SOL: Web3 gaming marketing site Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "autoapp-backend",
  "name": "AutoApp Backend",
  "tagline": "NestJS car marketplace API with Elasticsearch faceted search, Redis caching, Prisma/PostgreSQL, and dealer/CNIC verification workflows.",
  "pills": [
   "Software",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/crm-system.png",
  "overview": "AutoApp Backend: NestJS car marketplace API with Elasticsearch faceted search, Redis caching, Prisma/PostgreSQL, and dealer/CNIC verification workflows. A production-grade API for high-volume car listings.",
  "industry": "Marketplace API",
  "stack": "NestJS, PostgreSQL, Redis, Elasticsearch",
  "servicesLabel": "Software Development, Cloud & DevOps, Cybersecurity",
  "background": [
   "Car marketplaces in Pakistan live or die on search speed and trust. Buyers filter by make, model, city, and price at volume; dealers need verification; and fraud appears as soon as listings scale. AutoApp needed an API that could serve large listing catalogs quickly under faceted search—and build CNIC and dealer trust into the platform from day one.",
   "Tekvers engineered a NestJS modular backend covering authentication, users, dealers, listings, search, favorites, reports, administration, and health monitoring. PostgreSQL via Prisma holds transactional data; Redis caches popular listings; and Elasticsearch powers relevance and facet aggregations, kept in sync on every change with a nightly re-index. Docker Compose runs the API and its dependencies for consistent environments.",
   "The result is a robust marketplace API foundation, ready to power web and mobile apps and to scale with listing volume."
  ],
  "challenge": [
   "A Pakistan car marketplace needed faceted search, dealer and identity verification, favorites and reporting, and infrastructure that grows with listing volume—delivered as an API-first modular backend."
  ],
  "solution": [
   "AutoApp Backend: NestJS car marketplace API with Elasticsearch faceted search, Redis caching, Prisma/PostgreSQL, and dealer/CNIC verification workflows.",
   "A production-grade API for high-volume car listings."
  ],
  "steps": [
   {
    "title": "Search and caching architecture",
    "body": "Elasticsearch handles faceted listing discovery (cities, makes, models, fuel types) while Redis serves popular listings instantly. Listing changes sync to the search index automatically, admins can trigger a re-index, and a nightly job keeps everything consistent."
   },
   {
    "title": "Trust and marketplace modules",
    "body": "CNIC submission with format validation and admin approval; dealer registration with admin verification and subscription plans; listing reports with an admin review workflow; and per-user favorites."
   },
   {
    "title": "Authentication, access control, and operations",
    "body": "Phone OTP sign-in, secure token rotation, rate limiting and input validation, Pakistan phone number validation, and health checks across PostgreSQL, Redis, and Elasticsearch."
   }
  ],
  "delivered": [
   "NestJS modular marketplace API",
   "Prisma/PostgreSQL data model for users, dealers, listings, and related entities",
   "Elasticsearch faceted search with automatic sync and nightly re-indexing",
   "Redis caching for popular active listings",
   "Phone OTP authentication with role-based access",
   "CNIC and dealer verification admin workflows",
   "Favorites and listing reports modules",
   "Docker Compose stack for API, PostgreSQL, Redis, and Elasticsearch"
  ],
  "outcomes": [
   "Production-grade API for high-volume car listings",
   "Faceted search foundation for a fast marketplace experience",
   "Trust workflows (CNIC, dealers, reports) built into the core",
   "Reproducible environments that simplify development and deployment"
  ],
  "outcomeNote": "AutoApp’s marketplace can search, verify, and scale on a Tekvers-built API—facets stay fast, admins can enforce dealer and identity checks, and the team can run the full stack anywhere with Docker Compose.",
  "tech": [
   "NestJS",
   "PostgreSQL",
   "Redis",
   "Elasticsearch",
   "Docker",
   "Prisma"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   },
   {
    "href": "/services/cybersecurity",
    "label": "Cybersecurity"
   }
  ],
  "reading": [
   {
    "href": "/guides/autoapp-backend-checklist-guide",
    "title": "Marketplace API Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/autoapp-backend-buyers-guide-guide",
    "title": "Marketplace API Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/autoapp-backend-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Marketplace API",
    "kind": "Article"
   },
   {
    "href": "/blog/autoapp-backend-roi-2026",
    "title": "ROI of Marketplace API: Outcomes Patterned After AutoApp Backend",
    "kind": "Article"
   },
   {
    "href": "/blog/autoapp-backend-architecture-2026",
    "title": "Architecture Lessons from AutoApp Backend: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/autoapp-backend-playbook-2026",
    "title": "AutoApp Backend: Marketplace API Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "best-version-1",
  "name": "BestVersion1",
  "tagline": "Elite football coaching marketing site for Best Version 1—coach pages, program catalog, video-analysis sales, and CTAs into the BV1 portal and commerce properties.",
  "pills": [
   "Web",
   "UI/UX"
  ],
  "image": "/images/portfolio/best-version-1.png",
  "overview": "BestVersion1: Elite football coaching marketing site for Best Version 1—coach pages, program catalog, video-analysis sales, and CTAs into the BV1 portal and commerce properties. International-facing coaching brand presence rooted in La Masia methodology storytelling.",
  "industry": "Football tactical-education marketing site",
  "stack": "Next.js 14, React 18, TypeScript, Tailwind CSS",
  "servicesLabel": "Web Development, UI/UX Design",
  "liveUrl": "https://bestversion1.com",
  "liveLabel": "bestversion1.com",
  "background": [
   "Best Version 1 is an elite football (soccer) tactical-education brand associated with former FC Barcelona / La Masia coach Jordi Roura and collaborator Nico Cuevas. Tekvers built its Next.js 14 App Router marketing website: dark-themed landing pages, coach profiles, a video-analysis sales page, legal pages, and a program checkout experience at bestversion1.com.",
   "The site works alongside BV1's existing platforms: login takes members to portal.bestversion1.com, and program and masterclass purchases continue on bv1pro.com. Offers—video analysis ($600), training program ($450), and coaching session ($300)—are presented from a structured program catalog.",
   "A generic brochure would not differentiate the coaches or support long-form methodology storytelling. BV1 needed international-grade polish, dedicated coach pages, and clear paths into its portal and commerce stack."
  ],
  "challenge": [
   "A premium coaching brand needed elite credentials presentation, coach-specific pages, program marketing, and smooth conversion into its existing portal and commerce platforms."
  ],
  "solution": [
   "BestVersion1: Elite football coaching marketing site for Best Version 1—coach pages, program catalog, video-analysis sales, and CTAs into the BV1 portal and commerce properties.",
   "International-facing coaching brand presence rooted in La Masia methodology storytelling."
  ],
  "steps": [
   {
    "title": "Brand hierarchy and long-form composition",
    "body": "The home page covers hero, features, coach intro, training, programs, methodology, team, testimonials, press, FAQ, and CTA—so institutional credibility and personal coach discovery live together on one polished dark-themed experience."
   },
   {
    "title": "Coach and offer systems",
    "body": "Dedicated pages for Jordi Roura and Nico Cuevas, plus a video-analysis sales page linking to BV1 order pages. A structured program catalog powers program selection at checkout."
   },
   {
    "title": "Seamless handoff to portal and commerce",
    "body": "Login leads to portal.bestversion1.com, and masterclass and program CTAs lead to bv1pro.com, so members move smoothly from marketing to learning and purchase."
   }
  ],
  "delivered": [
   "Next.js 14 App Router site for bestversion1.com (React 18, TypeScript, Tailwind CSS)",
   "Marketing home page with multi-section long-form storytelling",
   "Coach profile pages for Jordi Roura and Nico Cuevas",
   "About, video-analysis sales, privacy, and terms pages",
   "Program catalog (video analysis, training program, coaching session)",
   "Program checkout experience",
   "Login and commerce CTAs to portal.bestversion1.com and bv1pro.com",
   "Social links (Instagram, TikTok, LinkedIn) and Open Graph / Twitter metadata"
  ],
  "outcomes": [
   "International-facing coaching brand presence rooted in La Masia methodology storytelling",
   "Distinct coach landing pages within a unified BV1 brand",
   "Clear program catalog that guides visitors to purchase",
   "Smooth journeys from marketing site to portal and commerce"
  ],
  "outcomeNote": "Best Version 1 now presents like an international tactical-education brand—coach stories, program clarity, and a polished dark UX—with every page guiding visitors toward the BV1 portal and programs.",
  "tech": [
   "Next.js 14",
   "React 18",
   "TypeScript",
   "Tailwind CSS"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/best-version-1-stack-guide",
    "title": "Choosing a Tech Stack for Football tactical-education marketing site in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/best-version-1-checklist-guide",
    "title": "Football tactical-education marketing site Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/best-version-1-buyers-guide-guide",
    "title": "Football tactical-education marketing site Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/best-version-1-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Football tactical-education marketing site",
    "kind": "Article"
   },
   {
    "href": "/blog/best-version-1-roi-2026",
    "title": "ROI of Football tactical-education marketing site: Outcomes Patterned After BestVersion1",
    "kind": "Article"
   },
   {
    "href": "/blog/best-version-1-architecture-2026",
    "title": "Architecture Lessons from BestVersion1: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/best-version-1-playbook-2026",
    "title": "BestVersion1: Football tactical-education marketing site Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "boutique-commerce-suite",
  "name": "Boutique Commerce Suite",
  "tagline": "She's Trends fashion commerce—NestJS/MongoDB API, React admin, and Next.js storefront with PKR cash-on-delivery operations.",
  "pills": [
   "Web",
   "Software"
  ],
  "image": "/images/portfolio/shestrends.png",
  "overview": "Boutique Commerce Suite: She's Trends fashion commerce—NestJS/MongoDB API, React admin, and Next.js storefront with PKR cash-on-delivery operations. A unified retail stack owned by the brand, not a locked theme.",
  "industry": "Fashion ecommerce suite (store + API + admin)",
  "stack": "NestJS 10, MongoDB, Mongoose, Next.js 14",
  "servicesLabel": "Software Development, Web Development",
  "background": [
   "She's Trends is a fashion retailer selling online at shestrends.com. Tekvers built its complete commerce platform in three parts: a NestJS REST API, a React admin dashboard, and a Next.js 14 storefront, all configured for PKR pricing and cash-on-delivery.",
   "Boutique fashion retail needs more than a generic product grid. The team manages colors, fabrics, occasions, seasons, sizes, patterns, size charts, banners, delivery charges, and inventory movements. Shoppers expect a cart, wishlist, saved addresses, and a smooth COD checkout. Spreadsheets and rigid hosted themes could not handle that merchandising depth.",
   "The suite gives She's Trends one owned platform for both shopping and operations, deployed on Vercel for fast, scalable delivery."
  ],
  "challenge": [
   "A fashion retailer needed a coherent owned stack—customer storefront, commerce API, and operations dashboard—with fashion attributes, inventory, banners, delivery charges, and COD order flows in PKR."
  ],
  "solution": [
   "Boutique Commerce Suite: She's Trends fashion commerce—NestJS/MongoDB API, React admin, and Next.js storefront with PKR cash-on-delivery operations.",
   "A unified retail stack owned by the brand, not a locked theme."
  ],
  "steps": [
   {
    "title": "API as the shared commerce core",
    "body": "Eighteen modules cover administration, authentication, products and size charts, customers, brands, categories, orders, cart, coupons, payments, shipping and delivery charges, inventory, reviews, email notifications, analytics, fashion attributes, and banners—with interactive API documentation."
   },
   {
    "title": "Fashion operations in the admin",
    "body": "The dashboard manages products, categories, brands, inventory, fashion attributes, orders, customers, delivery charges, banners, analytics, and settings, with fast lazy-loaded screens."
   },
   {
    "title": "Storefront UX for boutique retail",
    "body": "The storefront supports shopping, search, product pages, categories and brands, customer accounts, blog and help pages, recently viewed items, location-aware features, cookie consent, and WhatsApp contact—with COD checkout in PKR."
   }
  ],
  "delivered": [
   "NestJS commerce API on MongoDB with secure authentication",
   "Eighteen feature modules including fashion attributes, size charts, inventory movements, banners, analytics, and COD payments",
   "React TypeScript admin dashboard (Tailwind, Recharts) for catalog and order operations",
   "Next.js 14 storefront with cart drawer, wishlist, customer profile, and COD checkout",
   "Delivery-charge and shipping configuration for Pakistan operations",
   "Automated email notifications",
   "Scalable Vercel deployment",
   "Interactive API documentation"
  ],
  "outcomes": [
   "A unified She's Trends retail stack owned by the brand, not a locked theme",
   "Staff-managed fashion attributes, inventory, banners, and COD order statuses",
   "Storefront UX (cart, location, WhatsApp) tuned for boutique conversion",
   "A flexible platform ready for new payment methods and features"
  ],
  "outcomeNote": "She's Trends runs everything from browsing to COD delivery and back-office merchandising on one platform. Tekvers delivered the complete fashion retail stack—storefront, API, and dashboard—built around how Pakistani shoppers actually buy.",
  "tech": [
   "NestJS 10",
   "MongoDB",
   "Mongoose",
   "Next.js 14",
   "React",
   "TypeScript",
   "Tailwind CSS",
   "JWT",
   "Nodemailer"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/boutique-commerce-suite-stack-guide",
    "title": "Choosing a Tech Stack for Fashion ecommerce suite (store + API + admin) in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/boutique-commerce-suite-checklist-guide",
    "title": "Fashion ecommerce suite (store + API + admin) Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/boutique-commerce-suite-buyers-guide-guide",
    "title": "Fashion ecommerce suite (store + API + admin) Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/boutique-commerce-suite-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Fashion ecommerce suite (store + API + admin)",
    "kind": "Article"
   },
   {
    "href": "/blog/boutique-commerce-suite-roi-2026",
    "title": "ROI of Fashion ecommerce suite (store + API + admin): Outcomes Patterned After Boutique Commerce Suite",
    "kind": "Article"
   },
   {
    "href": "/blog/boutique-commerce-suite-architecture-2026",
    "title": "Architecture Lessons from Boutique Commerce Suite: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/boutique-commerce-suite-playbook-2026",
    "title": "Boutique Commerce Suite: Fashion ecommerce suite (store + API + admin) Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "community-verification-automation",
  "name": "Community Verification Automation",
  "tagline": "Python Discord bot for Amazon FBA communities—private four-question intake, automatic Verified role assignment, and GoHighLevel lead sync.",
  "pills": [
   "Software",
   "AI",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/voxity.png",
  "overview": "Tekvers built a discord.py verification bot with a welcome message and ✅ reaction when someone joins, a step-by-step private Q&A (by DM or slash-command modal), automatic Verified role assignment with admin fallbacks, and real-time sync of each lead to GoHighLevel.",
  "industry": "Discord community verification bot",
  "stack": "Python, discord.py, aiohttp",
  "servicesLabel": "Business Process Automation, Software Development, Cybersecurity",
  "background": [
   "An Amazon FBA community on Discord was growing quickly, and every new member had to be verified by hand before getting access to the private channels. Tekvers built a Python verification bot that welcomes each new member, takes them through a short private questionnaire, gives them the Verified role and sends their answers to the community's GoHighLevel CRM.",
   "Before the bot, community operators spent hours each week verifying members and assigning roles one at a time. Asking screening questions in public channels exposed members' business details, and slow responses made onboarding worse. The bot replaces this with a consistent private Q&A that also captures useful lead data: interest, experience, biggest challenge, and whether the member is already selling or still researching.",
   "The bot was designed to be simple to run and maintain. The community team configures it with a few settings, it works within Discord's role permissions, and it alerts admins whenever it needs a person to step in."
  ],
  "challenge": [
   "An Amazon FBA Discord community needed gated access and structured lead capture without forcing new members to answer sensitive questions in public channels—or relying on staff DMs at scale."
  ],
  "solution": [
   "Tekvers built a discord.py verification bot with a welcome message and ✅ reaction when someone joins, a step-by-step private Q&A (by DM or slash-command modal), automatic Verified role assignment with admin fallbacks, and real-time sync of each lead to GoHighLevel."
  ],
  "steps": [
   {
    "title": "Private intake that starts on join",
    "body": "When a member joins, the bot posts a welcome message in the verification channel, adds a ✅ reaction, and starts a verification session, so onboarding begins straight away without asking questions in public."
   },
   {
    "title": "Four-question FBA questionnaire",
    "body": "The questions cover FBA interest, prior experience, biggest challenge, and whether the member is selling or researching. Members can answer by DM after reacting, or through a /verify slash-command modal, and see their progress at each step."
   },
   {
    "title": "Role grant and CRM handoff",
    "body": "When the questionnaire is done, the bot assigns the Verified role, confirms by DM and sends the structured answers to GoHighLevel. If Discord permissions block the role assignment, it notifies the admin team and lets the member know."
   }
  ],
  "delivered": [
   "Python Discord bot built on discord.py with member and message intents",
   "Join welcome flow in the verification channel with ✅ reaction gate",
   "Four-question DM verification sequence plus /verify modal option",
   "Automatic Verified role creation and assignment with admin fallback",
   "GoHighLevel lead sync with mapped questionnaire fields",
   "Slash-command registration and invite link generation on startup",
   "Simple, configuration-based setup",
   "Run and deployment documentation for the community team"
  ],
  "outcomes": [
   "Faster gated onboarding for FBA Discord members",
   "Private answer capture suitable for community ops and CRM follow-up",
   "Reduced staff time on repetitive verification DMs",
   "Clear access boundary: only verified members reach privileged channels"
  ],
  "outcomeNote": "New FBA members answer four private questions, get Verified access and appear in GoHighLevel automatically. Tekvers gave the community a practical automation that saves staff time every day and turns each new member into a qualified lead.",
  "tech": [
   "Python",
   "discord.py",
   "aiohttp"
  ],
  "services": [
   {
    "href": "/services/business-process-automation",
    "label": "Business Process Automation"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cybersecurity",
    "label": "Cybersecurity"
   }
  ],
  "reading": [
   {
    "href": "/guides/community-verification-automation-checklist-guide",
    "title": "Discord community verification bot Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/community-verification-automation-buyers-guide-guide",
    "title": "Discord community verification bot Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/community-verification-automation-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Discord community verification bot",
    "kind": "Article"
   },
   {
    "href": "/blog/community-verification-automation-roi-2026",
    "title": "ROI of Discord community verification bot: Outcomes Patterned After Community Verification Automation",
    "kind": "Article"
   },
   {
    "href": "/blog/community-verification-automation-architecture-2026",
    "title": "Architecture Lessons from Community Verification Automation: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/community-verification-automation-playbook-2026",
    "title": "Community Verification Automation: Discord community verification bot Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "cosmetics-personal-care-erp",
  "name": "Cosmetics & Personal Care ERP",
  "tagline": "Industry ERP for cosmetics and personal care—formula management, batch manufacturing, QC, FEFO traceability, distribution, and executive analytics.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/cosmetics-erp.jpeg",
  "overview": "Tekvers delivers an industry ERP for cosmetics and personal care that connects formula management, batch manufacturing, QC, FEFO traceability, distribution, and executive analytics in one platform, giving manufacturers better production planning and batch control.",
  "industry": "Process manufacturing ERP product",
  "stack": "React.js, .NET Core, SQL Server, Flutter",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Cosmetics & Personal Care ERP is Tekvers' industry ERP for skincare, haircare, and beauty manufacturers. It covers formula-to-dispatch workflows in one platform, from recipe control on the plant floor to distributor sell-through in the field.",
   "Cosmetics and personal care manufacturers manage large multi-SKU portfolios, where formula revisions, batch QC, shelf-life compliance and distributor networks all depend on each other. Spreadsheets and separate departmental tools break down once leadership needs lot-level recall readiness and FEFO inventory discipline across several warehouses.",
   "The platform brings together formula and recipe management, batch manufacturing and QC, inventory and traceability, sales and distribution, and Power BI executive analytics. It is rolled out in phases: blueprint and master data, production and quality go-live, then distribution and mobile."
  ],
  "challenge": [
   "Cosmetics and personal care manufacturers struggled with formula revisions, multi-line batch scheduling, raw/in-process/finished QC, lot traceability and shelf-life monitoring, distributor/territory promotions, and spreadsheet-limited operational visibility."
  ],
  "solution": [
   "Tekvers delivers an industry ERP for cosmetics and personal care that connects formula management, batch manufacturing, QC, FEFO traceability, distribution, and executive analytics in one platform, giving manufacturers better production planning and batch control."
  ],
  "steps": [
   {
    "title": "Blueprint & master data",
    "body": "Process workshops for formula, batch, and QC flows; chart of accounts, item masters, warehouses, and user roles before plant-wide change."
   },
   {
    "title": "Production & quality go-live",
    "body": "Batch manufacturing, QC gates, and traceability modules piloted on selected lines before full plant rollout—aligned to operational calendars and UAT windows."
   },
   {
    "title": "Distribution & mobile rollout",
    "body": "Dealer order management, sales-force mobile apps, executive Power BI dashboards, and hypercare through the first full sales cycle after go-live."
   }
  ],
  "delivered": [
   "Formula & recipe management with revision control and approval linkage to batch instructions",
   "Batch processing with material consumption tracking",
   "Raw material, in-process, and finished goods QC gates",
   "Batch/lot traceability and FEFO expiry alerts",
   "Multi-warehouse inventory and packaging material control",
   "Sales, distribution, territory, and trade promotion management",
   "Executive Power BI dashboards for production, QC, inventory, and sales KPIs",
   "Workflow automation for formula, production, and quality approvals",
   "Flutter mobile apps for sales force, distributors, and management approvals"
  ],
  "outcomes": [
   "Improved production planning and batch control",
   "Enhanced inventory visibility and stock accuracy",
   "Strengthened quality assurance and product traceability",
   "Faster reporting without manual consolidation",
   "Scalable platform for multi-location expansion"
  ],
  "outcomeNote": "Cosmetics & Personal Care ERP gives manufacturers one operating model for formula-to-dispatch workflows. Leadership gets visibility, plant and QC teams get structure, and the business has a foundation for growing its distribution.",
  "tech": [
   "React.js",
   ".NET Core",
   "SQL Server",
   "Flutter",
   "Power BI",
   "REST APIs"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/cosmetics-personal-care-erp-stack-guide",
    "title": "Choosing a Tech Stack for Process manufacturing ERP product in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/cosmetics-personal-care-erp-checklist-guide",
    "title": "Process manufacturing ERP product Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/cosmetics-personal-care-erp-buyers-guide-guide",
    "title": "Process manufacturing ERP product Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/cosmetics-personal-care-erp-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Process manufacturing ERP product",
    "kind": "Article"
   },
   {
    "href": "/blog/cosmetics-personal-care-erp-roi-2026",
    "title": "ROI of Process manufacturing ERP product: Outcomes Patterned After Cosmetics & Personal Care ERP",
    "kind": "Article"
   },
   {
    "href": "/blog/cosmetics-personal-care-erp-architecture-2026",
    "title": "Architecture Lessons from Cosmetics & Personal Care ERP: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/cosmetics-personal-care-erp-playbook-2026",
    "title": "Cosmetics & Personal Care ERP: Process manufacturing ERP product Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "cosmetics-manufacturer-erp",
  "name": "Cosmetics Manufacturer",
  "tagline": "End-to-end ERP engagement for formula management, batch production, QC, and distributor visibility across a multi-SKU cosmetics portfolio.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/cosmetics-erp.jpeg",
  "overview": "Tekvers delivered an end-to-end ERP covering formula management, batch production, QC, and distributor visibility across the manufacturer's multi-SKU portfolio, so core business operations are managed in one place.",
  "industry": "Process manufacturing ERP rollout",
  "stack": "React.js, .NET Core, SQL Server, Flutter",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "A growing producer of skincare, haircare, and beauty products brought in Tekvers to replace disconnected spreadsheets and paper batch records with a single ERP covering its whole multi-SKU portfolio.",
   "Finance, production, warehouse, and sales teams had each kept their own spreadsheets. Batch records were kept in paper folders, expiry was only checked when problems appeared, and leadership could not see inventory positions or distributor sell-through in one place. As the business grew, consolidating everything by hand and staying ready for a recall were no longer workable.",
   "The engagement started with finance, procurement and inventory, then added formula and batch manufacturing with QC gates, then distributor order management. It finished with executive dashboards and mobile approvals."
  ],
  "challenge": [
   "A growing cosmetics manufacturer managing skincare, haircare, and beauty products lacked unified visibility into batch production, inventory, expiry, and distributor performance across disconnected spreadsheets and paper batch records."
  ],
  "solution": [
   "Tekvers delivered an end-to-end ERP covering formula management, batch production, QC, and distributor visibility across the manufacturer's multi-SKU portfolio, so core business operations are managed in one place."
  ],
  "steps": [
   {
    "title": "Process mapping & module blueprint",
    "body": "Documented formula approval flows, batch card processes, QC checkpoints, and distributor hierarchies—then sequenced modules for finance, inventory, production, and sales."
   },
   {
    "title": "Phased module rollout",
    "body": "Core master data and inventory went live first, followed by batch manufacturing, QC traceability, and distributor order management—with UAT cycles aligned to production windows."
   },
   {
    "title": "Dashboards & mobile extensions",
    "body": "Executive Power BI dashboards and mobile approvals gave leadership production, QC, and sales KPIs without waiting for end-of-month spreadsheet consolidations."
   }
  ],
  "delivered": [
   "Unified finance, procurement, and inventory ledger",
   "Formula revision control with approved batch instructions",
   "Batch manufacturing with material consumption and QC gates",
   "FEFO expiry monitoring and lot traceability reports",
   "Distributor order booking, territory, and promotion tracking",
   "Executive dashboards for production, QC, and sales KPIs",
   "Mobile approval apps for management workflows (Flutter)",
   "Phased UAT and go-live aligned to production calendars"
  ],
  "outcomes": [
   "Centralized management of core business operations",
   "Improved production planning and batch control",
   "Enhanced inventory visibility and product traceability",
   "Real-time executive dashboards for sales and production KPIs"
  ],
  "outcomeNote": "Leadership now runs the business from one source of truth. Batch compliance can be audited, inventory is visible by warehouse and SKU, and distributor performance is tracked without consolidating spreadsheets by hand.",
  "tech": [
   "React.js",
   ".NET Core",
   "SQL Server",
   "Flutter",
   "Power BI"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/cosmetics-manufacturer-erp-stack-guide",
    "title": "Choosing a Tech Stack for Process manufacturing ERP rollout in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/cosmetics-manufacturer-erp-checklist-guide",
    "title": "Process manufacturing ERP rollout Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/cosmetics-manufacturer-erp-buyers-guide-guide",
    "title": "Process manufacturing ERP rollout Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/cosmetics-manufacturer-erp-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Process manufacturing ERP rollout",
    "kind": "Article"
   },
   {
    "href": "/blog/cosmetics-manufacturer-erp-roi-2026",
    "title": "ROI of Process manufacturing ERP rollout: Outcomes Patterned After Cosmetics Manufacturer",
    "kind": "Article"
   },
   {
    "href": "/blog/cosmetics-manufacturer-erp-architecture-2026",
    "title": "Architecture Lessons from Cosmetics Manufacturer: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/cosmetics-manufacturer-erp-playbook-2026",
    "title": "Cosmetics Manufacturer: Process manufacturing ERP rollout Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "crm",
  "name": "CRM",
  "tagline": "A CRM that grows with your suite — not against it.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/crm-system.png",
  "overview": "Sales and front-office teams need more than a contact list. They need a pipeline that converts leads into customers, quotes into orders, and campaigns into revenue — while staying connected to phone calls and checkout events in sibling suite products. CRM is a NestJS + Next.js product rebuilt as an independently entitleable module with its own API, portal, contracts, billing SKU, and Postgres tables prefixed crm_. It is the most feature-rich sales domain in the suite, with forms, funnels, reputation, channels, and workflows alongside classic B2B entities — customers, contacts, leads, opportunities, quotes, and sales orders.",
  "industry": "Sales & Customer Operations",
  "stack": "NestJS API, Next.js portal, TypeScript contracts, PostgreSQL / Supabase (crm_* schema)",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "CRM serves sales & customer operations organizations that need integrated operations—not disconnected spreadsheets and siloed departments. Sales and front-office teams need more than a contact list. They need a pipeline that converts leads into customers, quotes into orders, and campaigns into revenue — while staying connected to phone calls and checkout events in sibling suite products. CRM is a NestJS + Next.js product rebuilt as an independently entitleable module with its own API, portal, contracts, billing SKU, and Postgres tables prefixed crm_. It is the most feature-rich sales domain in the suite, with forms, funnels, reputation, channels, and workflows alongside classic B2B entities — customers, contacts, leads, opportunities, quotes, and sales orders."
  ],
  "challenge": [
   "Leads from ads, walk-ins, and referrals sit in inboxes and spreadsheets — nobody sees the full pipeline Receptionist books an appointment or POS completes a sale, but CRM never hears about it and context is lost Monolithic CRM forces an all-or-nothing buy when you want pipeline and quotes today, not a full ERP rewrite Approved quotes get re-keyed into orders — line items drift and margin visibility disappears Campaigns, tickets, and conversations live outside CRM, so customer history is fragmented"
  ],
  "solution": [
   "Sales and front-office teams need more than a contact list.",
   "They need a pipeline that converts leads into customers, quotes into orders, and campaigns into revenue — while staying connected to phone calls and checkout events in sibling suite products. CRM is a NestJS + Next.js product rebuilt as an independently entitleable module with its own API, portal, contracts, billing SKU, and Postgres tables prefixed crm_. It is the most feature-rich sales domain in the suite, with forms, funnels, reputation, channels, and workflows alongside classic B2B entities — customers, contacts, leads, opportunities, quotes, and sales orders."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "We documented current sales & customer operations workflows, data sources, and approval paths—then defined module scope and success metrics for CRM."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of CRM capabilities with master data migration, user training, and UAT cycles aligned to operational calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare support, executive dashboards, and a backlog for automation, mobile extensions, and analytics."
   }
  ],
  "delivered": [
   "Core sales entities — customers, contacts, leads, opportunities, quotes, orders, activities, campaigns",
   "Extended modules — tickets, tags, segments, workflows, forms, funnels, reputation, channels",
   "Sales pipeline — lead to customer or opportunity to quote to sales order with line items",
   "Inbound webhooks — Receptionist and POS events feed CRM without shared databases",
   "Enterprise forms — sectioned FormSchema for complex B2B customer and contact profiles",
   "Migration helpers — import and cutover from legacy stores or external CRMs"
  ],
  "outcomes": [
   "Full lead-to-order pipeline in one product — not spreadsheets and disconnected tools",
   "15+ entity types and modules including GHL-style forms, funnels, and campaigns",
   "Zero shared database tables with Receptionist, POS, or Finance — webhooks and service links only",
   "Live Receptionist and POS event ingestion via inbound webhooks",
   "Standalone runnable product — entitle and use CRM without other suite modules",
   "Weighted forecast and territory views for sales leadership"
  ],
  "outcomeNote": "CRM gives sales & customer operations teams a single operating system for the workflows that matter—visibility for leadership, structure for operators, and a foundation for the next phase of growth.",
  "tech": [
   "NestJS API",
   "Next.js portal",
   "TypeScript contracts",
   "PostgreSQL / Supabase (crm_* schema)",
   "JSON file store (local dev)",
   "Inbound webhooks (REC/POS)"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/crm-buyers-guide",
    "title": "CRM Buyer's Guide: Sales Pipeline, Quote-to-Order & Suite Integrations",
    "kind": "Guide"
   },
   {
    "href": "/guides/pos-buyers-guide",
    "title": "POS Buyer's Guide: Registers, Checkout, CRM & Scheduling Integrations",
    "kind": "Guide"
   },
   {
    "href": "/guides/finance-buyers-guide",
    "title": "Finance Buyer's Guide: COA, Journals, AR/AP & Suite Posting Integrations",
    "kind": "Guide"
   }
  ]
 },
 {
  "slug": "crm-system",
  "name": "CRM System",
  "tagline": "ASP.NET Core 8 Clean Architecture CRM platform—HotChocolate GraphQL for contacts, leads, opportunities, and accounts, plus tenant and subscription management on SQL Server.",
  "pills": [
   "Software",
   "ERP"
  ],
  "image": "/images/portfolio/crm-system.png",
  "overview": "Tekvers built an ASP.NET Core 8 Clean Architecture CRM backend. HotChocolate GraphQL handles contacts, leads, opportunities and accounts, and tenant and subscription management runs on SQL Server. Together they give the business production-ready CRM, identity and subscription APIs.",
  "industry": "Multi-tenant CRM SaaS API",
  "stack": "ASP.NET Core 8, HotChocolate GraphQL, EF Core, Dapper",
  "servicesLabel": "ERP & Digital Transformation, Software Development, CRM Integrations",
  "background": [
   "CRM System is an enterprise CRM platform built by Tekvers as a multi-tenant SaaS backend. It is an ASP.NET Core 8 API, and its main interface is a HotChocolate GraphQL endpoint that any web or mobile client can use.",
   "The platform gives a SaaS CRM business its core building blocks: identity, the main sales objects (contacts, leads, opportunities and accounts), and tenant and subscription management with plan limits and feature flags. It follows Clean Architecture, with separate Core, Application, Infrastructure and GraphQL layers, so each part can change without affecting the others.",
   "For performance and flexibility, data access combines EF Core for the SaaS and subscription schema with Dapper calling about 46 optimized SQL Server stored procedures for high-volume CRM and identity operations."
  ],
  "challenge": [
   "Teams needed a multi-tenant CRM API foundation—identity, pipeline objects, and subscription plans—that could serve future web and mobile clients and scale with tenant growth."
  ],
  "solution": [
   "Tekvers built an ASP.NET Core 8 Clean Architecture CRM backend.",
   "HotChocolate GraphQL handles contacts, leads, opportunities and accounts, and tenant and subscription management runs on SQL Server. Together they give the business production-ready CRM, identity and subscription APIs."
  ],
  "steps": [
   {
    "title": "Clean Architecture + dual data access",
    "body": "Domain contracts in Core, business services in Application, EF Core and Dapper data access in Infrastructure, and HotChocolate types, queries and mutations as the API layer, with filtering, sorting and projections turned on in the GraphQL server."
   },
   {
    "title": "CRM and SaaS cores first",
    "body": "Identity, the CRM pipeline (including lead qualification and conversion, and opportunity stage and close aggregates) and subscriptions (tenants, plans, tenant users and feature gates) were built end to end first, giving a solid base for later modules."
   },
   {
    "title": "Tenant context at the edge",
    "body": "Each request is resolved to its tenant from the subdomain, Serilog provides structured logging, and Swagger supports developers during development."
   }
  ],
  "delivered": [
   "ASP.NET Core 8 Clean Architecture Web API",
   "HotChocolate GraphQL API for CRM, authentication, and subscription operations",
   "Contact, Lead, Opportunity, and Account query and mutation surfaces backed by ~46 SQL stored procedures",
   "Lead qualify/disqualify/convert and opportunity stage/close with pipeline value aggregates",
   "JWT authentication with BCrypt password hashing; user and role management",
   "Multi-tenant tenants and subscription plans with subscribe, cancel, upgrade, and downgrade flows",
   "Subdomain-based tenant resolution and plan feature-flag helpers",
   "Serilog structured logging and developer API documentation"
  ],
  "outcomes": [
   "Production-ready CRM, identity, and subscription API cores",
   "GraphQL-first contract suitable for web and mobile clients",
   "Clean layering that keeps future modules such as activities, helpdesk, and billing straightforward to add",
   "Scalable multi-tenant foundation for SaaS growth"
  ],
  "outcomeNote": "The client now has a working SaaS CRM backend with pipeline objects and multi-tenancy in place. It is a GraphQL-first base the team can build web and mobile products on.",
  "tech": [
   "ASP.NET Core 8",
   "HotChocolate GraphQL",
   "EF Core",
   "Dapper",
   "SQL Server",
   "JWT",
   "BCrypt",
   "Serilog"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/crm-integrations",
    "label": "CRM Integrations"
   }
  ],
  "reading": [
   {
    "href": "/guides/crm-system-checklist-guide",
    "title": "Multi-tenant CRM SaaS API Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/crm-system-buyers-guide-guide",
    "title": "Multi-tenant CRM SaaS API Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/crm-system-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Multi-tenant CRM SaaS API",
    "kind": "Article"
   },
   {
    "href": "/blog/crm-system-roi-2026",
    "title": "ROI of Multi-tenant CRM SaaS API: Outcomes Patterned After CRM System",
    "kind": "Article"
   },
   {
    "href": "/blog/crm-system-architecture-2026",
    "title": "Architecture Lessons from CRM System: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/crm-system-playbook-2026",
    "title": "CRM System: Multi-tenant CRM SaaS API Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "defi-protocol-interface",
  "name": "DeFi Protocol Interface",
  "tagline": "Next.js Solana interface for Rabbitholes Finance ($RHFI)—wallet connect, live ICO progress, and SOL purchases powered by an Anchor smart contract.",
  "pills": [
   "UI/UX",
   "Software",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/degn-buy-dapp.png",
  "overview": "Tekvers delivered a Next.js Solana dApp with Wallet Adapter connect and disconnect, purchases through the Anchor program, live on-chain progress, wallet-signed sign-in, and marketing sections on the home page.",
  "industry": "Solana ICO / token presale dApp",
  "stack": "Next.js 14, React 18, TypeScript, Tailwind CSS",
  "servicesLabel": "Software Development, UI/UX Design, Cybersecurity",
  "background": [
   "Rabbitholes Finance ($RHFI) needed a branded web app for its token presale on Solana. Tekvers built a Next.js dApp, branded \"Rabbit Finance\", with a marketing landing experience, wallet connection, a presale countdown, live on-chain progress and SOL purchases backed by the project's Anchor ICO program.",
   "On-chain sales are hard for mainstream users to follow without a wallet-aware interface. The app connects through Solana Wallet Adapter, reads live presale state (tokens sold and progress) from the chain, and completes purchases. If a buyer doesn't have a token account yet, the app creates one before the buy.",
   "Users can also sign in with their wallet by signing a message, which links their wallet to an account on the project's platform. A built-in SOL-to-RHFI calculator shows buyers how many tokens they will receive before they confirm."
  ],
  "challenge": [
   "Rabbitholes Finance needed a usable wallet-connected web surface for ICO participation—countdown, live progress, and SOL purchases—without forcing users into raw CLI or explorer tooling."
  ],
  "solution": [
   "Tekvers delivered a Next.js Solana dApp with Wallet Adapter connect and disconnect, purchases through the Anchor program, live on-chain progress, wallet-signed sign-in, and marketing sections on the home page."
  ],
  "steps": [
   {
    "title": "Wallet-first UX",
    "body": "A wallet modal and multi-wallet connect button with toast feedback, designed for mainstream crypto users, not only experienced ones."
   },
   {
    "title": "Anchor program integration",
    "body": "The purchase flow calls the presale program's buy-with-SOL instruction with all the required accounts and creates the buyer's token account automatically when needed."
   },
   {
    "title": "Presale presentation",
    "body": "A countdown to the presale end date, a progress bar fed by live on-chain reads, and branded accordion marketing sections that explain the project and tokenomics."
   }
  ],
  "delivered": [
   "Next.js 14 React dApp with Tailwind styling",
   "Solana Wallet Adapter suite (modal + multi-button connect)",
   "Anchor ICO program integration for live progress and SOL purchases",
   "Automatic SPL token account creation for buyers",
   "SOL ↔ RHFI amount conversion calculator",
   "Configurable presale countdown",
   "Wallet-signed signup and sign-in",
   "Branded home page with marketing and FAQ accordions"
  ],
  "outcomes": [
   "Usable wallet-connected ICO participation experience for $RHFI",
   "Clear, trustworthy path to on-chain progress and SOL purchases",
   "Extensible UI ready for future analytics and admin features",
   "Typed Web3 stack suitable for protocol iteration"
  ],
  "outcomeNote": "Rabbitholes Finance now has a credible product face. Users connect a wallet, watch live presale progress and buy with SOL, all inside the branded experience, with no command-line tools or block explorers involved.",
  "tech": [
   "Next.js 14",
   "React 18",
   "TypeScript",
   "Tailwind CSS",
   "Solana Web3.js",
   "Anchor",
   "SPL Token",
   "Solana Wallet Adapter"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   },
   {
    "href": "/services/cybersecurity",
    "label": "Cybersecurity"
   }
  ],
  "reading": [
   {
    "href": "/guides/defi-protocol-interface-stack-guide",
    "title": "Choosing a Tech Stack for Solana ICO / token presale dApp in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/defi-protocol-interface-checklist-guide",
    "title": "Solana ICO / token presale dApp Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/defi-protocol-interface-buyers-guide-guide",
    "title": "Solana ICO / token presale dApp Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/defi-protocol-interface-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Solana ICO / token presale dApp",
    "kind": "Article"
   },
   {
    "href": "/blog/defi-protocol-interface-roi-2026",
    "title": "ROI of Solana ICO / token presale dApp: Outcomes Patterned After DeFi Protocol Interface",
    "kind": "Article"
   },
   {
    "href": "/blog/defi-protocol-interface-architecture-2026",
    "title": "Architecture Lessons from DeFi Protocol Interface: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/defi-protocol-interface-playbook-2026",
    "title": "DeFi Protocol Interface: Solana ICO / token presale dApp Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "degn-website",
  "name": "DEGN Website",
  "tagline": "Next.js 15 DEGN marketing site with Three.js / React Three Fiber phone models, product storytelling sections, blog, and Google Sheets waitlist capture.",
  "pills": [
   "Web",
   "UI/UX"
  ],
  "image": "/images/portfolio/degn-website.png",
  "overview": "Tekvers built a Next.js 15 marketing site for DEGN with Three.js and React Three Fiber phone models, product storytelling sections, a blog and waitlist capture into Google Sheets, giving the brand its own clear marketing presence.",
  "industry": "Web3 product marketing site",
  "stack": "Next.js 15, React 19, TypeScript, Tailwind CSS 4",
  "servicesLabel": "Web Development, UI/UX Design",
  "liveUrl": "https://degn.app",
  "liveLabel": "degn.app",
  "background": [
   "The DEGN website is the public marketing face of the DEGN Solana trading product family. Tekvers built it with Next.js 15, React 19, Tailwind CSS 4 and Three.js through React Three Fiber, with a home page, a blog and a waitlist that saves sign-ups to Google Sheets.",
   "The home page tells the product story in sections: a hero with 3D phone models staged as the user scrolls, payment integration, one-tap trading, AI-powered insights, an FAQ, the blog and the waitlist. The waitlist collects launch interest and sends leads straight to a Google Sheet the team already uses.",
   "The site is focused on brand and demand generation. Trading itself happens in the DEGN apps, and the website sends interested visitors there."
  ],
  "challenge": [
   "DEGN needed a public brand and waitlist site that communicated the trading vision with immersive visuals, as a dedicated marketing surface separate from the trading apps."
  ],
  "solution": [
   "Tekvers built a Next.js 15 marketing site for DEGN with Three.js and React Three Fiber phone models, product storytelling sections, a blog and waitlist capture into Google Sheets, giving the brand its own clear marketing presence."
  ],
  "steps": [
   {
    "title": "Focused marketing experience",
    "body": "The home page and blog tell the product story and collect waitlist sign-ups, while trading, custody and admin stay in the DEGN apps."
   },
   {
    "title": "Three.js product presence",
    "body": "The hero loads 3D phone models that react to scroll progress, with responsive positioning and a preloader, so the first screen feels like the app itself rather than a flat crypto landing page."
   },
   {
    "title": "Lead capture and content",
    "body": "A waitlist form (name, email and consent) gives clear success and error feedback, the blog supports ongoing content, and the FAQ and feature sections explain payments, one-tap trading and AI insights."
   }
  ],
  "delivered": [
   "Next.js 15 App Router marketing site (React 19, TypeScript, Tailwind CSS 4, Turbopack)",
   "Three.js / React Three Fiber / Drei hero with 3D phone models",
   "Home sections: hero, payment integration, one-tap trading, AI insights, FAQ, blog, waitlist",
   "Blog with individual article pages",
   "Google Sheets waitlist integration with setup documentation",
   "Waitlist submission flow with success and error UX",
   "Dark, motion-led brand presentation aligned to DEGN product marketing"
  ],
  "outcomes": [
   "Distinct marketing surface for the DEGN brand",
   "Immersive 3D hero supporting brand differentiation",
   "Operational waitlist capture into Google Sheets",
   "Clear path from marketing interest to the DEGN app ecosystem"
  ],
  "outcomeNote": "DEGN's public site sells the product vision and collects waitlist demand with a polished Three.js experience. The team gets a ready pipeline of interested users for each launch.",
  "tech": [
   "Next.js 15",
   "React 19",
   "TypeScript",
   "Tailwind CSS 4",
   "Three.js",
   "React Three Fiber",
   "Google APIs"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/degn-website-checklist-guide",
    "title": "Web3 product marketing site Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/degn-website-buyers-guide-guide",
    "title": "Web3 product marketing site Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/degn-website-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Web3 product marketing site",
    "kind": "Article"
   },
   {
    "href": "/blog/degn-website-roi-2026",
    "title": "ROI of Web3 product marketing site: Outcomes Patterned After DEGN Website",
    "kind": "Article"
   },
   {
    "href": "/blog/degn-website-architecture-2026",
    "title": "Architecture Lessons from DEGN Website: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/degn-website-playbook-2026",
    "title": "DEGN Website: Web3 product marketing site Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "discount-retail-commerce",
  "name": "Discount Retail Commerce",
  "tagline": "Buy4Low full-stack commerce—Express/MongoDB API, React storefront, and admin dashboard with role-based access, affiliate listings, and managed image uploads.",
  "pills": [
   "Software",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/nature-harvest.jpeg",
  "overview": "Tekvers built Buy4Low as a full-stack commerce system: an Express and MongoDB API, a React storefront and an admin dashboard, with role-based access, affiliate listings and managed image uploads. Staff can now update promotional and affiliate catalogs much faster.",
  "industry": "Discount & affiliate ecommerce suite",
  "stack": "Express, TypeScript, MongoDB, Mongoose",
  "servicesLabel": "Software Development, Cybersecurity",
  "background": [
   "Buy4Low is a discount and affiliate ecommerce store. Tekvers built it as a three-part system: an Express and MongoDB API, a Vite and React customer storefront and a Vite and React admin dashboard, with a managed image upload pipeline for product photos.",
   "The retailer needed catalog and order tools for discount merchandising, plus affiliate products that link out to external sellers. Customers browse filtered catalogs, keep items in a cart that is saved between visits, check out with a shipping address and payment method, and see their order history. Admins manage products, categories, brands, stock levels and order and payment status.",
   "Security was built in from the start, with hardened HTTP headers, restricted cross-origin access and API rate limiting. Shoppers only ever see active products."
  ],
  "challenge": [
   "Manual product and order handling could not keep up with promotional catalog updates, affiliate redirects, and multi-role staff access for a discount-oriented store."
  ],
  "solution": [
   "Tekvers built Buy4Low as a full-stack commerce system: an Express and MongoDB API, a React storefront and an admin dashboard, with role-based access, affiliate listings and managed image uploads.",
   "Staff can now update promotional and affiliate catalogs much faster."
  ],
  "steps": [
   {
    "title": "Secure operations layer",
    "body": "Role-based authentication for customers and admins, hashed passwords, security headers, rate limits, and validated inputs on every catalog and order change."
   },
   {
    "title": "Merchandising & affiliate workflows",
    "body": "The product catalog supports pagination, search, price filters, sorting, categories and affiliate filtering. Affiliate products open the partner's buy link (with optional Amazon associate tagging), and badges are generated automatically from sale price, newness, rating, low stock and affiliate status."
   },
   {
    "title": "Staff dashboard and uploads",
    "body": "Admins can manage products, categories and brands, update order status, track inventory and upload images, so routine catalog changes no longer need a developer."
   }
  ],
  "delivered": [
   "Express TypeScript API on MongoDB covering auth, products, categories, brands, orders, and uploads",
   "Customer React storefront with persistent cart, checkout, and order history",
   "Admin React dashboard with role-gated catalog, order, and inventory screens",
   "Affiliate product support with external buy CTAs",
   "Automatic product badges (sale %, NEW, BESTSELLER, LIMITED, AFFILIATE)",
   "Secure authentication with password hashing and admin onboarding",
   "Managed single and bulk image upload pipeline",
   "Rate limiting and security hardening on the API"
  ],
  "outcomes": [
   "Faster promotional and affiliate catalog updates by staff",
   "Controlled admin access to order and inventory changes",
   "Smooth cart and authenticated checkout with automatic stock updates",
   "A solid commerce base ready for payment and marketing integrations"
  ],
  "outcomeNote": "Buy4Low moved from ad-hoc updates to a structured commerce platform for discount and affiliate products. Staff work more safely, shoppers find what they need more easily, and the store is ready for each new promotion.",
  "tech": [
   "Express",
   "TypeScript",
   "MongoDB",
   "Mongoose",
   "JWT",
   "React",
   "Vite",
   "Tailwind CSS",
   "Zustand",
   "React Query",
   "Multer",
   "PHP"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cybersecurity",
    "label": "Cybersecurity"
   }
  ],
  "reading": [
   {
    "href": "/guides/discount-retail-commerce-stack-guide",
    "title": "Choosing a Tech Stack for Discount & affiliate ecommerce suite in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/discount-retail-commerce-checklist-guide",
    "title": "Discount & affiliate ecommerce suite Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/discount-retail-commerce-buyers-guide-guide",
    "title": "Discount & affiliate ecommerce suite Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/discount-retail-commerce-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Discount & affiliate ecommerce suite",
    "kind": "Article"
   },
   {
    "href": "/blog/discount-retail-commerce-roi-2026",
    "title": "ROI of Discount & affiliate ecommerce suite: Outcomes Patterned After Discount Retail Commerce",
    "kind": "Article"
   },
   {
    "href": "/blog/discount-retail-commerce-architecture-2026",
    "title": "Architecture Lessons from Discount Retail Commerce: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/discount-retail-commerce-playbook-2026",
    "title": "Discount Retail Commerce: Discount & affiliate ecommerce suite Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "energy-corporate-sites",
  "name": "Energy Corporate Sites",
  "tagline": "Paired Next.js sites for S-Oil Corporation Pakistan—a product-rich corporate brand presence and a research and laboratory companion site.",
  "pills": [
   "Web",
   "UI/UX",
   "Marketing"
  ],
  "image": "/images/portfolio/exaulted.png",
  "overview": "Tekvers delivered two coordinated Next.js 16 sites that share one brand system but are built for different audiences: a product-rich corporate site and a focused research and laboratory site.",
  "industry": "Dual corporate & research marketing sites",
  "stack": "Next.js 16, React 19, TypeScript, Tailwind CSS 4",
  "servicesLabel": "Web Development, UI/UX Design, Digital Marketing",
  "background": [
   "S-Oil Corporation Pakistan (parent company: Total Lubricants Pakistan Pvt. Limited) asked Tekvers for two coordinated websites. The first is a corporate site covering brand, products, industries, blog, partners, careers and technology. The second is a site for the company's research and laboratory division. Both use the Next.js App Router, TypeScript, Tailwind CSS 4 and React 19, with structured typed content that is fast to load and easy to maintain.",
   "A single generic website could not serve both institutional buyers comparing lubricants and research-minded visitors looking for evidence of lab capability. The corporate site has a full product catalog (passenger car, motorcycle, diesel, gear oil and treatments) with specifications and links to datasheets, MSDS documents and the official online shop. The research site covers the laboratory and research work and links back to the main s-oil.pk brand.",
   "Both sites include contact, partner and career enquiry forms. The corporate site also has Google Analytics support and an automatically generated sitemap covering all pages, products and blog posts."
  ],
  "challenge": [
   "An energy lubricants organization needed distinct digital surfaces for corporate credibility and research storytelling—without diluting either message or over-building infrastructure for brand content."
  ],
  "solution": [
   "Tekvers delivered two coordinated Next.js 16 sites that share one brand system but are built for different audiences: a product-rich corporate site and a focused research and laboratory site."
  ],
  "steps": [
   {
    "title": "Audience-split information architecture",
    "body": "Corporate journeys prioritize products, industries, technology, partners, careers, and blog; research journeys prioritize About, Laboratory, Research, and Contact—so each audience lands on the right depth first."
   },
   {
    "title": "Structured typed content",
    "body": "Products, blog posts, industries, company pages and research statistics are kept as structured typed content, so updates are fast, safe and consistent."
   },
   {
    "title": "Shared brand, specialized layouts",
    "body": "Shared company data keeps names and links consistent across both sites. The corporate site adds a carousel, a floating WhatsApp button and richer product and blog layouts, while the research site stays a focused multi-page companion."
   }
  ],
  "delivered": [
   "Corporate Next.js site: home, about, products with detail pages, industries, technology, partners, blog with articles, careers, contact, company pages",
   "Product catalog with category SKUs, specs, and datasheet/MSDS/shop links",
   "Research Next.js site: home, about, laboratory, research, contact",
   "Structured typed content for company, products, blog, industries, and research",
   "Contact, partner, and career enquiry forms",
   "Corporate sitemap generation and Google Analytics integration",
   "WhatsApp floating contact on corporate; cross-link to s-oil.pk from research"
  ],
  "outcomes": [
   "Clearer institutional messaging for lubricant buyers and partners",
   "Dedicated space for research and laboratory stories",
   "Cohesive multi-site brand presence",
   "Maintainable content structure for marketing updates"
  ],
  "outcomeNote": "Visitors reach the right S-Oil story quickly. Corporate buyers see products and credentials, and research audiences get detail on the laboratory, on a fast and maintainable pair of Next.js sites.",
  "tech": [
   "Next.js 16",
   "React 19",
   "TypeScript",
   "Tailwind CSS 4"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   },
   {
    "href": "/services/digital-marketing",
    "label": "Digital Marketing"
   }
  ],
  "reading": [
   {
    "href": "/guides/energy-corporate-sites-stack-guide",
    "title": "Choosing a Tech Stack for Dual corporate & research marketing sites in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/energy-corporate-sites-checklist-guide",
    "title": "Dual corporate & research marketing sites Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/energy-corporate-sites-buyers-guide-guide",
    "title": "Dual corporate & research marketing sites Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/energy-corporate-sites-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Dual corporate & research marketing sites",
    "kind": "Article"
   },
   {
    "href": "/blog/energy-corporate-sites-roi-2026",
    "title": "ROI of Dual corporate & research marketing sites: Outcomes Patterned After Energy Corporate Sites",
    "kind": "Article"
   },
   {
    "href": "/blog/energy-corporate-sites-architecture-2026",
    "title": "Architecture Lessons from Energy Corporate Sites: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/energy-corporate-sites-playbook-2026",
    "title": "Energy Corporate Sites: Dual corporate & research marketing sites Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "erp-localization-suite",
  "name": "ERP Localization Suite",
  "tagline": "Odoo 19 localization packs for Belgium and Estonia—accounting and payroll regulatory addons plus Community Estonia payroll with SEPA and TSD export wizards.",
  "pills": [
   "ERP",
   "AI"
  ],
  "image": "/images/portfolio/erp-saas-solution.jpeg",
  "overview": "Tekvers delivered Odoo 19 localization packs for Belgium and Estonia: accounting and payroll compliance addons, plus Community Estonian payroll with SEPA and TSD export wizards. These cleared the way for regional go-lives.",
  "industry": "Odoo localization & payroll compliance",
  "stack": "Odoo 19, Python, PostgreSQL, XML/QWeb",
  "servicesLabel": "ERP & Digital Transformation, Business Process Automation",
  "background": [
   "The ERP Localization Suite brings Odoo 19 in line with local requirements in Belgium and Estonia. It has two parts: Enterprise localization addons for Belgium and Estonia, and a Community payroll stack with Estonian localization. Each module installs directly onto an Odoo instance running on PostgreSQL.",
   "Odoo's global defaults don't cover Belgian fiscal and payroll requirements (VAT reports, CODA/SODA bank imports, Dimona, DmfA and payroll bureau exports) or Estonian payroll obligations (tax-free allowance curves, social tax minimums, TSD filings and SEPA pain.001 payments). The standard modules came close, but not close enough for local finance and HR go-lives.",
   "The suite includes 26 Belgian Enterprise modules, an Estonian Enterprise payroll localization, a custom Estonian payroll stack with TSD and SEPA exports, and a Community contracts and payroll chain with Estonian rules. Clear deployment guidance helps each client choose the right stack for their Odoo edition."
  ],
  "challenge": [
   "Regional Odoo deployments were blocked by Belgian and Estonian fiscal, payroll, language, and filing gaps that standard modules did not fully cover for finance and HR teams."
  ],
  "solution": [
   "Tekvers delivered Odoo 19 localization packs for Belgium and Estonia: accounting and payroll compliance addons, plus Community Estonian payroll with SEPA and TSD export wizards.",
   "These cleared the way for regional go-lives."
  ],
  "steps": [
   {
    "title": "Gap analysis by market",
    "body": "We mapped the mandatory Belgian requirements (VAT, EC sales and XBRL forms, CODA/SODA/CodaBox, Intrastat, ONSS/DmfA, Dimona and bureau exports) and the Estonian payroll rules (income and social tax, tax-free allowance, TSD and SEPA), and prioritized them ahead of cosmetic changes."
   },
   {
    "title": "Modular overlay packaging",
    "body": "Each piece is an installable Odoo module with clear dependencies, built on contracts, payroll and Estonian payroll in that order, so core Odoo upgrades never need a forked monolith."
   },
   {
    "title": "Validation-oriented exports",
    "body": "We built the regulatory outputs themselves: DmfA and Dimona submissions, TSD CSV and annex wizards, SEPA pain.001 payment files, and yearly rate tables that take effect from set dates."
   }
  ],
  "delivered": [
   "26 Belgian Odoo 19 Enterprise localization modules (CoA/VAT, reports, bank imports, Intrastat, payroll, Dimona, bureau exports, POS)",
   "Estonian Enterprise payroll localization (parameters, tax-free tables, TSD/SEPA wizards, Estonian and German translations)",
   "Custom Estonian payroll, TSD, and SEPA modules with automated tests",
   "Odoo 19 Community payroll core and contracts modules",
   "Community Estonia localization with progressive tax-free allowance and social tax utilities",
   "SEPA pain.001 and TSD CSV export wizards",
   "Data-only Estonian rules pack for Odoo Online",
   "Handoff documentation covering module dependencies and deployment guidance"
  ],
  "outcomes": [
   "Regional go-lives unblocked for Belgian fiscal and payroll compliance",
   "Estonian payroll rules and filing exports on both Enterprise and Community",
   "Upgrade-friendly addon packaging instead of hard-to-maintain core forks",
   "Clear guidance for choosing the right stack per Odoo edition"
  ],
  "outcomeNote": "Finance and HR teams now run Odoo in line with Belgian and Estonian obligations. Reports, bank imports, payroll filings and payment exports all come as upgrade-safe addons that fit straight into their existing ERP.",
  "tech": [
   "Odoo 19",
   "Python",
   "PostgreSQL",
   "XML/QWeb",
   "JavaScript/SCSS"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/business-process-automation",
    "label": "Business Process Automation"
   }
  ],
  "reading": [
   {
    "href": "/guides/erp-localization-suite-checklist-guide",
    "title": "Odoo localization & payroll compliance Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/erp-localization-suite-buyers-guide-guide",
    "title": "Odoo localization & payroll compliance Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/erp-localization-suite-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Odoo localization & payroll compliance",
    "kind": "Article"
   },
   {
    "href": "/blog/erp-localization-suite-roi-2026",
    "title": "ROI of Odoo localization & payroll compliance: Outcomes Patterned After ERP Localization Suite",
    "kind": "Article"
   },
   {
    "href": "/blog/erp-localization-suite-architecture-2026",
    "title": "Architecture Lessons from ERP Localization Suite: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/erp-localization-suite-playbook-2026",
    "title": "ERP Localization Suite: Odoo localization & payroll compliance Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "everxnode",
  "name": "EverXNode",
  "tagline": "Marketing site for NFT AI-compute node licenses with Google Sheets–backed whitelist signup.",
  "pills": [
   "Web"
  ],
  "image": "/images/portfolio/everx-node.png",
  "overview": "EverXNode: Marketing site for NFT AI-compute node licenses with Google Sheets–backed whitelist signup. Professional web presence for NFT AI-compute node license marketing.",
  "industry": "Corporate consultancy site",
  "stack": "Next.js, TypeScript, Tailwind CSS, googleapis",
  "servicesLabel": "Web Development",
  "liveUrl": "https://everxnode.com",
  "liveLabel": "everxnode.com",
  "background": [
   "EverXNode markets NFT node licenses for a decentralized AI compute network. Prospects need a clear narrative—token utility, licensing tiers, and how to join the whitelist—before any allocation conversation starts. The goal was a persuasive marketing front end: visitors learn the story, then submit their name, email, and BEP-20 wallet address to join the whitelist.",
   "Tekvers built a Next.js 14 App Router site with React 18, TypeScript, and Tailwind CSS. Home sections cover the hero, token utility, NFT licensing, Basic/Premium/Enterprise tier cards, a whitelist signup modal, and a closing call to action. Supporting pages explain why to join, how it works (whitelist → allocation → activate), whitelisting, contact, and services. Consistent header and footer chrome with scroll-driven purple glow effects give the brand a polished Web3 presentation.",
   "Lead capture is fully operational. The whitelist service validates email format and wallet address shape, rejects duplicate emails or wallets, and appends each signup to Google Sheets with a timestamp, name, email, wallet address, and source. Docker packaging keeps hosting portable across providers."
  ],
  "challenge": [
   "An AI-compute node licensing brand needed a professional marketing site that explained token utility and tiers and captured validated whitelist signups, using a lightweight lead store the team could manage directly."
  ],
  "solution": [
   "EverXNode: Marketing site for NFT AI-compute node licenses with Google Sheets–backed whitelist signup.",
   "Professional web presence for NFT AI-compute node license marketing."
  ],
  "steps": [
   {
    "title": "Narrative and tier presentation",
    "body": "We structured the home page and supporting pages around the buyer journey: what the network is, why join, how allocation works, and what Basic / Premium / Enterprise licensing means visually—so prospects understand the offer before submitting a wallet."
   },
   {
    "title": "Validated whitelist on Google Sheets",
    "body": "A dedicated signup service accepts name, email, and wallet address, enforces format rules, blocks duplicates, and writes to Google Sheets—giving the team an operational lead list they can work from immediately."
   },
   {
    "title": "Portable packaging",
    "body": "Docker and Docker Compose packaging let the marketing site move between hosts without rework."
   }
  ],
  "delivered": [
   "Next.js 14 / React 18 / TypeScript / Tailwind marketing site for EverXNode",
   "Home sections: hero, token utility, NFT licensing, licensing tiers, whitelist modal, CTA",
   "Pages for why-join, how-it-works, whitelisting, contact, and services",
   "Whitelist signup service with email/wallet validation and duplicate detection",
   "Google Sheets lead capture (timestamp, name, email, wallet address, source)",
   "Docker + Docker Compose deployment configuration",
   "Header/footer chrome with scroll-driven brand effects",
   "Maintainable section-based content structure for future narrative updates"
  ],
  "outcomes": [
   "Professional web presence for NFT AI-compute node license marketing",
   "Operational whitelist pipeline straight into Google Sheets",
   "Clear licensing-tier storytelling for Basic, Premium, and Enterprise",
   "Deployment flexibility via Docker Compose"
  ],
  "outcomeNote": "EverXNode can tell its AI-compute licensing story and collect allocation-ready whitelist leads in one place—validated wallets in Sheets and portable hosting that scales with the launch.",
  "tech": [
   "Next.js",
   "TypeScript",
   "Tailwind CSS",
   "googleapis",
   "Docker"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/everxnode-stack-guide",
    "title": "Choosing a Tech Stack for Corporate consultancy site in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/everxnode-checklist-guide",
    "title": "Corporate consultancy site Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/everxnode-buyers-guide-guide",
    "title": "Corporate consultancy site Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/everxnode-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Corporate consultancy site",
    "kind": "Article"
   },
   {
    "href": "/blog/everxnode-roi-2026",
    "title": "ROI of Corporate consultancy site: Outcomes Patterned After EverXNode",
    "kind": "Article"
   },
   {
    "href": "/blog/everxnode-architecture-2026",
    "title": "Architecture Lessons from EverXNode: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/everxnode-playbook-2026",
    "title": "EverXNode: Corporate consultancy site Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "exalted",
  "name": "Exalted",
  "tagline": "Corporate industrial equipment catalog for Exalted Coding & Packing Solutions—products, solutions, and pharma track-and-trace storytelling.",
  "pills": [
   "Web"
  ],
  "image": "/images/portfolio/exaulted.png",
  "overview": "Exalted: Corporate industrial equipment catalog for Exalted Coding & Packing Solutions—products, solutions, and pharma track-and-trace storytelling. Credible industrial B2B web presence for coding and packing equipment.",
  "industry": "Industrial B2B marketing",
  "stack": "Next.js, TypeScript, Tailwind CSS, GSAP",
  "servicesLabel": "Web Development",
  "liveUrl": "https://exalted-lovat.vercel.app",
  "liveLabel": "exalted-lovat.vercel.app",
  "background": [
   "Exalted Coding & Packing Solutions (ECPS) sells and supports industrial coding, inspection, detection, labeling, packaging, check weighing, and pharma serialization equipment in Pakistan—representing principals such as Famjet, NOW Systems, Xavis, and Alphapack, plus IntelliCode / SuperVision / Exalted software. B2B buyers evaluating suppliers need a credible product and solutions catalog that is easy to navigate and easy to maintain.",
   "Tekvers shipped a Next.js 16 / React 19 / TypeScript site with Tailwind CSS 4 and GSAP-assisted UI. Structured, typed content powers roughly 31 product detail pages with category filters (Serialization, Inspection, Detection, Printing, Labelling, Packaging, Weighing), eight solution pages, six industry pages, ten technology pages, sectors, a company and principals narrative, and a pharma track-and-trace story. Shared navigation includes a products mega-menu, mobile nav, brands bar, and footer, with Lahore and Karachi office details and WhatsApp contact.",
   "Inquiries open a pre-filled email to the sales team carrying the product, solution, or industry the visitor was viewing, so every lead arrives with context. The lean, content-driven architecture keeps the catalog fast and low-maintenance."
  ],
  "challenge": [
   "An industrial coding and packing supplier needed a credible multi-section product and solutions website—catalog depth, industry and technology storytelling, and simple inquiry paths—that stays fast and easy to maintain."
  ],
  "solution": [
   "Exalted: Corporate industrial equipment catalog for Exalted Coding & Packing Solutions—products, solutions, and pharma track-and-trace storytelling.",
   "Credible industrial B2B web presence for coding and packing equipment."
  ],
  "steps": [
   {
    "title": "Structured industrial catalog",
    "body": "Products, solutions, industries, technologies, and sectors are managed as typed content so the catalog can grow in depth without the overhead of a CMS."
   },
   {
    "title": "Buyer-oriented information architecture",
    "body": "Homepage and mega-menu navigation surface products, industries, technologies, solutions, principals, and brands—mirroring how plant and packaging buyers actually compare equipment lines."
   },
   {
    "title": "Context-rich inquiry path",
    "body": "Contact links carry the product, solution, or industry the visitor was viewing, so the sales team receives structured intent with every inquiry."
   }
  ],
  "delivered": [
   "Next.js 16 / React 19 / TypeScript / Tailwind 4 corporate site",
   "~31 product detail pages with category filtering and structured specs",
   "Solution pages plus industry and technology indexes",
   "Sectors page and company page with principals narrative",
   "Pharma track-and-trace storytelling and principal brand strip",
   "GSAP-assisted UI polish and responsive mega-menu navigation",
   "Context-aware email inquiries from product, solution, and industry pages",
   "Office and contact sections for Lahore / Karachi and WhatsApp"
  ],
  "outcomes": [
   "Credible industrial B2B web presence for coding and packing equipment",
   "Cross-linked catalog that supports product discovery without CMS lock-in",
   "Pharma serialization narrative alongside hardware lines",
   "Inquiries that arrive with product context for faster sales follow-up"
  ],
  "outcomeNote": "Exalted presents as a serious industrial equipment partner online—deep catalog, clear solutions, and low maintenance—so plant buyers can evaluate lines and open a conversation without friction.",
  "tech": [
   "Next.js",
   "TypeScript",
   "Tailwind CSS",
   "GSAP"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/exalted-checklist-guide",
    "title": "Industrial B2B marketing Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/exalted-buyers-guide-guide",
    "title": "Industrial B2B marketing Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/exalted-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Industrial B2B marketing",
    "kind": "Article"
   },
   {
    "href": "/blog/exalted-roi-2026",
    "title": "ROI of Industrial B2B marketing: Outcomes Patterned After Exalted",
    "kind": "Article"
   },
   {
    "href": "/blog/exalted-architecture-2026",
    "title": "Architecture Lessons from Exalted: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/exalted-playbook-2026",
    "title": "Exalted: Industrial B2B marketing Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "fbr-digital-invoicing",
  "name": "FBR Digital Invoicing",
  "tagline": "Government-compliant digital invoicing integrated with ERP",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/noblepos.png",
  "overview": "FBR Digital Invoicing: Government-compliant digital invoicing integrated with ERP. Clearer buyer language for Pakistan digital invoicing compliance needs.",
  "industry": "Cross-Industry",
  "stack": ".NET Core, React.js, SQL Server, REST APIs",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Pakistan’s Federal Board of Revenue (FBR) digital invoicing requirements push finance teams from spreadsheets and portal-by-portal submission toward systems that generate, validate, and retain invoice records in a controlled way. Cross-industry operators—retail, distribution, manufacturing—feel the pain as volume grows: duplicate entry between ERP and tax portals, delayed validation feedback, and weak audit trails when authorities or auditors ask for history.",
   "Tekvers offers FBR Digital Invoicing as a government-oriented capability that sits alongside ERP finance modules, so invoice generation, status tracking, and compliance monitoring stay connected to day-to-day business transactions rather than living in a separate spreadsheet lane.",
   "The solution targets the core pressures finance teams describe: regulatory compliance, manual invoice submission, tax reporting complexity, and validation delays. Each engagement is scoped around the client’s ERP, invoice volumes, and integration requirements."
  ],
  "challenge": [
   "Cross-industry finance teams face regulatory pressure to move from manual invoice submission and fragmented tax reporting toward digital invoicing that stays aligned with ERP transactions—with clear, durable audit history."
  ],
  "solution": [
   "FBR Digital Invoicing: Government-compliant digital invoicing integrated with ERP.",
   "Clearer buyer language for Pakistan digital invoicing compliance needs."
  ],
  "steps": [
   {
    "title": "Compliance problem framing",
    "body": "We mapped the buyer pain—manual submission, validation delays, reporting complexity—and designed the offering to serve retail, distribution, and manufacturing alike."
   },
   {
    "title": "ERP-connected capability design",
    "body": "Invoice workflows are tied to finance and ERP contexts so organizations eliminate duplicate entry between operational billing and tax reporting."
   },
   {
    "title": "Integration-ready delivery",
    "body": "Each implementation includes tax-authority integration, acceptance testing against authority environments, and ERP field mapping before go-live."
   }
  ],
  "delivered": [
   "FBR-oriented digital invoicing product definition",
   "Problem and challenge framing for regulatory and manual-submission pain",
   "Digital invoice generation and status tracking capabilities",
   "Tax compliance monitoring for finance stakeholders",
   "Audit trail and ERP finance-module alignment",
   "Delivery stack: .NET Core, React, SQL Server, REST",
   "Cross-industry packaging for retail, distribution, and manufacturing buyers",
   "Guidance on keeping invoice flows free of duplicate data entry with ERP"
  ],
  "outcomes": [
   "Clearer buyer language for Pakistan digital invoicing compliance needs",
   "An offering that pairs invoicing compliance with ERP transformation",
   "Well-defined integration acceptance criteria for each implementation",
   "Foundation for audit-ready, ERP-aligned invoice records"
  ],
  "outcomeNote": "Tekvers can address FBR digital invoicing in the same conversation as ERP finance—helping operators reduce manual submission, speed up validation, and keep a reliable audit trail as volumes grow.",
  "tech": [
   ".NET Core",
   "React.js",
   "SQL Server",
   "REST APIs"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/fbr-digital-invoicing-stack-guide",
    "title": "Choosing a Tech Stack for Cross-Industry in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/fbr-digital-invoicing-checklist-guide",
    "title": "Cross-Industry Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/fbr-digital-invoicing-buyers-guide-guide",
    "title": "Cross-Industry Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/fbr-digital-invoicing-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Cross-Industry",
    "kind": "Article"
   },
   {
    "href": "/blog/fbr-digital-invoicing-roi-2026",
    "title": "ROI of Cross-Industry: Outcomes Patterned After FBR Digital Invoicing",
    "kind": "Article"
   },
   {
    "href": "/blog/fbr-digital-invoicing-architecture-2026",
    "title": "Architecture Lessons from FBR Digital Invoicing: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/fbr-digital-invoicing-playbook-2026",
    "title": "FBR Digital Invoicing: Cross-Industry Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "fertilizer-agrochemicals-erp",
  "name": "Fertilizer & Agrochemicals ERP",
  "tagline": "ERP for fertilizer, pesticide, and agrochemical formulation and distribution",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/fertilizer-agrochemical.jpeg",
  "overview": "Fertilizer & Agrochemicals ERP: ERP for fertilizer, pesticide, and agrochemical formulation and distribution. Clear industry solution for agrochemical ERP buyers evaluating Tekvers.",
  "industry": "Fertilizers & Agrochemicals",
  "stack": "React.js, .NET Core, SQL Server, Flutter",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Fertilizer and agrochemical manufacturers operate process-style production: nutrient formulas and compositions, batch runs, quality gates, seasonal demand spikes, and dealer/distributor networks that absorb inventory ahead of planting windows. Spreadsheet planning and siloed warehouse and sales tools break under that combination—especially when leadership needs one view of batch status, dealer orders, and stock positions.",
   "Tekvers offers Fertilizer & Agrochemicals ERP as part of its industry ERP family alongside cosmetics, pharma, textile, and other process-manufacturing solutions. It covers formulation control, batch production, quality assurance, dealer networks, inventory and warehousing, sales performance monitoring, and executive dashboards.",
   "The solution is delivered on React, .NET Core, SQL Server, Flutter, Power BI, and REST APIs, and each implementation is tailored to the plant’s formulas, production flow, and distribution model."
  ],
  "challenge": [
   "Fertilizer, pesticide, and agrochemical manufacturers struggle with formula/nutrient control, seasonal planning, batch quality, and dealer-network inventory when operations run on disconnected spreadsheets and generic tools that ignore process-manufacturing realities."
  ],
  "solution": [
   "Fertilizer & Agrochemicals ERP: ERP for fertilizer, pesticide, and agrochemical formulation and distribution.",
   "Clear industry solution for agrochemical ERP buyers evaluating Tekvers."
  ],
  "steps": [
   {
    "title": "Industry challenge mapping",
    "body": "We built around the real operating pressures: composition management, seasonal demand, production planning complexity, dealer networks, and compliance-oriented QA—so the solution speaks the plant’s language."
   },
   {
    "title": "Process-manufacturing module design",
    "body": "Capabilities flow as formulation → batch → QA → warehouse → dealer sales → dashboards, mirroring how process manufacturers run their operations end to end."
   },
   {
    "title": "Tailored implementation",
    "body": "Field apps for dealers and sales teams, Power BI analytics, and nutrient composition management are configured to each manufacturer’s products and processes during rollout."
   }
  ],
  "delivered": [
   "Industry ERP for fertilizer / pesticide / agrochemical manufacturers",
   "Formulation and nutrient composition control",
   "Batch processing and production planning",
   "Quality assurance management",
   "Dealer and distributor management",
   "Inventory and warehouse management",
   "Sales performance monitoring and executive dashboards",
   "Delivery stack: React, .NET Core, SQL Server, Flutter, Power BI, REST"
  ],
  "outcomes": [
   "Clear industry solution for agrochemical ERP buyers evaluating Tekvers",
   "Module vocabulary that matches process-manufacturing operations",
   "One view across formulas, batches, dealers, and stock",
   "Alignment with Tekvers’ broader process-manufacturing ERP family"
  ],
  "outcomeNote": "Fertilizer and agrochemical operators get a coherent ERP—formulas, batches, dealers, and inventory in one system—so seasonal planning and dealer supply stop depending on disconnected spreadsheets.",
  "tech": [
   "React.js",
   ".NET Core",
   "SQL Server",
   "Flutter",
   "Power BI",
   "REST APIs"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/fertilizer-agrochemicals-erp-stack-guide",
    "title": "Choosing a Tech Stack for Fertilizers & Agrochemicals in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/fertilizer-agrochemicals-erp-checklist-guide",
    "title": "Fertilizers & Agrochemicals Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/fertilizer-agrochemicals-erp-buyers-guide-guide",
    "title": "Fertilizers & Agrochemicals Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/fertilizer-agrochemicals-erp-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Fertilizers & Agrochemicals",
    "kind": "Article"
   },
   {
    "href": "/blog/fertilizer-agrochemicals-erp-roi-2026",
    "title": "ROI of Fertilizers & Agrochemicals: Outcomes Patterned After Fertilizer & Agrochemicals ERP",
    "kind": "Article"
   },
   {
    "href": "/blog/fertilizer-agrochemicals-erp-architecture-2026",
    "title": "Architecture Lessons from Fertilizer & Agrochemicals ERP: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/fertilizer-agrochemicals-erp-playbook-2026",
    "title": "Fertilizer & Agrochemicals ERP: Fertilizers & Agrochemicals Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "finance",
  "name": "Finance",
  "tagline": "Finance that links to sales and procurement — not a monolith.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/erp-saas-solution.jpeg",
  "overview": "Controllers and accountants need a proper general ledger — chart of accounts, journal entries, AR and AP, payment application, and bank reconciliation — without buying an ERP that forces CRM and inventory on day one. Finance is rebuilt as an independently entitleable NestJS + Next.js product with its own API, portal, billing SKU, and schema prefix fin_. It covers currencies through bank accounts with service links to CRM, POS, and procurement for document-driven posting workflows — each module keeping its own data boundary.",
  "industry": "Accounting & Financial Operations",
  "stack": "NestJS API, Next.js portal, TypeScript contracts, PostgreSQL / Supabase (fin_* schema)",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Finance serves accounting & financial operations organizations that need integrated operations—not disconnected spreadsheets and siloed departments. Controllers and accountants need a proper general ledger — chart of accounts, journal entries, AR and AP, payment application, and bank reconciliation — without buying an ERP that forces CRM and inventory on day one. Finance is rebuilt as an independently entitleable NestJS + Next.js product with its own API, portal, billing SKU, and schema prefix fin_. It covers currencies through bank accounts with service links to CRM, POS, and procurement for document-driven posting workflows — each module keeping its own data boundary."
  ],
  "challenge": [
   "Chart of accounts, journals, and trial balance live in Excel — month-end close is a fire drill Sales orders in CRM and purchase invoices in procurement do not flow to the ledger Exchange rates and currency codes are manual lookups instead of system-managed Applying customer payments to open invoices requires cross-referencing three screens Finance was bundled into a CRM you did not want — you need GL and AR/AP, not a full suite rewrite"
  ],
  "solution": [
   "Controllers and accountants need a proper general ledger — chart of accounts, journal entries, AR and AP, payment application, and bank reconciliation — without buying an ERP that forces CRM and inventory on day one.",
   "Finance is rebuilt as an independently entitleable NestJS + Next.js product with its own API, portal, billing SKU, and schema prefix fin_. It covers currencies through bank accounts with service links to CRM, POS, and procurement for document-driven posting workflows — each module keeping its own data boundary."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "We documented current accounting & financial operations workflows, data sources, and approval paths—then defined module scope and success metrics for Finance."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of Finance capabilities with master data migration, user training, and UAT cycles aligned to operational calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare support, executive dashboards, and a backlog for automation, mobile extensions, and analytics."
   }
  ],
  "delivered": [
   "Currencies and chart of accounts — codes, exchange rates, hierarchical COA",
   "Journal entries — draft and post with line-level debits and credits and audit trail",
   "Accounts receivable — AR invoices with payment terms; link intent from CRM sales orders",
   "Accounts payable — AP bills from vendors; link intent from procurement purchase invoices",
   "Payments and banks — record payments, apply to open invoices/bills, bank account management",
   "Service links and webhooks — Platform link-activated events for cross-product posting"
  ],
  "outcomes": [
   "Structured COA through GL — not spreadsheets and fire-drill month-end closes",
   "AR and AP in one finance product with payment application workflows",
   "Multi-currency support with system-managed exchange rates",
   "Linked posting intent from CRM sales orders and procurement invoices when siblings are entitled",
   "Standalone runnable — manual journals, AR, AP, and banks without CRM on day one",
   "Zero shared ledger database with CRM, POS, or procurement — webhooks and service links only"
  ],
  "outcomeNote": "Finance gives accounting & financial operations teams a single operating system for the workflows that matter—visibility for leadership, structure for operators, and a foundation for the next phase of growth.",
  "tech": [
   "NestJS API",
   "Next.js portal",
   "TypeScript contracts",
   "PostgreSQL / Supabase (fin_* schema)",
   "JSON file store (local dev)",
   "Platform service links",
   "Cross-product webhooks"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/finance-buyers-guide",
    "title": "Finance Buyer's Guide: COA, Journals, AR/AP & Suite Posting Integrations",
    "kind": "Guide"
   },
   {
    "href": "/guides/hrm-buyers-guide",
    "title": "HRM Buyer's Guide: Employees, Leave, Payroll & Suite Interop",
    "kind": "Guide"
   }
  ]
 },
 {
  "slug": "fleet-invoicing-platform",
  "name": "Fleet Invoicing Platform",
  "tagline": "Private-hire fleet ops web app—bookings, driver compliance, weekly PDF pay sheets, and driver portal.",
  "pills": [
   "Software",
   "AI"
  ],
  "image": "/images/portfolio/freight-logistics.png",
  "overview": "Tekvers delivered a NestJS/MongoDB API and Next.js admin and driver portals with booking management, a job status workflow, driver compliance documents, a weekly overview, PDF pay statements, and secure document uploads.",
  "industry": "Transport billing",
  "stack": "NestJS, Next.js, TypeScript, MongoDB",
  "servicesLabel": "Software Development, Business Process Automation",
  "background": [
   "Private-hire and taxi fleets live on booking truth: booking references, pickup or flight-landing jobs, driver assignment, and status through to completion. Finance and ops still lose hours when trip sheets, chat confirmations, and pay calculations live in different places. Drivers need a portal for jobs and onboarding; admins need compliance documents and weekly statements in one place.",
   "Tekvers built a fleet operations platform with a NestJS 11 + MongoDB API and a Next.js 15 / React 19 / Tailwind 4 web app serving both admin and driver experiences. Driver compliance documents are uploaded through a dedicated file service and linked directly to each driver’s record.",
   "The platform focuses on fleet jobs and weekly statements. Pay sheets are generated instantly as PDFs in the browser with jsPDF, and activity logging records user actions for admin review and accountability."
  ],
  "challenge": [
   "Taxi and private-hire operators needed bookings, driver assignment, compliance documents, and weekly pay visibility in one system—so ops and finance stop reconstructing trips from sheets and chat."
  ],
  "solution": [
   "Tekvers delivered a NestJS/MongoDB API and Next.js admin and driver portals with booking management, a job status workflow, driver compliance documents, a weekly overview, PDF pay statements, and secure document uploads."
  ],
  "steps": [
   {
    "title": "Booking and job domain model",
    "body": "Bookings carry unique references, pickup/dropoff, flight details, fares, and driver pay. Jobs advance from unassigned → assigned → accepted → en route → completed, with admin filters and a dedicated \"my jobs\" view for drivers."
   },
   {
    "title": "Driver compliance and onboarding",
    "body": "Admins manage driver profiles, UK licensing and compliance details, and a document checklist with uploaded files. New drivers complete a guided onboarding—password change and profile completion—before accessing the full portal."
   },
   {
    "title": "Weekly statements built from operations",
    "body": "Weekly overview reporting plus instant PDF generation give finance pay sheets quickly, while activity logs provide accountability—keeping the focus on fleet operations."
   }
  ],
  "delivered": [
   "NestJS 11 API with MongoDB and JWT authentication",
   "Next.js 15 admin dashboard (bookings, drivers, weekly tools)",
   "Driver portal for jobs, profile, and onboarding",
   "Booking management, bulk updates, and driver assignment flows",
   "Job status workflow through completion",
   "Driver compliance document checklist with file uploads",
   "Weekly overview and PDF pay-sheet download",
   "Activity logging for user actions",
   "Secure document upload integration"
  ],
  "outcomes": [
   "Faster turnaround from completed jobs to weekly pay visibility",
   "Clearer handoff between ops assignment and driver execution",
   "Compliance documents attached to driver records instead of email threads",
   "Focused fleet operations tool for bookings, drivers, and statements"
  ],
  "outcomeNote": "Fleet staff run bookings and drivers from one web platform while finance pulls weekly PDFs straight from operational data—pay conversations start from completed jobs, not reconstructed memory.",
  "tech": [
   "NestJS",
   "Next.js",
   "TypeScript",
   "MongoDB",
   "JWT",
   "jsPDF"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/business-process-automation",
    "label": "Business Process Automation"
   }
  ],
  "reading": [
   {
    "href": "/guides/fleet-invoicing-platform-checklist-guide",
    "title": "Transport billing Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/fleet-invoicing-platform-buyers-guide-guide",
    "title": "Transport billing Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/fleet-invoicing-platform-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Transport billing",
    "kind": "Article"
   },
   {
    "href": "/blog/fleet-invoicing-platform-roi-2026",
    "title": "ROI of Transport billing: Outcomes Patterned After Fleet Invoicing Platform",
    "kind": "Article"
   },
   {
    "href": "/blog/fleet-invoicing-platform-architecture-2026",
    "title": "Architecture Lessons from Fleet Invoicing Platform: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/fleet-invoicing-platform-playbook-2026",
    "title": "Fleet Invoicing Platform: Transport billing Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "freights-logistic",
  "name": "Freights Logistic",
  "tagline": "Secure dispatching marketing site with rate-limited Nodemailer contact for a US truck dispatching brand.",
  "pills": [
   "Web",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/freight-logistics.png",
  "overview": "Freights Logistic: Secure dispatching marketing site with rate-limited Nodemailer contact for a US truck dispatching brand. Professional dispatching brand presence for inbound freight inquiries.",
  "industry": "Truck dispatching website",
  "stack": "Next.js, TypeScript, Tailwind CSS, Nodemailer",
  "servicesLabel": "Web Development, Cybersecurity",
  "liveUrl": "https://freightslogistics.com",
  "liveLabel": "freightslogistics.com",
  "background": [
   "Freight Logistic LLC markets US truck dispatching and road freight services to owner-operators and small fleets. The business needs online credibility—services, pricing tiers, compliance storytelling, carrier onboarding—and a reliable inquiry channel. A naive contact form would invite spam and put mail credentials at risk.",
   "Tekvers built a Next.js 15 App Router marketing site (React 19, TypeScript, Tailwind CSS 4) with multi-page brand content: home, eight service detail pages, about, carriers, compliance, pricing, testimonials, FAQ, contact, and privacy. Interactive UI includes flip service cards, a testimonial carousel, an FAQ accordion, scroll animations, and floating call/email actions, with Miami, Florida office details.",
   "The site’s contact pipeline runs entirely on the server: inquiries are validated, sanitized, and emailed straight to the sales inbox, making the site an effective lead-generation engine for the dispatching business."
  ],
  "challenge": [
   "A truck dispatching brand needed a professional multi-page marketing presence and a hardened, spam-resistant contact pipeline that keeps mail credentials secure."
  ],
  "solution": [
   "Freights Logistic: Secure dispatching marketing site with rate-limited Nodemailer contact for a US truck dispatching brand.",
   "Professional dispatching brand presence for inbound freight inquiries."
  ],
  "steps": [
   {
    "title": "Credibility-first site structure",
    "body": "We scoped pages around how shippers and carriers evaluate dispatch partners: services, how it works, pricing tiers, FMCSA-oriented compliance, carrier onboarding, testimonials, and FAQ—then concentrated engineering on the contact path that generates leads."
   },
   {
    "title": "Hardened server-side contact",
    "body": "The server validates required fields, sanitizes input, verifies the mail connection, and sends formatted messages to the sales inbox with reply-to set to the submitter—so credentials never reach the browser."
   },
   {
    "title": "Built-in abuse controls",
    "body": "Per-IP rate limiting (5 requests per 15 minutes) blocks spam bursts on the contact form, protecting the inbox without adding infrastructure."
   }
  ],
  "delivered": [
   "Next.js 15 / React 19 / TypeScript / Tailwind 4 marketing site",
   "Multi-page IA: home, 8 service details, about, carriers, compliance, pricing, testimonials, FAQ, contact, privacy",
   "Interactive UI: flip cards, carousel, accordion, scroll animations, floating contact actions",
   "Server-side Nodemailer contact pipeline",
   "Input sanitization and length validation on lead fields",
   "IP-based rate limiting (5 requests / 15 minutes)",
   "SEO metadata (Open Graph / Twitter) and responsive navigation",
   "Operational guidance for mail configuration and scaling"
  ],
  "outcomes": [
   "Professional dispatching brand presence for inbound freight inquiries",
   "Spam pressure reduced via per-IP rate limits on the contact form",
   "Mail credentials kept secure on the server",
   "Focused lead-generation site that delivers inquiries straight to sales"
  ],
  "outcomeNote": "Freight Logistic publishes a credible dispatching site and collects real inquiries by email—without turning the contact form into an open spam funnel.",
  "tech": [
   "Next.js",
   "TypeScript",
   "Tailwind CSS",
   "Nodemailer"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/cybersecurity",
    "label": "Cybersecurity"
   }
  ],
  "reading": [
   {
    "href": "/guides/freights-logistic-stack-guide",
    "title": "Choosing a Tech Stack for Truck dispatching website in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/freights-logistic-checklist-guide",
    "title": "Truck dispatching website Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/freights-logistic-buyers-guide-guide",
    "title": "Truck dispatching website Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/freights-logistic-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Truck dispatching website",
    "kind": "Article"
   },
   {
    "href": "/blog/freights-logistic-roi-2026",
    "title": "ROI of Truck dispatching website: Outcomes Patterned After Freights Logistic",
    "kind": "Article"
   },
   {
    "href": "/blog/freights-logistic-architecture-2026",
    "title": "Architecture Lessons from Freights Logistic: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/freights-logistic-playbook-2026",
    "title": "Freights Logistic: Truck dispatching website Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "fuel-retail-operations",
  "name": "Fuel Retail Operations Platform",
  "tagline": "Multi-tenant petrol station SaaS—station and admin portals with Hono CQRS APIs on Supabase.",
  "pills": [
   "Software",
   "ERP",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/industial-iot-property.jpeg",
  "overview": "Fuel Retail Operations Platform: Multi-tenant petrol station SaaS—station and admin portals with Hono CQRS APIs on Supabase. Clear separation of station operations vs platform administration.",
  "industry": "Energy retail SaaS",
  "stack": "Next.js, Hono, Supabase, TypeScript",
  "servicesLabel": "Software Development, ERP & Digital Transformation, Cloud & DevOps",
  "background": [
   "Pakistani petrol stations need more than spreadsheets for pumps, nozzles, attendant shifts, sales, cash reconciliation, tank dips, and vehicle credit accounts. Station staff and platform operators need different tools on one coherent tenant model—attendants capture sales under pressure, managers reconcile, owners review trends, and platform admins manage tenants and roles.",
   "Tekvers built Petrol Pump Manager as a multi-tenant platform: a Next.js 15 station PWA and a separate admin portal, paired Hono CQRS APIs, and Supabase Auth with Postgres row-level security. Station users are scoped to their tenant with attendant, manager, and owner roles, while platform operators work across tenants from the admin plane. Fuel types include petrol, hi-octane, diesel, and CNG.",
   "Offline-capable flows matter on the forecourt: shift starts, shift closes, and sales are queued locally and replayed when connectivity returns. Google Cloud Vision assists with meter reading OCR, WhatsApp alerts notify owners when shifts close, PDFKit produces shift reports, and Recharts powers sales trend views."
  ],
  "challenge": [
   "Multi-site fuel retailers needed tenant-isolated station operations—shifts, nozzle sales, reconciliation, inventory dips, and credit accounts—plus a separate platform admin plane, without forcing one bloated UI on every role."
  ],
  "solution": [
   "Fuel Retail Operations Platform: Multi-tenant petrol station SaaS—station and admin portals with Hono CQRS APIs on Supabase.",
   "Clear separation of station operations vs platform administration."
  ],
  "steps": [
   {
    "title": "Command/query separation",
    "body": "CQRS command and query handlers keep station writes (start/close shift, create sale) auditable while reconciliation reads stay focused—domain services compute cash and liter variance against tolerances."
   },
   {
    "title": "Dual portals on shared tenancy",
    "body": "The station app focuses on pumps, shifts, transactions, credit, dips, and reports; the admin portal manages tenants, user roles, and network-wide stats—with row-level security isolating each station’s data."
   },
   {
    "title": "Forecourt resilience and smart integrations",
    "body": "A PWA with an offline queue covers core shift and sales capture, while Vision OCR and WhatsApp alerts add meter assistance and closed-shift notifications."
   }
  ],
  "delivered": [
   "Station Next.js PWA portal (owner / manager / attendant)",
   "Platform admin Next.js portal",
   "Hono CQRS station API and admin API",
   "Supabase Auth, Postgres schema, migrations, and row-level security",
   "Pump/nozzle configuration and meter update flows",
   "Shift start/close with cash reconciliation and variance flags",
   "Sales transactions (cash / card / credit) scoped to open shifts",
   "Vehicle credit accounts with charge/payment ledger entries",
   "Tank inventory dip workflows and sales reporting charts",
   "Google Vision OCR and WhatsApp shift-closed alerts",
   "PDFKit shift reporting and offline sync queue"
  ],
  "outcomes": [
   "Clear separation of station operations vs platform administration",
   "Auditable shift and sales commands with tenant isolation",
   "Offline-capable capture for core forecourt operations",
   "Multi-site foundation for retail fuel networks in Pakistan"
  ],
  "outcomeNote": "Attendants run shifts from a purpose-built PWA while owners and platform operators see the whole network—reconciliation and credit no longer live in notebooks, and the platform scales as new stations join.",
  "tech": [
   "Next.js",
   "Hono",
   "Supabase",
   "TypeScript",
   "Google Cloud Vision",
   "WhatsApp"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   }
  ],
  "reading": [
   {
    "href": "/guides/fuel-retail-operations-stack-guide",
    "title": "Choosing a Tech Stack for Energy retail SaaS in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/fuel-retail-operations-checklist-guide",
    "title": "Energy retail SaaS Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/fuel-retail-operations-buyers-guide-guide",
    "title": "Energy retail SaaS Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/fuel-retail-operations-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Energy retail SaaS",
    "kind": "Article"
   },
   {
    "href": "/blog/fuel-retail-operations-roi-2026",
    "title": "ROI of Energy retail SaaS: Outcomes Patterned After Fuel Retail Operations Platform",
    "kind": "Article"
   },
   {
    "href": "/blog/fuel-retail-operations-architecture-2026",
    "title": "Architecture Lessons from Fuel Retail Operations Platform: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/fuel-retail-operations-playbook-2026",
    "title": "Fuel Retail Operations Platform: Energy retail SaaS Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "gt-estate",
  "name": "GT Estate",
  "tagline": "Three-tier real estate platform—animated Next.js marketing site, React admin, and Express/MongoDB API without CMS lock-in.",
  "pills": [
   "Web",
   "UI/UX",
   "Software"
  ],
  "image": "/images/portfolio/gt-estate.jpeg",
  "overview": "GT Estate: Three-tier real estate platform—animated Next.js marketing site, React admin, and Express/MongoDB API without CMS lock-in. Premium branded real estate presence aligned with developer positioning.",
  "industry": "Real estate 3-tier platform",
  "stack": "Next.js, Express, MongoDB, GSAP",
  "servicesLabel": "Software Development, Web Development, UI/UX Design",
  "liveUrl": "https://gtestates.com.pk",
  "liveLabel": "gtestates.com.pk",
  "background": [
   "Property developers often choose heavy CMS platforms that look polished at launch but trap teams in templates and plugin debt. GT Estates (gtestates.com.pk) needed a premium public presence for its projects and gallery plus internal tools to manage listings, inquiries, and careers.",
   "Tekvers delivered a three-tier platform: an animated Next.js marketing website (Tailwind, Framer Motion, GSAP, Lenis, Swiper), a Next.js 14 staff dashboard (React Query, Recharts, react-hook-form, TanStack Table), and an Express/MongoDB REST API with secure staff authentication, media uploads, and email alerts for new inquiries. The data model covers properties, gallery items, inquiries, career applications, and users.",
   "The public site showcases properties and the published gallery, and visitors can submit inquiries or apply for jobs with a CV upload. Staff manage everything from the dashboard, with each layer independently deployable."
  ],
  "challenge": [
   "A property developer needed an impressive public site plus backend tools to manage listings, gallery, inquiries, and careers—without third-party CMS lock-in."
  ],
  "solution": [
   "GT Estate: Three-tier real estate platform—animated Next.js marketing site, React admin, and Express/MongoDB API without CMS lock-in.",
   "Premium branded real estate presence aligned with developer positioning."
  ],
  "steps": [
   {
    "title": "Brand-led marketing experience",
    "body": "Public pages for the brand, projects, gallery, team, careers, and contact use GSAP and Lenis hero treatments and Framer Motion polish so developments feel premium—not like a stock real-estate theme."
   },
   {
    "title": "Self-owned content pipeline",
    "body": "Staff manage properties and gallery items, view overview charts, and upload media from the dashboard—replacing CMS plugins with a catalog they fully control."
   },
   {
    "title": "API-backed three-tier delivery",
    "body": "A single REST API serves both the marketing site and the dashboard, with secure authentication, media handling, and inquiry email notifications keeping marketing and operations in sync."
   }
  ],
  "delivered": [
   "Animated Next.js marketing site for gtestates.com.pk",
   "Next.js admin dashboard for properties, gallery, and overview charts",
   "Express REST API on MongoDB (properties, gallery, inquiries, careers, users)",
   "Secure staff login for dashboard access",
   "Public inquiry submission with email notification",
   "Career application flow with CV upload",
   "Media upload workflow for property and gallery images",
   "Responsive property and gallery showcase experiences",
   "Swagger API documentation for development"
  ],
  "outcomes": [
   "Premium branded real estate presence aligned with developer positioning",
   "Self-managed catalog and gallery without third-party CMS lock-in",
   "Clear separation of marketing, operations, and API concerns",
   "Faster listing updates without waiting on agency CMS tickets"
  ],
  "outcomeNote": "GT Estate presents its developments with agency-grade motion while staff update listings in-house—Tekvers delivered a durable three-tier platform the brand owns end to end.",
  "tech": [
   "Next.js",
   "Express",
   "MongoDB",
   "GSAP",
   "Framer Motion"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/gt-estate-checklist-guide",
    "title": "Real estate 3-tier platform Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/gt-estate-buyers-guide-guide",
    "title": "Real estate 3-tier platform Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/gt-estate-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Real estate 3-tier platform",
    "kind": "Article"
   },
   {
    "href": "/blog/gt-estate-roi-2026",
    "title": "ROI of Real estate 3-tier platform: Outcomes Patterned After GT Estate",
    "kind": "Article"
   },
   {
    "href": "/blog/gt-estate-architecture-2026",
    "title": "Architecture Lessons from GT Estate: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/gt-estate-playbook-2026",
    "title": "GT Estate: Real estate 3-tier platform Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "hb-sub-noor",
  "name": "HB Sub Noor",
  "tagline": "SEO-correct corporate site with www canonical redirects and motion-led brand presentation.",
  "pills": [
   "Web",
   "UI/UX",
   "Marketing"
  ],
  "image": "/images/portfolio/hbsubnoor.png",
  "overview": "HB Sub Noor: SEO-correct corporate site with www canonical redirects and motion-led brand presentation. SEO-correct corporate site with professional animations and branding.",
  "industry": "Corporate business website",
  "stack": "Next.js, Framer Motion, GSAP, Tailwind CSS",
  "servicesLabel": "Web Development, Digital Marketing, UI/UX Design",
  "liveUrl": "https://hbsubnoor.com",
  "liveLabel": "hbsubnoor.com",
  "background": [
   "HB Sub Noor Industries is a Lahore manufacturer and supplier of PP/PET packaging straps and strapping machinery. The brand needed a modern corporate site that looked intentional—product detail pages, a company and services narrative, and an educational blog—while consolidating SEO equity on a single canonical domain.",
   "Tekvers built a Next.js 16 / React 19 site with TypeScript, Tailwind, Framer Motion, GSAP, Lucide, and react-markdown. The product catalog covers four strap variants and two machines on dedicated pages, and a 26-article blog educates buyers. SEO foundations include an XML sitemap, robots rules, a web manifest, Open Graph and Twitter images, product structured data, and permanent redirects that consolidate traffic on the www domain. An llms.txt endpoint helps AI crawlers understand the site.",
   "Content is managed as fast, static pages with no database overhead, and a contact section connects buyers directly with the sales team. Motion effects—Framer Motion, GSAP, scroll animations, and a branded preloader—add presence on top of solid SEO fundamentals."
  ],
  "challenge": [
   "A packaging-strap manufacturer needed professional product and corporate presentation with correct canonical URLs and modern motion—consolidating crawl equity on one domain without overbuilding a CMS."
  ],
  "solution": [
   "HB Sub Noor: SEO-correct corporate site with www canonical redirects and motion-led brand presentation.",
   "SEO-correct corporate site with professional animations and branding."
  ],
  "steps": [
   {
    "title": "Canonical and redirect strategy",
    "body": "Permanent 301 redirects move non-www traffic to www and consolidate legacy URLs, while canonical metadata points every page at the www domain so ranking signals concentrate on one host."
   },
   {
    "title": "Product and education IA",
    "body": "A product hub with six detail pages, company/about/services/contact pages, and a markdown-rendered blog give Pakistani buyers both commercial and educational paths."
   },
   {
    "title": "Motion on SEO foundations",
    "body": "Framer Motion and GSAP sequences reinforce brand hierarchy while the sitemap, robots rules, social images, product structured data, and llms.txt keep discoverability first-class."
   }
  ],
  "delivered": [
   "Next.js 16 corporate site for hbsubnoor.com / www.hbsubnoor.com",
   "Product catalog (strap variants + machines) with detail pages",
   "26-article blog with react-markdown rendering",
   "301 redirects consolidating non-www → www",
   "Sitemap, robots, manifest, and Open Graph/Twitter images",
   "Product structured data and contextual related links",
   "Framer Motion / GSAP / scroll-animation presentation",
   "llms.txt endpoint for AI crawlers",
   "Contact section with direct email to the sales team"
  ],
  "outcomes": [
   "SEO-correct corporate site with professional animations and branding",
   "Consolidated canonical host via non-www → www redirects",
   "Educational blog content supporting product discovery",
   "Stronger first impression for partners and industrial buyers"
  ],
  "outcomeNote": "HB Sub Noor’s site combines motion-led industrial branding with critical SEO details—one canonical host, clean redirects, product depth, and a presence that matches a Lahore packaging manufacturer’s seriousness.",
  "tech": [
   "Next.js",
   "Framer Motion",
   "GSAP",
   "Tailwind CSS"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/digital-marketing",
    "label": "Digital Marketing"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/hb-sub-noor-stack-guide",
    "title": "Choosing a Tech Stack for Corporate business website in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/hb-sub-noor-checklist-guide",
    "title": "Corporate business website Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/hb-sub-noor-buyers-guide-guide",
    "title": "Corporate business website Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/hb-sub-noor-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Corporate business website",
    "kind": "Article"
   },
   {
    "href": "/blog/hb-sub-noor-roi-2026",
    "title": "ROI of Corporate business website: Outcomes Patterned After HB Sub Noor",
    "kind": "Article"
   },
   {
    "href": "/blog/hb-sub-noor-architecture-2026",
    "title": "Architecture Lessons from HB Sub Noor: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/hb-sub-noor-playbook-2026",
    "title": "HB Sub Noor: Corporate business website Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "hospitality-pos",
  "name": "Hospitality POS",
  "tagline": "Multi-tenant restaurant POS—NestJS/MongoDB API and React dashboard for products, orders, inventory, and cash sales.",
  "pills": [
   "UI/UX",
   "Software",
   "ERP"
  ],
  "image": "/images/portfolio/noblepos.png",
  "overview": "Tekvers delivered a multi-tenant NestJS/MongoDB API and React dashboard for product catalog, inventory items, POS order creation, team management, and daily sales reporting—with secure tenant isolation across every record.",
  "industry": "Restaurant point of sale",
  "stack": "NestJS, React, TypeScript, MongoDB",
  "servicesLabel": "ERP & Digital Transformation, Software Development, UI/UX Design",
  "background": [
   "Restaurant operators need order taking, catalog control, inventory awareness, and daily sales visibility that match hospitality pace—not a generic retail checkout adapted with workarounds. Multi-location or multi-brand groups also need tenant isolation so one restaurant’s tickets never mix with another’s.",
   "Tekvers built a multi-tenant web POS for restaurants: a NestJS 11 and MongoDB API paired with a fast Vite / React 19 dashboard. When a restaurant signs up, its first user becomes the owner and administrator of a dedicated tenant, and every login is scoped to that restaurant. Operators manage products and inventory, ring up orders from the POS screen, see their team, and pull a daily sales report.",
   "The first release focuses on what matters most on the floor: fast cash sales, a clean catalog, and a reliable end-of-day picture, with a modular structure ready for purchasing, kitchen, and table-management modules as the business grows."
  ],
  "challenge": [
   "Restaurant teams were slowed by generic POS flows and fragmented tools that did not isolate tenants or give managers a simple daily sales closeout from the same system that takes orders."
  ],
  "solution": [
   "Tekvers delivered a multi-tenant NestJS/MongoDB API and React dashboard for product catalog, inventory items, POS order creation, team management, and daily sales reporting—with secure tenant isolation across every record."
  ],
  "steps": [
   {
    "title": "Tenant-first SaaS shape",
    "body": "Sign-up creates a restaurant tenant with its own owner account, and every catalog item, order, and inventory record is isolated per restaurant—so the platform can serve many venues safely."
   },
   {
    "title": "Floor-oriented order capture",
    "body": "A dedicated POS flow creates orders straight from the product catalog, so staff can sell quickly from a web dashboard rather than juggling spreadsheets between shifts."
   },
   {
    "title": "Manager closeout essentials",
    "body": "Daily sales reporting and inventory management give managers clear end-of-day visibility, keeping the first release focused on sell-side operations."
   }
  ],
  "delivered": [
   "NestJS multi-tenant restaurant POS API",
   "Vite/React dashboard application",
   "Secure sign-in scoped to each restaurant",
   "Automatic tenant creation on first sign-up",
   "Product catalog management per restaurant",
   "Inventory item management",
   "Order history and POS checkout",
   "Daily sales report",
   "Team member listing per restaurant",
   "MongoDB data model with tenant isolation"
  ],
  "outcomes": [
   "Faster ticket handling from a dedicated restaurant POS screen",
   "Tenant-isolated catalogs and orders for a multi-restaurant SaaS model",
   "Clearer daily sales visibility for managers",
   "A modular foundation ready for purchasing and role-based workflows"
  ],
  "outcomeNote": "Service staff spend less time fighting generic tills and more time turning tables—orders and inventory live in one tenant-aware platform, with a clear path to add kitchen and purchasing modules later.",
  "tech": [
   "NestJS",
   "React",
   "TypeScript",
   "MongoDB",
   "Vite",
   "JWT"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/hospitality-pos-stack-guide",
    "title": "Choosing a Tech Stack for Restaurant point of sale in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/hospitality-pos-checklist-guide",
    "title": "Restaurant point of sale Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/hospitality-pos-buyers-guide-guide",
    "title": "Restaurant point of sale Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/hospitality-pos-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Restaurant point of sale",
    "kind": "Article"
   },
   {
    "href": "/blog/hospitality-pos-roi-2026",
    "title": "ROI of Restaurant point of sale: Outcomes Patterned After Hospitality POS",
    "kind": "Article"
   },
   {
    "href": "/blog/hospitality-pos-architecture-2026",
    "title": "Architecture Lessons from Hospitality POS: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/hospitality-pos-playbook-2026",
    "title": "Hospitality POS: Restaurant point of sale Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "hrm",
  "name": "HRM",
  "tagline": "People ops with interop built in — not an HR island.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/erp-saas-solution.jpeg",
  "overview": "HR teams need one system for the employee lifecycle — hire to retire — with leave balances, payroll runs, training records, and performance reviews. People data also touches scheduling (provider changes), projects (resource allocation), and compliance (GDPR erase). HRM is delivered as a standalone NestJS + Next.js suite module with its own API, portal, billing SKU, and schema prefix hrm_. It covers departments through time entries with interop ports for scheduling provider changes and GDPR erase — linkable to Projects and Suite Platform without shared databases.",
  "industry": "Human Resources & People Operations",
  "stack": "NestJS API, Next.js portal, TypeScript contracts, PostgreSQL / Supabase (hrm_* schema)",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "HRM serves human resources & people operations organizations that need integrated operations—not disconnected spreadsheets and siloed departments. HR teams need one system for the employee lifecycle — hire to retire — with leave balances, payroll runs, training records, and performance reviews. People data also touches scheduling (provider changes), projects (resource allocation), and compliance (GDPR erase). HRM is delivered as a standalone NestJS + Next.js suite module with its own API, portal, billing SKU, and schema prefix hrm_. It covers departments through time entries with interop ports for scheduling provider changes and GDPR erase — linkable to Projects and Suite Platform without shared databases."
  ],
  "challenge": [
   "Contracts in folders, leave in email, payroll in another tool — no single source of truth for employee records Managers approve leave via Slack; HR re-keys into payroll and balances drift Payroll runs lack audit trail — who was included, what changed, and when it posted is unclear HR updates an employee role but the booking calendar still shows old provider availability GDPR right-to-erasure requests require touching HR, CRM, and scheduling separately without a coordinated process"
  ],
  "solution": [
   "HR teams need one system for the employee lifecycle — hire to retire — with leave balances, payroll runs, training records, and performance reviews.",
   "People data also touches scheduling (provider changes), projects (resource allocation), and compliance (GDPR erase). HRM is delivered as a standalone NestJS + Next.js suite module with its own API, portal, billing SKU, and schema prefix hrm_. It covers departments through time entries with interop ports for scheduling provider changes and GDPR erase — linkable to Projects and Suite Platform without shared databases."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "We documented current human resources & people operations workflows, data sources, and approval paths—then defined module scope and success metrics for HRM."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of HRM capabilities with master data migration, user training, and UAT cycles aligned to operational calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare support, executive dashboards, and a backlog for automation, mobile extensions, and analytics."
   }
  ],
  "delivered": [
   "Organization structure — departments, employees, addresses, documents, and contracts",
   "Leave management — types, balances, requests with approve/reject/cancel workflow",
   "Payroll — period-based runs with post action and audit trail",
   "Training and performance — records and reviews tied to employee profiles",
   "Time entries — tracking for hourly and project-based workers",
   "Interop and compliance — GDPR erase, scheduling provider-changed webhook, migration import"
  ],
  "outcomes": [
   "Hire-to-retire employee lifecycle in one product — not scattered folders and inboxes",
   "Leave and payroll connected workflows with balance and period discipline",
   "GDPR erase capability built in with audit logging",
   "Scheduling provider sync via webhook when scheduling is linked",
   "Standalone runnable — entitle HRM without CRM or Finance on day one",
   "Zero shared people database with scheduling or Projects — webhooks and service links only"
  ],
  "outcomeNote": "HRM gives human resources & people operations teams a single operating system for the workflows that matter—visibility for leadership, structure for operators, and a foundation for the next phase of growth.",
  "tech": [
   "NestJS API",
   "Next.js portal",
   "TypeScript contracts",
   "PostgreSQL / Supabase (hrm_* schema)",
   "JSON file store (local dev)",
   "GDPR erase APIs",
   "Scheduling provider-changed webhook"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/hrm-buyers-guide",
    "title": "HRM Buyer's Guide: Employees, Leave, Payroll & Suite Interop",
    "kind": "Guide"
   },
   {
    "href": "/guides/hrm-system-checklist-guide",
    "title": "Human resource management Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/hrm-system-buyers-guide-guide",
    "title": "Human resource management Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   }
  ]
 },
 {
  "slug": "hrm-system",
  "name": "HRM System",
  "tagline": "ASP.NET Core 8 HRM GraphQL API—employees, attendance, leave, Hangfire payroll jobs, SQL Server/Dapper.",
  "pills": [
   "Software",
   "ERP"
  ],
  "image": "/images/portfolio/crm-system.png",
  "overview": "Tekvers delivered an ASP.NET Core 8 HRM GraphQL API covering employees, attendance, and leave, backed by SQL Server and Dapper, with Hangfire running scheduled payroll processing.",
  "industry": "Human resource management",
  "stack": "ASP.NET Core, HotChocolate GraphQL, SQL Server, Dapper",
  "servicesLabel": "ERP & Digital Transformation, Software Development",
  "background": [
   "Organizations need a centralized system for employee records, attendance clock workflows, leave requests, and scheduled payroll processing—especially when multiple web, mobile, or ERP front ends will consume the same HR data. Spreadsheet HR and ad-hoc attendance sheets do not scale, and payroll jobs need a reliable background runner.",
   "Tekvers built an API-first HRM platform on ASP.NET Core 8 with HotChocolate GraphQL as the primary interface, secure token-based authentication, SQL Server data access through Dapper, structured logging with Serilog, health monitoring, and Hangfire for scheduled monthly payroll processing. The whole service is containerized with Docker Compose for consistent deployment.",
   "The GraphQL layer covers employee management, department lookups, attendance clock-in/out with approvals and reporting, and the full leave lifecycle—request, approve, and cancel. Payroll calculation runs as a scheduled background service, and the data model is designed for multi-company use as the platform grows."
  ],
  "challenge": [
   "HR teams needed a production-ready API for employees, attendance, and leave—with scheduled payroll—that any future web, mobile, or ERP interface could build on."
  ],
  "solution": [
   "Tekvers delivered an ASP.NET Core 8 HRM GraphQL API covering employees, attendance, and leave, backed by SQL Server and Dapper, with Hangfire running scheduled payroll processing."
  ],
  "steps": [
   {
    "title": "GraphQL-first HR domain",
    "body": "Employee, department, attendance, and leave operations were exposed through HotChocolate so future web and mobile clients share one contract instead of duplicating endpoints for every screen."
   },
   {
    "title": "Attendance and leave workflows",
    "body": "Clock-in/out, approvals, and attendance reports support daily operations, while leave request, approval, and cancellation keep the highest-friction HR workflows in one consistent API."
   },
   {
    "title": "Background payroll and operations tooling",
    "body": "Hangfire runs monthly payroll processing and related schedules, while Serilog logging, health checks, API documentation, and Docker Compose make the platform straightforward to operate and extend."
   }
  ],
  "delivered": [
   "ASP.NET Core 8 HRM API",
   "HotChocolate GraphQL interface",
   "Secure login and registration with token-based auth",
   "Employee queries and create/update/delete operations",
   "Department lookups",
   "Attendance clock-in/out, approval, and reporting",
   "Leave request, approval, and cancellation",
   "Payroll service with scheduled monthly Hangfire processing",
   "SQL Server schema and Dapper stored-procedure data access",
   "Docker Compose deployment for API and database",
   "Serilog logging and health monitoring"
  ],
  "outcomes": [
   "Centralized HR API for employee, attendance, and leave operations",
   "Automated, scheduled payroll processing via Hangfire",
   "Containerized backend ready for web, mobile, or ERP front ends",
   "A scalable data model prepared for multi-company growth"
  ],
  "outcomeNote": "HRM System gives organizations a GraphQL-backed operating model for core people workflows—faster integration for internal tools, far better structure than spreadsheets, and a platform ready for a dedicated UI or ERP embedding.",
  "tech": [
   "ASP.NET Core",
   "HotChocolate GraphQL",
   "SQL Server",
   "Dapper",
   "Hangfire"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/hrm-system-checklist-guide",
    "title": "Human resource management Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/hrm-system-buyers-guide-guide",
    "title": "Human resource management Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/hrm-system-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Human resource management",
    "kind": "Article"
   },
   {
    "href": "/blog/hrm-system-roi-2026",
    "title": "ROI of Human resource management: Outcomes Patterned After HRM System",
    "kind": "Article"
   },
   {
    "href": "/blog/hrm-system-architecture-2026",
    "title": "Architecture Lessons from HRM System: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/hrm-system-playbook-2026",
    "title": "HRM System: Human resource management Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "hypelet",
  "name": "Hypelet",
  "tagline": "Web3 influencer marketing site with KOL sections, Velay product showcase, and a connected newsletter.",
  "pills": [
   "Web",
   "UI/UX",
   "Marketing"
  ],
  "image": "/images/portfolio/hypelet.jpeg",
  "overview": "Tekvers delivered a Web3 influencer marketing site with KOL sections, a Velay product showcase, and a newsletter connected to Hypelet’s blog platform—giving the agency a polished, deployed presence for influencer and product storytelling.",
  "industry": "Web3 influencer marketing",
  "stack": "Next.js, TypeScript, Tailwind CSS, Framer Motion",
  "servicesLabel": "Web Development, Social Media Management, UI/UX Design",
  "liveUrl": "https://hypelet.pro",
  "liveLabel": "hypelet.pro",
  "background": [
   "Web3 and digital marketing agencies need to showcase influencer/KOL positioning, service lines, and product work quickly—without paying a headless CMS tax for every campaign story. Hypelet (hypelet.pro) markets influencer marketing and build services, highlights its Velay sports-booking product suite, and publishes a newsletter powered by a dedicated blog-management service.",
   "Tekvers built a Next.js 14 App Router site with React 18, TypeScript, Tailwind, Framer Motion, Lucide icons, and react-markdown. The home page is composed separately for desktop and mobile, so the hero, services, products, influencers, and newsletter sections each feel native on every screen. The site presents 11 service offerings alongside the Velay Booking, Vendor, and Dashboard products, and newsletter pages pull fresh articles from Hypelet’s blog platform. A neon-green-on-dark visual system reinforces the Web3-native brand."
  ],
  "challenge": [
   "A Web3 marketing agency needed KOL-forward branding, service and product storytelling, and newsletter publishing—without standing up a heavy headless CMS for its marketing site."
  ],
  "solution": [
   "Tekvers delivered a Web3 influencer marketing site with KOL sections, a Velay product showcase, and a newsletter connected to Hypelet’s blog platform—giving the agency a polished, deployed presence for influencer and product storytelling."
  ],
  "steps": [
   {
    "title": "KOL-first information architecture",
    "body": "Home sections and influencer showcases present Hypelet’s network and services (including Web3 KOL community and viral strategies) so visitors understand the agency before reading detailed service grids."
   },
   {
    "title": "Newsletter without CMS lock-in",
    "body": "Newsletter pages load posts from Hypelet’s separate blog-management platform, with optimized remote images—so campaign content ships from the blog service without embedding a CMS in the marketing site."
   },
   {
    "title": "Motion-led brand polish",
    "body": "Framer Motion animations, a dual desktop/mobile layout, and a bold dark/neon palette give the brand a premium, Web3-native first impression."
   }
  ],
  "delivered": [
   "Next.js 14 App Router marketing site for hypelet.pro",
   "Dedicated desktop and mobile home compositions",
   "Services catalog (11 offerings) and Velay product showcase",
   "Newsletter index and article pages powered by the blog platform",
   "Framer Motion brand interactions and dark/neon visual system",
   "Markdown rendering for rich article content",
   "Integration with Hypelet’s blog-management service",
   "Contact page for agency inquiries",
   "Meta domain verification support"
  ],
  "outcomes": [
   "Deployed Web3 agency presence with influencer and product storytelling",
   "Newsletter publishing without a headless CMS in the marketing site",
   "Clean separation between marketing UI and content platform",
   "Fast, motion-rich experience on desktop and mobile"
  ],
  "outcomeNote": "Hypelet showcases KOLs, services, and Velay product work with Web3-native motion—while newsletter velocity stays on a dedicated blog service, keeping the marketing site lean and easy to evolve.",
  "tech": [
   "Next.js",
   "TypeScript",
   "Tailwind CSS",
   "Framer Motion",
   "axios",
   "react-markdown"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/social-media-management",
    "label": "Social Media Management"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/hypelet-stack-guide",
    "title": "Choosing a Tech Stack for Web3 influencer marketing in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/hypelet-checklist-guide",
    "title": "Web3 influencer marketing Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/hypelet-buyers-guide-guide",
    "title": "Web3 influencer marketing Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/hypelet-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Web3 influencer marketing",
    "kind": "Article"
   },
   {
    "href": "/blog/hypelet-roi-2026",
    "title": "ROI of Web3 influencer marketing: Outcomes Patterned After Hypelet",
    "kind": "Article"
   },
   {
    "href": "/blog/hypelet-architecture-2026",
    "title": "Architecture Lessons from Hypelet: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/hypelet-playbook-2026",
    "title": "Hypelet: Web3 influencer marketing Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "ibs-global",
  "name": "IBS Global",
  "tagline": "Export-ready agricultural marketing site that showcases product quality for international buyers.",
  "pills": [
   "Web",
   "Marketing"
  ],
  "image": "/images/portfolio/ibs.png",
  "overview": "Tekvers delivered a Next.js export marketing site with dedicated product sections, operations storytelling, three export-oriented blog articles, structured-data SEO for ibsglobal.pk, and contact pages for buyer follow-up.",
  "industry": "Agricultural export marketing",
  "stack": "Next.js, TypeScript, Tailwind CSS",
  "servicesLabel": "Web Development, Digital Marketing",
  "liveUrl": "https://ibsglobal.pk",
  "liveLabel": "ibsglobal.pk",
  "background": [
   "International Business System (IBS) is an agricultural exporter established in 1995 in Quetta, Pakistan—shipping fresh fruits, vegetables, and rice toward Afghanistan and Central Asia via land routes. Overseas buyers evaluating suppliers online need product quality signals, operations credibility, and clear contact paths—not informal WhatsApp-only outreach.",
   "Tekvers built a brand-aligned Next.js 16 / React 19 / TypeScript site with Tailwind and custom Gazpacho/Jost typography for www.ibsglobal.pk. Structured product content covers Kinnow (Sargodha citrus), Potatoes (Okara; varieties including Lady Rosetta, Mozika, Sante, Esmee), and Rice (Super Basmati, 1121, 1509, IRRI-6 with fumigation and phytosanitary notes). Pages include home, about, company, products, operations (supply chain, infrastructure, and certifications), three SEO blog articles, and contact. Built-in SEO covers metadata, organization/local business/breadcrumb structured data, sitemap, and robots.",
   "The result is a focused export marketing site that turns international discovery into buyer conversations."
  ],
  "challenge": [
   "An established agricultural exporter needed a modern web presence to reach international buyers and showcase Kinnow, potatoes, and rice quality beyond informal outreach channels."
  ],
  "solution": [
   "Tekvers delivered a Next.js export marketing site with dedicated product sections, operations storytelling, three export-oriented blog articles, structured-data SEO for ibsglobal.pk, and contact pages for buyer follow-up."
  ],
  "steps": [
   {
    "title": "Buyer journey and product IA",
    "body": "Navigation centers what export buyers care about—products, quality signals, operations, and company story—rather than a generic corporate sitemap."
   },
   {
    "title": "Product and brand build",
    "body": "Dedicated product presentation for Kinnow, potatoes, and rice pairs varieties and destination notes with a strong red/green brand system on Next.js TypeScript."
   },
   {
    "title": "SEO and digital marketing readiness",
    "body": "Metadata, sitemap/robots, structured data, and three long-form articles (Central Asia exporting, land-route advantages, QC/certification) give campaigns discoverable landing points."
   }
  ],
  "delivered": [
   "Brand-aligned Next.js site for ibsglobal.pk",
   "Dedicated product presentation for Kinnow, potatoes, and rice",
   "Operations overview for export credibility",
   "About, company leadership, and values pages",
   "Three SEO blog articles on export and quality themes",
   "Sitemap, robots, and structured-data SEO",
   "Custom Gazpacho/Jost typography and red-branded UI",
   "Responsive TypeScript / Tailwind layouts",
   "Contact page with buyer inquiry form"
  ],
  "outcomes": [
   "Professional export-business presence for international buyer discovery",
   "Clear product pages for Kinnow, potatoes, and rice",
   "Stronger quality and operations narrative for overseas prospects",
   "SEO-ready structure supporting digital marketing campaigns"
  ],
  "outcomeNote": "IBS Global can meet international buyers on a modern site that showcases real products and operations—turning cold discovery into credible export conversations instead of relying only on informal channels.",
  "tech": [
   "Next.js",
   "TypeScript",
   "Tailwind CSS"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/digital-marketing",
    "label": "Digital Marketing"
   }
  ],
  "reading": [
   {
    "href": "/guides/ibs-global-stack-guide",
    "title": "Choosing a Tech Stack for Agricultural export marketing in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/ibs-global-checklist-guide",
    "title": "Agricultural export marketing Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/ibs-global-buyers-guide-guide",
    "title": "Agricultural export marketing Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/ibs-global-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Agricultural export marketing",
    "kind": "Article"
   },
   {
    "href": "/blog/ibs-global-roi-2026",
    "title": "ROI of Agricultural export marketing: Outcomes Patterned After IBS Global",
    "kind": "Article"
   },
   {
    "href": "/blog/ibs-global-architecture-2026",
    "title": "Architecture Lessons from IBS Global: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/ibs-global-playbook-2026",
    "title": "IBS Global: Agricultural export marketing Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "independent-author-bookstore",
  "name": "Independent Author Bookstore",
  "tagline": "Author bookstore with storefront, admin, and Amazon checkout handoff.",
  "pills": [
   "Web",
   "UI/UX",
   "Software"
  ],
  "image": "/images/portfolio/writer-website.png",
  "overview": "Tekvers delivered a three-app platform: a NestJS bookstore API, a Next.js literary storefront, and a Vite admin dashboard—with Amazon and direct purchase links, review moderation, role-based access, and consent-aware analytics.",
  "industry": "Literary e-commerce",
  "stack": "NestJS, Next.js, React, MongoDB",
  "servicesLabel": "Software Development, Web Development, UI/UX Design",
  "background": [
   "Independent author brands need a literary storefront that feels like a press—not a generic template—while routing purchases through checkout channels readers already trust, such as Amazon and direct purchase links.",
   "Tekvers built the Vesper Press platform as three coordinated apps: a NestJS 11 + MongoDB API with secure authentication and full API documentation; a Next.js 16 / React 19 / Tailwind 4 public storefront; and a Vite React 19 admin dashboard powered by TanStack Query and React Router 7. The brand system uses deep navy, gold, and cream for a calm, premium press aesthetic, serving vesperpress.co.uk and vesperpress.com.",
   "The catalog covers books (formats, series, SEO fields, and Amazon or direct purchase links), categories, blog/news, moderated reader reviews, and consent-based analytics. Admin and editor roles manage all content, and the platform is ready to add native checkout and newsletter integrations in a future phase."
  ],
  "challenge": [
   "An independent author press needed a branded catalog, blog, review moderation, and staff CMS—while keeping sales flowing through Amazon and direct purchase channels."
  ],
  "solution": [
   "Tekvers delivered a three-app platform: a NestJS bookstore API, a Next.js literary storefront, and a Vite admin dashboard—with Amazon and direct purchase links, review moderation, role-based access, and consent-aware analytics."
  ],
  "steps": [
   {
    "title": "Literary brand system",
    "body": "Typography and color (navy / gold / cream) were designed for a press aesthetic—calm, premium, readable—so the storefront feels intentional rather than theme-default."
   },
   {
    "title": "Pragmatic external checkout",
    "body": "Purchase buttons link to Amazon and direct sales pages, reducing payment compliance overhead while keeping branded discovery, series navigation, and SEO in-house."
   },
   {
    "title": "Admin ownership and trust signals",
    "body": "Editors and admins manage catalog and content via the dashboard; review moderation and consent-based analytics give the press control over social proof and privacy-aware measurement."
   }
  ],
  "delivered": [
   "NestJS 11 / MongoDB bookstore API with secure auth and API docs",
   "Next.js 16 literary storefront",
   "Vite React admin dashboard for catalog operations",
   "Books, categories, and series catalog model",
   "Author blog/news and legal/guide pages",
   "Reader review collection and moderation",
   "Consent-based analytics events",
   "Amazon and direct purchase links on every book",
   "Role-separated admin and editor permissions",
   "Demo catalog seeding for fast onboarding"
  ],
  "outcomes": [
   "Brand-faithful author commerce presence",
   "Low-friction catalog management without developer tickets for every title change",
   "Checkout aligned to existing Amazon and direct sales channels",
   "Privacy-aware analytics foundation built on reader consent"
  ],
  "outcomeNote": "Readers discover titles in a press-quality experience; the author team updates the catalog and moderates reviews without wrestling a generic theme builder—and sales continue through the channels readers already use.",
  "tech": [
   "NestJS",
   "Next.js",
   "React",
   "MongoDB",
   "TypeScript",
   "Vite"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/independent-author-bookstore-checklist-guide",
    "title": "Literary e-commerce Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/independent-author-bookstore-buyers-guide-guide",
    "title": "Literary e-commerce Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/independent-author-bookstore-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Literary e-commerce",
    "kind": "Article"
   },
   {
    "href": "/blog/independent-author-bookstore-roi-2026",
    "title": "ROI of Literary e-commerce: Outcomes Patterned After Independent Author Bookstore",
    "kind": "Article"
   },
   {
    "href": "/blog/independent-author-bookstore-architecture-2026",
    "title": "Architecture Lessons from Independent Author Bookstore: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/independent-author-bookstore-playbook-2026",
    "title": "Independent Author Bookstore: Literary e-commerce Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "industrial-iot-platform",
  "name": "Industrial IoT Platform",
  "tagline": "Real-time machine monitoring, OEE, and predictive maintenance",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/industial-iot-property.jpeg",
  "overview": "The Industrial IoT Platform brings real-time machine monitoring, OEE tracking, and predictive maintenance together with ERP-connected dashboards—giving plant leaders a single view of production performance.",
  "industry": "Manufacturing",
  "stack": "ASP.NET Core, SQL Server, REST APIs, Flutter",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Manufacturing leadership wants machine and production visibility—downtime awareness, utility consumption, OEE KPIs, and maintenance planning—that feeds directly into ERP costing and management dashboards. Plant data that stays on the floor, in logbooks, or in disconnected machine panels never reaches the decisions it should inform.",
   "Tekvers’ Industrial IoT Platform offering addresses exactly that gap: real-time production data collection, equipment performance monitoring, downtime analysis, predictive maintenance alerts, sensor integration, mobile monitoring, and executive dashboards connected to ERP. It is designed to pair with Tekvers’ manufacturing ERP work, so plant visibility and business systems are planned together rather than as separate projects."
  ],
  "challenge": [
   "Manufacturers struggle with limited machine visibility, unplanned downtime, manual production monitoring, and weak maintenance planning when plant data never reaches a coherent operational view or the ERP."
  ],
  "solution": [
   "The Industrial IoT Platform brings real-time machine monitoring, OEE tracking, and predictive maintenance together with ERP-connected dashboards—giving plant leaders a single view of production performance."
  ],
  "steps": [
   {
    "title": "Manufacturing visibility framing",
    "body": "Discovery starts with plant pain—machine visibility, downtime, manual monitoring, and maintenance planning—so every engagement is anchored in measurable operational goals."
   },
   {
    "title": "ERP-connected design",
    "body": "Machine output, downtime, and utility data are designed to flow into ERP production costing and management dashboards—positioning IoT as a connector to operations systems rather than a standalone gadget."
   },
   {
    "title": "Clear implementation planning",
    "body": "Each rollout is scoped with explicit device, data, and KPI acceptance criteria, using ASP.NET Core, SQL Server, and mobile clients as the core delivery stack."
   }
  ],
  "delivered": [
   "Industrial IoT solution definition for manufacturing visibility",
   "Downtime, OEE, and maintenance planning framework",
   "Machine and production data collection design",
   "Equipment performance and utility monitoring",
   "OEE and downtime analysis dashboards",
   "Predictive maintenance alerting",
   "Mobile monitoring and executive dashboard views",
   "ERP connectivity for production costing and variance analysis",
   "Implementation stack blueprint (ASP.NET Core, SQL Server, mobile clients)"
  ],
  "outcomes": [
   "Clear, buyer-friendly language for plant visibility and ERP-connected monitoring",
   "An IoT offering that complements Tekvers’ manufacturing ERP work",
   "A defined path from discovery to instrumentation with measurable KPIs",
   "Stronger alignment between plant operations and business reporting"
  ],
  "outcomeNote": "Tekvers can discuss real-time manufacturing visibility with plant leaders in the same conversation as ERP—connecting machines, maintenance, and costing into one operational picture.",
  "tech": [
   "ASP.NET Core",
   "SQL Server",
   "REST APIs",
   "Flutter"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/industrial-iot-platform-stack-guide",
    "title": "Choosing a Tech Stack for Manufacturing in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/industrial-iot-platform-checklist-guide",
    "title": "Manufacturing Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/industrial-iot-platform-buyers-guide-guide",
    "title": "Manufacturing Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/industrial-iot-platform-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Manufacturing",
    "kind": "Article"
   },
   {
    "href": "/blog/industrial-iot-platform-roi-2026",
    "title": "ROI of Manufacturing: Outcomes Patterned After Industrial IoT Platform",
    "kind": "Article"
   },
   {
    "href": "/blog/industrial-iot-platform-architecture-2026",
    "title": "Architecture Lessons from Industrial IoT Platform: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/industrial-iot-platform-playbook-2026",
    "title": "Industrial IoT Platform: Manufacturing Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "industry-erp-conversion",
  "name": "Industry ERP Conversion",
  "tagline": "Industry-specific ERP conversion and adaptation for operational go-lives.",
  "pills": [
   "ERP",
   "AI"
  ],
  "image": "/images/portfolio/pharmaceutical-erp.jpeg",
  "overview": "Tekvers is converting Agrimore ERP module by module—a modern .NET 8 API and Next.js interface on the shared SQL Server database—delivering ERP modernization without a risky big-bang cutover.",
  "industry": "ERP modernization",
  "stack": ".NET 8, Next.js, SQL Server, ASP.NET MVC",
  "servicesLabel": "ERP & Digital Transformation, Business Process Automation",
  "background": [
   "Manufacturing and agribusiness operators often already run a mature ERP database—years of chart of accounts, customers, inventory, and HR data—while the user interface ages. A full greenfield rewrite risks breaking production; doing nothing leaves teams on slow legacy screens and shadow spreadsheets. Agrimore ERP faced exactly that tension.",
   "Tekvers is modernizing Agrimore ERP incrementally. The existing SQL Server database remains the single source of truth while selected screens move from the legacy ASP.NET MVC application onto a new .NET 8 Web API (EF Core, secure token auth, API documentation) and a modern Next.js admin interface. Modernized areas include users, roles, companies, businesses, admin emails, document uploads, cost centers, chart of accounts levels 1–3, and account details. Sales, purchasing, inventory, HR, production, cheques, services, vouchers, and financial reporting continue running smoothly in the established system while they are scheduled for later phases."
  ],
  "challenge": [
   "Aging ERP screens no longer matched how plant and commercial teams work, but a big-bang rewrite on a live SQL Server ERP would be too risky—so conversion had to be incremental and checklist-driven."
  ],
  "solution": [
   "Tekvers is converting Agrimore ERP module by module—a modern .NET 8 API and Next.js interface on the shared SQL Server database—delivering ERP modernization without a risky big-bang cutover."
  ],
  "steps": [
   {
    "title": "Process and checklist capture",
    "body": "A clear migration checklist tracks progress module by module, so stakeholders always know what has moved—users, chart of accounts, and cost centers first—and what is next."
   },
   {
    "title": "Targeted conversion on shared schema",
    "body": "The new API and interface work against the existing SQL Server ERP schema rather than a parallel database—preserving operational history while modernizing the highest-friction screens first."
   },
   {
    "title": "Adoption over rewrite theater",
    "body": "Established modules keep running for every area not yet converted, so the business never pauses. Teams keep selling, purchasing, and posting as usual while each module moves through the checklist."
   }
  ],
  "delivered": [
   "Side-by-side modern and legacy ERP environment",
   ".NET 8 Web API with EF Core on SQL Server",
   "Next.js admin interface for modernized accounts and identity screens",
   "Modernized users, roles, companies, businesses, and admin emails",
   "Chart of accounts levels 1–3, account details, and cost centers",
   "Document upload in the new platform",
   "Module-by-module migration checklist",
   "Database backup and restore process for safe environments",
   "Continued operation of sales, purchasing, inventory, HR, production, cheques, services, vouchers, and reports"
  ],
  "outcomes": [
   "ERP modernization without a risky big-bang cutover",
   "Accounts master data and identity screens on a modern API and UI",
   "Clear visibility of migration progress for stakeholders",
   "Reduced cost of maintaining new screens on the legacy platform"
  ],
  "outcomeNote": "Teams keep running the business inside Agrimore while the interface modernizes module by module—setup and chart of accounts work now runs on a current web experience, with the remaining modules following on a clear, low-risk roadmap.",
  "tech": [
   ".NET 8",
   "Next.js",
   "SQL Server",
   "ASP.NET MVC",
   "EF Core"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/business-process-automation",
    "label": "Business Process Automation"
   }
  ],
  "reading": [
   {
    "href": "/guides/industry-erp-conversion-stack-guide",
    "title": "Choosing a Tech Stack for ERP modernization in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/industry-erp-conversion-checklist-guide",
    "title": "ERP modernization Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/industry-erp-conversion-buyers-guide-guide",
    "title": "ERP modernization Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/industry-erp-conversion-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building ERP modernization",
    "kind": "Article"
   },
   {
    "href": "/blog/industry-erp-conversion-roi-2026",
    "title": "ROI of ERP modernization: Outcomes Patterned After Industry ERP Conversion",
    "kind": "Article"
   },
   {
    "href": "/blog/industry-erp-conversion-architecture-2026",
    "title": "Architecture Lessons from Industry ERP Conversion: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/industry-erp-conversion-playbook-2026",
    "title": "Industry ERP Conversion: ERP modernization Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "inventory-management-system",
  "name": "Inventory Management System",
  "tagline": "Licensed retail inventory and professional POS platform with RBAC, purchasing, OCR, and Electron packaging.",
  "pills": [
   "Software",
   "ERP"
  ],
  "image": "/images/portfolio/crm-system.png",
  "overview": "Tekvers delivered a licensed retail inventory and professional POS platform with role-based access, purchasing, OCR, and Electron desktop packaging—real-time inventory and POS operations in one coherent system.",
  "industry": "Stock control & tracking",
  "stack": "Express, TypeScript, Prisma, PostgreSQL",
  "servicesLabel": "ERP & Digital Transformation, Software Development",
  "background": [
   "Retail and multi-client inventory operators need more than a stock spreadsheet: products and suppliers, purchase orders and goods receipts, stock movements and adjustments, cashier POS with cash events, and role-aware access so cashiers cannot perform owner actions. Distributors of licensed software also need trial and license management and central visibility across client installations.",
   "Tekvers built a full-stack retail operations platform: an Express/TypeScript API on PostgreSQL via Prisma, a React 18 + Vite + Zustand web app, and an Electron desktop edition, with Docker Compose for consistent environments. Secure token-based authentication and six roles—from guest through master admin—control access. The platform covers catalog, inventory movements and adjustments, purchase orders and goods receipts, sales orders, invoices and payments, a professional POS (sessions, returns, coupons, gift cards, store credit, loyalty, price books, barcode/PLU), OCR document intake, stock alerts, branding and themes, and licensing, trials, and client billing analytics."
  ],
  "challenge": [
   "Teams responsible for stock control and retail selling were slowed by fragmented tools, weak access control, and limited leadership visibility—especially when the product also needed to be licensed and distributed to multiple clients."
  ],
  "solution": [
   "Tekvers delivered a licensed retail inventory and professional POS platform with role-based access, purchasing, OCR, and Electron desktop packaging—real-time inventory and POS operations in one coherent system."
  ],
  "steps": [
   {
    "title": "Access control and audit first",
    "body": "Owner onboarding, a clear role matrix, user activation controls, and a full audit trail give operators a trustworthy permission model before POS volume grows."
   },
   {
    "title": "Inventory + professional POS depth",
    "body": "Products, categories, suppliers, stock movements (in, out, adjustment, transfer, return, damage), purchase order approval and receiving, goods receipts, and POS sessions cover the retail loop from receiving to the cash drawer."
   },
   {
    "title": "Licensing and distribution",
    "body": "Trials, hardware-bound license keys and activations, client instance management, messaging, and billing analytics support multi-client distribution as a web app or Electron desktop software."
   }
  ],
  "delivered": [
   "Express TypeScript REST API with validation, security headers, and rate limiting",
   "PostgreSQL schema via Prisma (inventory, sales, POS, OCR, licensing)",
   "React/Vite web app with role-based screens",
   "Secure token authentication with six-role access control",
   "Product, category, supplier, and stock movement management",
   "Purchase orders and goods receipts with approve/receive flows",
   "Professional POS sessions, payments, returns, coupons, gift cards, and loyalty",
   "OCR scan/review pipeline and low-stock notifications",
   "Branding and theme profiles with accessible contrast",
   "Licensing, trial, client-instance, and billing analytics",
   "Electron packaging for desktop distribution",
   "Docker Compose environment setup"
  ],
  "outcomes": [
   "Real-time inventory and POS operations in one coherent system",
   "Multi-role staff access with auditability",
   "Purchasing and receiving integrated with stock movements",
   "Licensed multi-client distribution as web or desktop software"
  ],
  "outcomeNote": "Inventory Management System gave operators a clearer retail operating model—stock, purchasing, and POS in one platform—with access control and licensing suited to both single-store use and multi-client software distribution.",
  "tech": [
   "Express",
   "TypeScript",
   "Prisma",
   "PostgreSQL",
   "React",
   "Vite",
   "Electron",
   "JWT"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/inventory-management-system-checklist-guide",
    "title": "Stock control & tracking Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/inventory-management-system-buyers-guide-guide",
    "title": "Stock control & tracking Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/inventory-management-system-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Stock control & tracking",
    "kind": "Article"
   },
   {
    "href": "/blog/inventory-management-system-roi-2026",
    "title": "ROI of Stock control & tracking: Outcomes Patterned After Inventory Management System",
    "kind": "Article"
   },
   {
    "href": "/blog/inventory-management-system-architecture-2026",
    "title": "Architecture Lessons from Inventory Management System: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/inventory-management-system-playbook-2026",
    "title": "Inventory Management System: Stock control & tracking Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "juice-company",
  "name": "Juice Company",
  "tagline": "Nature Harvest brand platform—Next.js catalog site, React admin, Express/MongoDB API for products, careers, and partners.",
  "pills": [
   "Web",
   "Software"
  ],
  "image": "/images/portfolio/nature-harvest.jpeg",
  "overview": "Tekvers delivered the Nature Harvest brand platform—a Next.js catalog site, React admin, and Express/MongoDB API for products, careers, and partners—giving the brand a professional presence with structured product discovery.",
  "industry": "Food & beverage e-commerce",
  "stack": "Next.js, React, Express, MongoDB",
  "servicesLabel": "Software Development, Web Development",
  "liveUrl": "https://natureharvest.com.pk",
  "liveLabel": "natureharvest.com.pk",
  "background": [
   "Nature Harvest is a Lahore packaged beverage brand (juice, flavored milk, tea whiteners). The company needed a public brand and product presence plus internal tools to manage its catalog (brands, products, flavors, sizes), careers applications, and partnership inquiries—built around brand discovery and trade relationships rather than online ordering.",
   "Tekvers delivered a three-part platform: a Next.js 15 public website (React 19, Tailwind 4, Framer Motion, GSAP) at natureharvest.com.pk; a React 19 admin dashboard; and an Express / MongoDB API with secure authentication and full API documentation, plus a dedicated media service for product images. The public site covers home, about, contact, brands, product listings and details, filters, careers, partner inquiries, and a dedicated mobile experience. The admin dashboard manages the full catalog and a careers pipeline (jobs, applications, interview and screening status)."
  ],
  "challenge": [
   "A beverage manufacturer needed a modern brand and product website plus internal catalog, careers, and partner tools—instead of relying on informal spreadsheets for product master data."
  ],
  "solution": [
   "Tekvers delivered the Nature Harvest brand platform—a Next.js catalog site, React admin, and Express/MongoDB API for products, careers, and partners—giving the brand a professional presence with structured product discovery."
  ],
  "steps": [
   {
    "title": "Catalog-first brand experience",
    "body": "The public site presents brands, products, flavors, sizes, filters, and motion-led marketing so consumers and trade partners see Nature Harvest clearly."
   },
   {
    "title": "Admin ownership of catalog and careers",
    "body": "Role-based dashboard access for admins and managers drives catalog management and the careers pipeline (publishing and closing jobs, tracking applications)—so marketing and HR teams stop waiting on developers for routine updates."
   },
   {
    "title": "API-backed multi-app delivery",
    "body": "The Express/MongoDB API powers authentication, catalog, blogs and services content, quotes and suppliers, partners, careers, and dashboard stats, with a dedicated media service for reliable image hosting."
   }
  ],
  "delivered": [
   "Next.js 15 public website for natureharvest.com.pk",
   "React admin dashboard for catalog and careers operations",
   "Express/MongoDB REST API with secure auth and API docs",
   "Product catalog with brand, flavor, size relationships and nutrition details",
   "Product filtering, careers, and partner inquiry forms",
   "Careers pipeline for jobs, applications, interviews, and screening",
   "Partner inquiry capture and management",
   "Image upload service for dashboard and website media",
   "SEO essentials (sitemap, robots) on the public site",
   "Framer Motion and GSAP animation on the marketing site",
   "Streamlined, modern architecture for long-term maintenance"
  ],
  "outcomes": [
   "Professional beverage brand presence with structured product discovery",
   "In-house catalog and careers operations",
   "Partner and career leads captured directly into the platform",
   "A lean platform matched to how the brand markets and recruits"
  ],
  "outcomeNote": "Nature Harvest presents its products and brand story online while staff manage the catalog and hiring pipeline in-house—Tekvers delivered a production platform that matches how a Lahore beverage company actually markets and recruits.",
  "tech": [
   "Next.js",
   "React",
   "Express",
   "MongoDB",
   "TypeScript",
   "Framer Motion",
   "GSAP"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/juice-company-stack-guide",
    "title": "Choosing a Tech Stack for Food & beverage e-commerce in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/juice-company-checklist-guide",
    "title": "Food & beverage e-commerce Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/juice-company-buyers-guide-guide",
    "title": "Food & beverage e-commerce Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/juice-company-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Food & beverage e-commerce",
    "kind": "Article"
   },
   {
    "href": "/blog/juice-company-roi-2026",
    "title": "ROI of Food & beverage e-commerce: Outcomes Patterned After Juice Company",
    "kind": "Article"
   },
   {
    "href": "/blog/juice-company-architecture-2026",
    "title": "Architecture Lessons from Juice Company: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/juice-company-playbook-2026",
    "title": "Juice Company: Food & beverage e-commerce Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "manpower",
  "name": "Manpower ERP",
  "tagline": "One timesheet. Payroll and client invoice. Real margin.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/erp-saas-solution.jpeg",
  "overview": "UAE manpower supply companies live on spreadsheets that diverge — the same hours get entered twice for payroll and client invoicing, margins are guessed, and compliance alerts are missed until penalties arrive. Manpower ERP is a production-depth vertical product with client API, client portal, admin API, admin portal, and Postgres with row-level security multi-tenancy. One approved timesheet feeds both payroll and client invoice. Management sees real-time headcount, cash, and margin visibility without spreadsheet drift. Sold two ways: managed SaaS on platform infrastructure or client white-label with permanent license on customer infrastructure.",
  "industry": "UAE Workforce Supply",
  "stack": "NestJS API, Next.js portals, PostgreSQL, Row-level security",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Manpower ERP serves uae workforce supply organizations that need integrated operations—not disconnected spreadsheets and siloed departments. UAE manpower supply companies live on spreadsheets that diverge — the same hours get entered twice for payroll and client invoicing, margins are guessed, and compliance alerts are missed until penalties arrive. Manpower ERP is a production-depth vertical product with client API, client portal, admin API, admin portal, and Postgres with row-level security multi-tenancy. One approved timesheet feeds both payroll and client invoice. Management sees real-time headcount, cash, and margin visibility without spreadsheet drift. Sold two ways: managed SaaS on platform infrastructure or client white-label with permanent license on customer infrastructure."
  ],
  "challenge": [
   "Operations submits hours for client billing; HR re-enters for payroll — numbers disagree at month-end Which client contracts are profitable and which workers cost more than billed rate — spreadsheet guesswork Visa expiry, contract renewal, and labour law deadlines tracked in calendar reminders, not a system Larger firms and resellers need the full stack on their infrastructure with data sovereignty — not multi-tenant SaaS only Generic ERP modules do not model deployments, client sites, and supply-side worker lifecycle"
  ],
  "solution": [
   "UAE manpower supply companies live on spreadsheets that diverge — the same hours get entered twice for payroll and client invoicing, margins are guessed, and compliance alerts are missed until penalties arrive.",
   "Manpower ERP is a production-depth vertical product with client API, client portal, admin API, admin portal, and Postgres with row-level security multi-tenancy. One approved timesheet feeds both payroll and client invoice. Management sees real-time headcount, cash, and margin visibility without spreadsheet drift. Sold two ways: managed SaaS on platform infrastructure or client white-label with permanent license on customer infrastructure."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "We documented current uae workforce supply workflows, data sources, and approval paths—then defined module scope and success metrics for Manpower ERP."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of Manpower ERP capabilities with master data migration, user training, and UAT cycles aligned to operational calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare support, executive dashboards, and a backlog for automation, mobile extensions, and analytics."
   }
  ],
  "delivered": [
   "Worker, deployment, and site assignment management",
   "Timesheet capture with supervisor approval workflow",
   "Single approved timesheet feeds payroll and client invoicing",
   "Real-time margin per worker, client, and deployment",
   "UAE compliance alerts — visa, contract, labour deadlines",
   "Supplier management and HR records"
  ],
  "outcomes": [
   "One timesheet for payroll and client invoice — eliminate duplicate attendance data",
   "Real-time margin per worker and client — not month-end surprises",
   "UAE compliance alerts built in — visa and contract deadlines tracked in system",
   "Two deployment models — fast SaaS onboarding or data-sovereign white-label",
   "Production-depth vertical — not a generic ERP module bolted onto HR"
  ],
  "outcomeNote": "Manpower ERP gives uae workforce supply teams a single operating system for the workflows that matter—visibility for leadership, structure for operators, and a foundation for the next phase of growth.",
  "tech": [
   "NestJS API",
   "Next.js portals",
   "PostgreSQL",
   "Row-level security",
   "Docker deployment",
   "Subscription billing"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/manpower-erp-uae",
    "title": "Manpower ERP UAE: Buyer's Guide for Workforce Supply, Timesheets & Billing",
    "kind": "Guide"
   }
  ]
 },
 {
  "slug": "amazon-seller-assistant",
  "name": "Marketplace Seller Assistant",
  "tagline": "Discord assistant toolkit for Amazon FBA communities—structured logging, tiered rate limits, and response caching to control AI costs.",
  "pills": [
   "Software",
   "AI"
  ],
  "image": "/images/portfolio/crm-system.png",
  "overview": "Tekvers built the cost-control and operations toolkit for a Discord seller assistant—structured logging, tiered rate limits, and a TTL response cache—so AI answers stay fast, fair, and affordable as the community grows.",
  "industry": "Seller operations AI",
  "stack": "Python, discord.py, OpenAI",
  "servicesLabel": "AI & Machine Learning, Software Development, CRM Integrations",
  "background": [
   "Amazon FBA education communities get the same questions over and over—profit math, research workflows, channel setup—while OpenAI spend climbs if every Discord message hits the model cold. An FBA academy community wanted a Discord assistant that could answer those questions with OpenAI, keep usage under control, and give admins simple channel and setup tools.",
   "Tekvers focused first on the operational core that makes an AI assistant affordable at community scale: daily structured logging with usage metrics, a per-user rate limiter with standard and premium tiers, and a response cache that serves repeated questions instantly instead of paying for a new AI call. An admin setup guide defines the assistant’s command set—channel setup, usage stats, research and profit helpers, and natural conversation."
  ],
  "challenge": [
   "The community needed to scale FBA Q&A in Discord without unbounded OpenAI costs, while giving admins channel controls and usage visibility."
  ],
  "solution": [
   "Tekvers built the cost-control and operations toolkit for a Discord seller assistant—structured logging, tiered rate limits, and a TTL response cache—so AI answers stay fast, fair, and affordable as the community grows."
  ],
  "steps": [
   {
    "title": "Cost-control first",
    "body": "Identical questions are served from cache, per-user minute and hour limits separate standard and premium members, and metrics track commands, users, errors, and uptime."
   },
   {
    "title": "Clear admin experience",
    "body": "A setup guide documents channel setup, stats, research and profit helpers, and natural chat—so community admins know exactly how the assistant is meant to be run."
   },
   {
    "title": "Deployment-ready foundations",
    "body": "The toolkit is packaged for cloud hosting on Railway or Replit, with configuration kept outside the application for safe deployment."
   }
  ],
  "delivered": [
   "Structured daily logging with reduced third-party noise",
   "Usage metrics: command usage, per-user history, success/error counts, uptime",
   "Tiered per-user rate limiting with premium member management",
   "TTL response cache with stats and automatic cleanup",
   "Admin setup guide for the assistant’s Discord command set",
   "Cloud hosting configuration for Railway and Replit"
  ],
  "outcomes": [
   "Practical, reusable patterns for controlling AI costs in community bots",
   "Fair usage across standard and premium members",
   "Clear operational visibility for community admins"
  ],
  "outcomeNote": "Communities running seller-education Discord assistants can keep AI answers responsive and costs predictable—Tekvers’ toolkit puts caching, rate limiting, and metrics at the heart of the assistant from day one.",
  "tech": [
   "Python",
   "discord.py",
   "OpenAI"
  ],
  "services": [
   {
    "href": "/services/ai-machine-learning",
    "label": "AI & Machine Learning"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/crm-integrations",
    "label": "CRM Integrations"
   }
  ],
  "reading": [
   {
    "href": "/guides/amazon-seller-assistant-stack-guide",
    "title": "Choosing a Tech Stack for Seller operations AI (incomplete Discord bot helpers) in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/amazon-seller-assistant-checklist-guide",
    "title": "Seller operations AI (incomplete Discord bot helpers) Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/amazon-seller-assistant-buyers-guide-guide",
    "title": "Seller operations AI (incomplete Discord bot helpers) Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/amazon-seller-assistant-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Seller operations AI (incomplete Discord bot helpers)",
    "kind": "Article"
   },
   {
    "href": "/blog/amazon-seller-assistant-roi-2026",
    "title": "ROI of Seller operations AI (incomplete Discord bot helpers): Outcomes Patterned After Marketplace Seller Assistant",
    "kind": "Article"
   },
   {
    "href": "/blog/amazon-seller-assistant-architecture-2026",
    "title": "Architecture Lessons from Marketplace Seller Assistant: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/amazon-seller-assistant-playbook-2026",
    "title": "Marketplace Seller Assistant: Seller operations AI (incomplete Discord bot helpers) Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "medical-billing",
  "name": "Medical Billing",
  "tagline": "Collect deposits and balances — without a full POS or RCM stack.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/synovo-labs.png",
  "overview": "Cash-heavy clinics — med spas first — need to collect deposits at booking, send pay links for balances, and enforce no-show fees without standing up a full POS floor or insurance revenue cycle management stack. Medical Billing is an independent product for the patient financial lifecycle: service catalog, deposits, invoices, packages, connected payment pay links, and webhooks from scheduling and practice management sync. It is deliberately not insurance claims and coding — it is patient payments for appointment-based, cash-pay clinics. Inbound voice AI stays thin; money lives in Medical Billing.",
  "industry": "Med Spa & Appointment Clinics",
  "stack": "NestJS API, Next.js portal, TypeScript contracts, PostgreSQL",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Medical Billing serves med spa & appointment clinics organizations that need integrated operations—not disconnected spreadsheets and siloed departments. Cash-heavy clinics — med spas first — need to collect deposits at booking, send pay links for balances, and enforce no-show fees without standing up a full POS floor or insurance revenue cycle management stack. Medical Billing is an independent product for the patient financial lifecycle: service catalog, deposits, invoices, packages, connected payment pay links, and webhooks from scheduling and practice management sync. It is deliberately not insurance claims and coding — it is patient payments for appointment-based, cash-pay clinics. Inbound voice AI stays thin; money lives in Medical Billing."
  ],
  "challenge": [
   "Front desk takes card over phone with no system record tied to the appointment Post-treatment balances chased via informal payment apps and hope No-show fees exist on paper but enforcement requires awkward conversations without automated pay links Inbound voice AI doing billing instead of booking — Stripe onboarding does not belong in receptionist Insurance RCM is overkill when you need patient payments for a cash-pay med spa"
  ],
  "solution": [
   "Cash-heavy clinics — med spas first — need to collect deposits at booking, send pay links for balances, and enforce no-show fees without standing up a full POS floor or insurance revenue cycle management stack.",
   "Medical Billing is an independent product for the patient financial lifecycle: service catalog, deposits, invoices, packages, connected payment pay links, and webhooks from scheduling and practice management sync. It is deliberately not insurance claims and coding — it is patient payments for appointment-based, cash-pay clinics. Inbound voice AI stays thin; money lives in Medical Billing."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "We documented current med spa & appointment clinics workflows, data sources, and approval paths—then defined module scope and success metrics for Medical Billing."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of Medical Billing capabilities with master data migration, user training, and UAT cycles aligned to operational calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare support, executive dashboards, and a backlog for automation, mobile extensions, and analytics."
   }
  ],
  "delivered": [
   "Service catalog with pricing for estimates and voice quoting",
   "Deposit collection at booking via scheduling webhooks",
   "Invoice generation for patient balances",
   "Prepaid package tracking and redemption",
   "Connected payment pay links — secure patient checkout",
   "Voice tools for price estimate, balance, and pay link on calls"
  ],
  "outcomes": [
   "Deposit at book — automatic collection when appointment is scheduled",
   "Pay links — SMS and voice balance recovery without front-desk card handling",
   "Voice tools — price estimate on the call without bloating receptionist",
   "No RCM overhead — patient payments only for cash-pay clinics",
   "Thin voice AI — booking stays in receptionist; money lives in Medical Billing"
  ],
  "outcomeNote": "Medical Billing gives med spa & appointment clinics teams a single operating system for the workflows that matter—visibility for leadership, structure for operators, and a foundation for the next phase of growth.",
  "tech": [
   "NestJS API",
   "Next.js portal",
   "TypeScript contracts",
   "PostgreSQL",
   "Connected payments",
   "Webhooks"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/medical-billing-clinics",
    "title": "Medical Billing for Clinics: Deposits, Pay Links & Patient Balances",
    "kind": "Guide"
   }
  ]
 },
 {
  "slug": "mern-stack-cms",
  "name": "MERN Stack CMS",
  "tagline": "NestJS, TypeORM, MySQL, and React CMS admin for posts, pages, menus, media, and comments—a WordPress-style back office on a modern JavaScript stack.",
  "pills": [
   "Web",
   "Software"
  ],
  "image": "/images/portfolio/mern-stack-cms.png",
  "overview": "MERN Stack CMS: a NestJS, TypeORM, and MySQL API with a React admin for posts, pages, menus, media, and comments. A practical WordPress-style back office built on NestJS and MySQL.",
  "industry": "WordPress-inspired CMS admin (NestJS + MySQL)",
  "stack": "NestJS, TypeORM, MySQL, React",
  "servicesLabel": "Software Development, Web Development",
  "background": [
   "Many teams want a WordPress-like back office—posts, pages, menus, media, comments, roles—without committing to PHP or a hosted WordPress stack. Tekvers delivered that admin experience as a NestJS REST API paired with a React single-page application, offering two UI surfaces: a standard CMS workspace for everyday editors and an enhanced admin panel for administrators.",
   "The platform pairs the familiar JavaScript front-end experience with a structured relational backend: persistence runs on MySQL through TypeORM, and the API is built with NestJS for clear modules and maintainability. Seeded demo content, interactive Swagger API documentation, and a health check make the system easy to evaluate, onboard, and operate.",
   "Users carry roles (admin, editor, author, subscriber), and the content model covers the entities editorial teams rely on daily—posts with categories and statuses, SEO-ready pages, hierarchical menus, a media library, and moderated, threaded comments."
  ],
  "challenge": [
   "Content teams needed a documented CMS admin API and a React dashboard for managing their core content entities—a familiar WordPress-style workflow on a modern, typed JavaScript stack."
  ],
  "solution": [
   "MERN Stack CMS: a NestJS, TypeORM, and MySQL API with a React admin for posts, pages, menus, media, and comments.",
   "A practical WordPress-style back office built on NestJS and MySQL."
  ],
  "steps": [
   {
    "title": "Modular API and SPA architecture",
    "body": "A NestJS API organized into domain modules with TypeORM entities for each CMS area, alongside a React application with dedicated views for the dashboard, posts, pages, media, comments, menus, and admin widgets."
   },
   {
    "title": "Content model first",
    "body": "Posts (CRUD, search, slugs, statuses, view counts, categories), pages (SEO fields, page types, menu flag), hierarchical menus and menu items, media uploads via Multer, and comments with approve/spam/like actions and nested replies."
   },
   {
    "title": "Developer-friendly operations",
    "body": "Swagger documentation, a health endpoint, and seeded sample content let teams explore the API, demo the admin, and extend the platform with confidence."
   }
  ],
  "delivered": [
   "NestJS REST API with TypeORM/MySQL and JWT login, registration, and profile",
   "React CMS SPA plus an enhanced admin panel for the admin role",
   "Posts, pages, categories, media, comments, and menus/menu-items CRUD",
   "CMS dashboard statistics and an admin analytics page",
   "User management with role assignment",
   "Interactive Swagger API documentation and a health check endpoint",
   "Development database seeding (admin user and sample content)"
  ],
  "outcomes": [
   "A workable WordPress-style admin CMS on NestJS and MySQL",
   "Two admin experiences: day-to-day content editing and enhanced admin widgets",
   "A clear, documented API that is straightforward to extend"
  ],
  "outcomeNote": "Stakeholders get a real content back office they can run, demo, and grow—combining familiar CMS workflows with a typed, modular NestJS and MySQL foundation.",
  "tech": [
   "NestJS",
   "TypeORM",
   "MySQL",
   "React",
   "JWT",
   "Swagger"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/mern-stack-cms-stack-guide",
    "title": "Choosing a Tech Stack for WordPress-inspired CMS admin (NestJS + MySQL) in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/mern-stack-cms-checklist-guide",
    "title": "WordPress-inspired CMS admin (NestJS + MySQL) Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/mern-stack-cms-buyers-guide-guide",
    "title": "WordPress-inspired CMS admin (NestJS + MySQL) Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/mern-stack-cms-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building WordPress-inspired CMS admin (NestJS + MySQL)",
    "kind": "Article"
   },
   {
    "href": "/blog/mern-stack-cms-roi-2026",
    "title": "ROI of WordPress-inspired CMS admin (NestJS + MySQL): Outcomes Patterned After MERN Stack CMS",
    "kind": "Article"
   },
   {
    "href": "/blog/mern-stack-cms-architecture-2026",
    "title": "Architecture Lessons from MERN Stack CMS: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/mern-stack-cms-playbook-2026",
    "title": "MERN Stack CMS: WordPress-inspired CMS admin (NestJS + MySQL) Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "motion-brand-website",
  "name": "Motion Brand Website",
  "tagline": "GSAP and Framer Motion brand site with scroll-driven storytelling.",
  "pills": [
   "Web",
   "UI/UX"
  ],
  "image": "/images/portfolio/synovo-labs.png",
  "overview": "Motion Brand Website: GSAP and Framer Motion brand site with scroll-driven storytelling. A memorable first-viewport brand presence with a video hero and GSAP entrance.",
  "industry": "Animated marketing site",
  "stack": "Next.js, GSAP, Framer Motion, TypeScript",
  "servicesLabel": "Web Development, UI/UX Design",
  "background": [
   "Premium agency brands need a first scroll that feels cinematic—motion as hierarchy, not decoration—while staying a single, maintainable marketing surface. Tekvers built the Synovo Labs agency presentation site on Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 3.4, GSAP 3.12, and Framer Motion 11. The same visual identity powers the Synovo Labs portfolio entry.",
   "The site is a focused, single-page experience with anchored sections that guide visitors through the agency's offering: AI development, web and mobile engineering, video and graphics, SEO, games, and medical billing. Every section is designed to communicate capability quickly and invite contact."
  ],
  "challenge": [
   "Static brochure layouts failed to communicate the agency's energy, while heavy animation demos often sacrifice structure.",
   "The brand needed a motion-led single-page site with genuine section-by-section storytelling."
  ],
  "solution": [
   "Motion Brand Website: GSAP and Framer Motion brand site with scroll-driven storytelling.",
   "A memorable first-viewport brand presence with a video hero and GSAP entrance."
  ],
  "steps": [
   {
    "title": "Motion as structure",
    "body": "A preloader waits for the page and hero video to be ready, then exits with a GSAP transition; the hero plays full-screen video; services use desktop flip cards and scroll-scaling; the technology and process sections use custom auto-advancing carousels."
   },
   {
    "title": "Lean content model",
    "body": "Six service cards, five portfolio highlights (Litter Busters, Snake Encounters, Level Head Contracting, Martin's Pressure Washing, James Wholesale Homes), curated testimonials, and Why Choose Us stats (100+ / 50+ / 5+ / 15+) are built directly into section components for speed and simplicity."
   },
   {
    "title": "Performance-minded polish",
    "body": "Animation is choreographed to load progressively, keeping the experience smooth on desktop and mobile while preserving clear section hierarchy."
   }
  ],
  "delivered": [
   "Next.js 15 single-page Synovo Labs marketing site",
   "GSAP preloader, hero, and scroll-driven section choreography",
   "Framer Motion interaction polish alongside Tailwind layout",
   "Services, Technology, How it works, Why choose us, Testimonials, Portfolio, About, and Contact sections",
   "Navbar with smooth-scroll anchors and logo swap on scroll",
   "Glow effect overlays and grouped footer navigation",
   "Contact section UI",
   "Chicago contact details: info@synovolabs.com · +1 (888) 581-1741"
  ],
  "outcomes": [
   "Memorable first-viewport brand presence with video hero and GSAP entrance",
   "Scroll storytelling that supports agency service discovery",
   "A focused motion-led marketing site that is easy to maintain"
  ],
  "outcomeNote": "The brand shows up as intentional and premium—motion creates hierarchy and keeps visitors engaged through the full story. Related deep dive: the Synovo Labs case study.",
  "tech": [
   "Next.js",
   "GSAP",
   "Framer Motion",
   "TypeScript",
   "Tailwind CSS"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/motion-brand-website-checklist-guide",
    "title": "Animated marketing site Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/motion-brand-website-buyers-guide-guide",
    "title": "Animated marketing site Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/motion-brand-website-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Animated marketing site",
    "kind": "Article"
   },
   {
    "href": "/blog/motion-brand-website-roi-2026",
    "title": "ROI of Animated marketing site: Outcomes Patterned After Motion Brand Website",
    "kind": "Article"
   },
   {
    "href": "/blog/motion-brand-website-architecture-2026",
    "title": "Architecture Lessons from Motion Brand Website: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/motion-brand-website-playbook-2026",
    "title": "Motion Brand Website: Animated marketing site Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "multi-channel-marketplace",
  "name": "Multi-Channel Marketplace",
  "tagline": "Dual Next.js storefronts and a NestJS/MongoDB API for Amazon-linked catalogs—shoppers browse on-site and buy on Amazon.",
  "pills": [
   "Web",
   "Software",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/shestrends.png",
  "overview": "Multi-Channel Marketplace: dual Next.js storefronts and a NestJS/MongoDB API for Amazon-linked catalogs—browse on-site, buy on Amazon. Deployed dual branded catalogs with shared backend data.",
  "industry": "Amazon-outbound catalog platform",
  "stack": "NestJS, Next.js, React, TypeScript",
  "servicesLabel": "Software Development, Web Development, Cloud & DevOps",
  "background": [
   "Some merchants want branded discovery and SEO landing pages while letting Amazon handle the purchase. Tekvers built a multi-site platform for Amazon-outbound product catalogs: shoppers browse fast Next.js storefronts and complete their purchase on Amazon through each product's linked listing.",
   "A shared NestJS 11 API manages the catalog, users, Cloudinary image uploads, and consent-aware analytics. An admin dashboard (Vite + TailAdmin) manages categories, products, and analytics. Two storefronts share the API, each with its own site identity: BUY4LOW (buy4low.com) and Garden & Farm Tools (gardenandfarmtools.com)."
  ],
  "challenge": [
   "Merchants needed branded multi-site catalogs with SEO landing pages and traffic insight, using Amazon's trusted checkout to complete each purchase."
  ],
  "solution": [
   "Multi-Channel Marketplace: dual Next.js storefronts and a NestJS/MongoDB API for Amazon-linked catalogs—browse on-site, buy on Amazon.",
   "Deployed dual branded catalogs with shared backend data."
  ],
  "steps": [
   {
    "title": "Outbound commerce model",
    "body": "Products carry pricing, SKU, stock, images, tags, brand, highlights, specifications, and an Amazon listing link. Storefront calls-to-action send shoppers straight to Amazon to buy."
   },
   {
    "title": "Multi-site identity",
    "body": "Analytics events (page views, clicks, outbound clicks, consent and location updates) use hashed IP addresses and a per-storefront site identifier, so admins can filter summaries by site."
   },
   {
    "title": "SEO and content surfaces",
    "body": "Programmatic local landing pages, keyword-driven blog guides, sitemaps, robots rules, and llms.txt. BUY4LOW also includes a contact page with SMTP email delivery."
   }
  ],
  "delivered": [
   "NestJS 11 API: auth, users and addresses, categories, products, uploads, analytics, Swagger docs",
   "BUY4LOW Next.js 16 storefront with SMTP-powered contact form",
   "Garden & Farm Tools Next.js 16 storefront",
   "Vite React admin (TailAdmin) for catalog and analytics",
   "Cloudinary multipart image upload (up to 5 MB)",
   "Consent and cookie flows feeding visitor consent records",
   "Seed scripts for the admin user and products"
  ],
  "outcomes": [
   "Deployed dual branded catalogs with shared backend data",
   "Documented public and admin APIs; Amazon handles purchase completion",
   "Analytics separated per storefront with privacy-aware IP hashing"
  ],
  "outcomeNote": "Operators get multi-channel Amazon merchandising—SEO and brand control on their own domains—while relying on Amazon's checkout and fulfillment to close every sale.",
  "tech": [
   "NestJS",
   "Next.js",
   "React",
   "TypeScript",
   "MongoDB",
   "Cloudinary",
   "JWT",
   "Vite"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   }
  ],
  "reading": [
   {
    "href": "/guides/multi-channel-marketplace-stack-guide",
    "title": "Choosing a Tech Stack for Amazon-outbound catalog platform in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/multi-channel-marketplace-checklist-guide",
    "title": "Amazon-outbound catalog platform Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/multi-channel-marketplace-buyers-guide-guide",
    "title": "Amazon-outbound catalog platform Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/multi-channel-marketplace-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Amazon-outbound catalog platform",
    "kind": "Article"
   },
   {
    "href": "/blog/multi-channel-marketplace-roi-2026",
    "title": "ROI of Amazon-outbound catalog platform: Outcomes Patterned After Multi-Channel Marketplace",
    "kind": "Article"
   },
   {
    "href": "/blog/multi-channel-marketplace-architecture-2026",
    "title": "Architecture Lessons from Multi-Channel Marketplace: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/multi-channel-marketplace-playbook-2026",
    "title": "Multi-Channel Marketplace: Amazon-outbound catalog platform Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "multivendor-marketplace",
  "name": "Multivendor Marketplace",
  "tagline": "Next.js 15 App Router foundation for a multi-vendor marketplace—shopper, vendor, and admin information architecture ready for growth.",
  "pills": [
   "UI/UX",
   "Software"
  ],
  "image": "/images/portfolio/shestrends.png",
  "overview": "Multivendor Marketplace: a Next.js 15 App Router foundation for a multi-vendor marketplace with routes and site chrome in place. Clear extension points for catalog, auth, and seller tooling.",
  "industry": "Marketplace UI foundation",
  "stack": "Next.js, React, TypeScript",
  "servicesLabel": "Software Development, UI/UX Design",
  "background": [
   "A retail operator planning a multi-vendor marketplace needed to establish the shape of the product before investing in full commerce features. Tekvers delivered an early-stage Next.js application titled \"Ecommerce Marketplace,\" laying out the complete route structure and site chrome for shoppers, vendors, and administrators.",
   "The foundation includes a home page, FAQ, policy pages, and product detail routes, giving the team a navigable model of the marketplace to use in design and product workshops and a clean structure for catalog, cart, checkout, and seller features to be built into."
  ],
  "challenge": [
   "The operator wanted a navigable information architecture for shopper, vendor, and admin areas so subsequent product work could attach to a well-defined route structure."
  ],
  "solution": [
   "Multivendor Marketplace: a Next.js 15 App Router foundation for a multi-vendor marketplace with routes and site chrome in place.",
   "Clear extension points for catalog, auth, and seller tooling."
  ],
  "steps": [
   {
    "title": "Route information architecture first",
    "body": "File-based pages define Shop, Wishlist, Cart, Account, About, Policies, FAQ, and Contact, plus dedicated vendor, admin, login, and registration areas."
   },
   {
    "title": "Static content sections",
    "body": "The FAQ ships three expandable Q&As; five policy pages are mapped by slug; product detail pages resolve by URL slug, ready for catalog data."
   },
   {
    "title": "Theme-ready design system",
    "body": "Design tokens via CSS variables and automatic light/dark modes through the user's system preference keep the UI consistent as features grow."
   }
  ],
  "delivered": [
   "Next.js 15 App Router layout with brand, header navigation, and footer",
   "Home welcome section linking to Shop and About",
   "FAQ (three items) and five policy pages",
   "Product detail route by slug",
   "Route structure for cart, wishlist, checkout steps, auth, account, vendor, and admin",
   "CSS variables for background, foreground, muted, primary, and accent colors"
  ],
  "outcomes": [
   "Clear extension points for catalog, auth, and seller tooling",
   "A navigable foundation for design and product workshops",
   "Shared understanding of the marketplace structure across stakeholders"
  ],
  "outcomeNote": "The business can grow from information architecture to full implementation without reworking its route structure—each new feature has a defined home from day one.",
  "tech": [
   "Next.js",
   "React",
   "TypeScript"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/multivendor-marketplace-stack-guide",
    "title": "Choosing a Tech Stack for Marketplace UI platform in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/multivendor-marketplace-checklist-guide",
    "title": "Marketplace UI platform Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/multivendor-marketplace-buyers-guide-guide",
    "title": "Marketplace UI platform Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/multivendor-marketplace-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Marketplace UI Platform",
    "kind": "Article"
   },
   {
    "href": "/blog/multivendor-marketplace-roi-2026",
    "title": "ROI of Marketplace UI Platform: Outcomes Patterned After Multivendor Marketplace",
    "kind": "Article"
   },
   {
    "href": "/blog/multivendor-marketplace-architecture-2026",
    "title": "Architecture Lessons from Multivendor Marketplace: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/multivendor-marketplace-playbook-2026",
    "title": "Multivendor Marketplace: Marketplace UI Platform Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "noblepos",
  "name": "NoblePOS",
  "tagline": "Multi-tenant retail POS and back-office ERP—ASP.NET Core API, SQL Server, Vue 2 SPA, and an optional Electron desktop app.",
  "pills": [
   "Software",
   "ERP"
  ],
  "image": "/images/portfolio/noblepos.png",
  "overview": "NoblePOS: multi-tenant retail POS and back-office ERP—ASP.NET Core API, SQL Server, Vue 2 SPA, and optional Electron. A dual-surface retail model: in-store Electron terminals and a web back office on one domain model.",
  "industry": "Retail POS system",
  "stack": "ASP.NET Core 2.2, EF Core, SQL Server, MediatR/CQRS",
  "servicesLabel": "ERP & Digital Transformation, Software Development",
  "liveUrl": "https://noblepos.com",
  "liveLabel": "noblepos.com",
  "background": [
   "Retail counters need POS software that keeps up with busy hardware—terminals, barcodes, receipts—while managers need inventory, purchasing, and accounting off the floor. NoblePOS is a multi-tenant point-of-sale and business management system built on an ASP.NET Core 2.2 REST API, clean-architecture Domain/Business/Persistence layers with MediatR CQRS, SQL Server via EF Core, and a Vue 2 single-page application.",
   "An optional Electron desktop shell turns the web app into a dedicated in-store terminal, and full English/Arabic localization serves multi-market retailers. One domain model powers both the counter and the back office, so stock and finance stay in sync across companies and locations."
  ],
  "challenge": [
   "Retail businesses needed integrated POS, inventory, purchasing, and accounting across companies and locations—with desktop-friendly terminals and a bilingual UI—without splitting stock data across separate tools."
  ],
  "solution": [
   "NoblePOS: multi-tenant retail POS and back-office ERP—ASP.NET Core API, SQL Server, Vue 2 SPA, and optional Electron.",
   "A dual-surface retail model: in-store Electron terminals and a web back office on one domain model."
  ],
  "steps": [
   {
    "title": "Clean architecture and multi-tenancy",
    "body": "Domain, Business (CQRS/MediatR), Persistence, and API layers; soft-delete and company-scoped tenant filtering; a multi-company user hierarchy from platform admin down to store users."
   },
   {
    "title": "Retail operations",
    "body": "POS day start/close, counters and terminals, sales (hold, paid, credit, and return flows), cash customers, sale payments and returns; purchases, purchase orders and returns, mobile orders; warehouses, stock adjustments, transfers, barcode/QR printing, and promotions."
   },
   {
    "title": "Back-office finance and HR",
    "body": "Chart of accounts, journals, payment vouchers, banks, and expenses; employee registration, departments, and designations; 15+ report screens; Arabic and English locales."
   }
  ],
  "delivered": [
   "ASP.NET Core 2.2 REST API with a broad set of retail and ERP endpoints",
   "EF Core/SQL Server persistence with soft-delete and company-level data isolation",
   "Secure login, two-factor authentication, and password reset by email",
   "Vue 2 + Bootstrap-Vue + Element UI SPA with Vuex and vue-i18n",
   "Optional Electron 13 desktop app for POS terminals",
   "Catalog (brand, color, size, unit, tax, category), inventory, purchasing, accounting, and HR modules"
  ],
  "outcomes": [
   "Dual-surface retail model: in-store Electron terminals and a web back office on one domain model",
   "Bilingual (English/Arabic) operational UI for multi-market retail",
   "A layered architecture ready for platform upgrades and new modules"
  ],
  "outcomeNote": "Retailers sell at the counter and manage stock and finance in the back office on a single stack—with one source of truth for inventory, purchasing, and accounting across every company and location.",
  "tech": [
   "ASP.NET Core 2.2",
   "EF Core",
   "SQL Server",
   "MediatR/CQRS",
   "JWT",
   "Vue 2",
   "Vuex",
   "Electron",
   "vue-i18n"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/noblepos-checklist-guide",
    "title": "Retail POS system Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/noblepos-buyers-guide-guide",
    "title": "Retail POS system Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/noblepos-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Retail POS system",
    "kind": "Article"
   },
   {
    "href": "/blog/noblepos-roi-2026",
    "title": "ROI of Retail POS system: Outcomes Patterned After NoblePOS",
    "kind": "Article"
   },
   {
    "href": "/blog/noblepos-architecture-2026",
    "title": "Architecture Lessons from NoblePOS: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/noblepos-playbook-2026",
    "title": "NoblePOS: Retail POS system Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "paper-company",
  "name": "Paper Company",
  "tagline": "Trade International / HP Papers Pakistan—Next.js marketing and shop, NestJS/MongoDB ecommerce API, and React admin with email-based order checkout.",
  "pills": [
   "Web"
  ],
  "image": "/images/portfolio/exaulted.png",
  "overview": "Paper Company: Trade International / HP Papers Pakistan—Next.js marketing and shop, NestJS/MongoDB API, and React admin with email order checkout. A credible corporate and shop presence for HP Papers distribution.",
  "industry": "Paper distributor website + ecommerce platform",
  "stack": "Next.js 14, NestJS 10, MongoDB, Mongoose",
  "servicesLabel": "Web Development",
  "background": [
   "Paper Company is the software platform for Trade International, the sole distributor of HP Papers in Pakistan (tradeinternational.net.pk). Tekvers delivered three coordinated applications: a Next.js 14 storefront, a NestJS 10 ecommerce API, and a React admin dashboard.",
   "The public site presents the company's divisions—trading, indenting, tenders, and HP Papers—alongside a shop experience for paper products with paper-specific attributes such as gsm, size, and sheet count. Orders are confirmed by email to the sales team, matching how a B2B paper distributor actually closes business. The NestJS API provides a full ecommerce resource model—products, cart, orders, coupons, payments, shipping, brands, and customers—giving the business a platform to grow its online sales."
  ],
  "challenge": [
   "A paper distributor needed a branded web presence covering its corporate divisions and HP Papers range, plus an ecommerce-ready admin and API platform to support online ordering."
  ],
  "solution": [
   "Paper Company: Trade International / HP Papers Pakistan—Next.js marketing and shop, NestJS/MongoDB API, and React admin with email order checkout.",
   "A credible corporate and shop presence for HP Papers distribution."
  ],
  "steps": [
   {
    "title": "Brand and shop experience",
    "body": "Home, about, contact, services, indenting, tenders, a dedicated HP Paper page, shop and product listings, and cart and checkout flows built around the paper catalog."
   },
   {
    "title": "Ecommerce API core",
    "body": "Products (including gsm, size, and sheets), cart, orders, coupons, payment records, shipping methods, brands, customers, and full authentication (register, login, password reset, change password), documented with Swagger."
   },
   {
    "title": "Admin operations",
    "body": "A React dashboard for managing products, product setup, orders, customers, analytics, and settings, giving staff one place to run the online channel."
   }
  ],
  "delivered": [
   "Next.js 14 Trade International / HP Papers Pakistan storefront",
   "NestJS 10 ecommerce API (products, cart, orders, coupons, payments, shipping, brands, customers, auth, health)",
   "React admin: products, product setup, orders, customers, analytics, settings",
   "Email order confirmation via SMTP",
   "Paper-specific product attributes (gsm, size, sheets)",
   "Multi-app deployment on Vercel for website, API, and dashboard"
  ],
  "outcomes": [
   "Credible corporate and shop presence for HP Papers distribution",
   "An ecommerce backend ready to expand online ordering",
   "A simple, email-first order flow aligned with B2B sales"
  ],
  "outcomeNote": "Trade International markets its divisions and paper range online and captures orders directly from the website—backed by an ecommerce platform that can grow with the business.",
  "tech": [
   "Next.js 14",
   "NestJS 10",
   "MongoDB",
   "Mongoose",
   "React (CRA)",
   "Tailwind",
   "JWT",
   "Nodemailer"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/paper-company-stack-guide",
    "title": "Choosing a Tech Stack for Paper distributor marketing + partial ecommerce stack in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/paper-company-checklist-guide",
    "title": "Paper distributor marketing + partial ecommerce stack Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/paper-company-buyers-guide-guide",
    "title": "Paper distributor marketing + partial ecommerce stack Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/paper-company-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Paper distributor marketing + partial ecommerce stack",
    "kind": "Article"
   },
   {
    "href": "/blog/paper-company-roi-2026",
    "title": "ROI of Paper distributor marketing + partial ecommerce stack: Outcomes Patterned After Paper Company",
    "kind": "Article"
   },
   {
    "href": "/blog/paper-company-architecture-2026",
    "title": "Architecture Lessons from Paper Company: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/paper-company-playbook-2026",
    "title": "Paper Company: Paper distributor marketing + partial ecommerce stack Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "payday-express",
  "name": "Payday Express",
  "tagline": "PaydayExpress.ca—Next.js marketing site and Express/MongoDB API for careers, an ATS interview pipeline, and CMS content.",
  "pills": [
   "Software",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/paydayexpress.png",
  "overview": "Payday Express: PaydayExpress.ca—Next.js marketing site and Express/MongoDB API for careers, an ATS interview pipeline, and CMS. A credible public brand plus hiring and content operations in one delivery.",
  "industry": "Financial services marketing + careers/CMS platform",
  "stack": "Next.js 14, Express, MongoDB, Mongoose",
  "servicesLabel": "Software Development, Cloud & DevOps",
  "liveUrl": "https://paydayexpress.ca",
  "liveLabel": "paydayexpress.ca",
  "background": [
   "Tekvers built a two-application platform for PaydayExpress.ca: an Express/MongoDB API and a Next.js 14 marketing site with an integrated staff dashboard. The public site presents payday and related loan products—personal, student, vacation, small business, medical, wedding, peer-to-peer, and more—with clear product pages and calculators.",
   "Behind a secure login, the staff dashboard runs careers and content operations: job postings, applications, interview candidates, testimonials, blog, news, team profiles, feedback, and email subscriptions. Career applications are submitted with resume uploads and optional email notifications to the hiring team."
  ],
  "challenge": [
   "A Canadian financial-services brand needed trustworthy marketing pages for its loan products, plus staff tooling to manage hiring and website content from one place."
  ],
  "solution": [
   "Payday Express: PaydayExpress.ca—Next.js marketing site and Express/MongoDB API for careers, an ATS interview pipeline, and CMS.",
   "A credible public brand plus hiring and content operations in one delivery."
  ],
  "steps": [
   {
    "title": "Marketing and operations in one platform",
    "body": "Loan product pages and calculators drive the public experience; careers and CMS pages pull live content from the API; the staff dashboard is role-gated so each team sees the tools it needs."
   },
   {
    "title": "ATS depth where it matters",
    "body": "Interview candidates move through stages with scheduling, feedback, skill ratings, decisions, offers, and communications—tracked by unique email across applications."
   },
   {
    "title": "Serverless-ready API",
    "body": "Swagger documentation, database readiness checks, and CORS configured for Vercel deployments and previews; career applications flow securely through the website's server layer."
   }
  ],
  "delivered": [
   "Next.js 14 marketing site (loan product pages, about, partners, privacy, blog, news, team, testimonials)",
   "Staff dashboard: applications, jobs, candidates and interviews, admin users, CMS modules",
   "Express API: auth, applications with resume upload, jobs, interview candidates, admin users",
   "CMS: testimonial moderation, feedback, team, blog and news publishing, email subscriptions",
   "Role model for admins, managers, and users; Swagger documentation"
  ],
  "outcomes": [
   "A credible public brand plus hiring and content operations in one delivery",
   "Role-gated careers and CMS tools for staff",
   "Architecture ready for Vercel-style hosting and scale"
  ],
  "outcomeNote": "Payday Express runs a trustworthy marketing presence alongside an operational ATS and CMS—helping the brand win customer trust and hire efficiently from a single platform.",
  "tech": [
   "Next.js 14",
   "Express",
   "MongoDB",
   "Mongoose",
   "JWT",
   "Nodemailer",
   "Multer",
   "Swagger",
   "Tailwind",
   "Recharts",
   "Vercel"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   }
  ],
  "reading": [
   {
    "href": "/guides/payday-express-stack-guide",
    "title": "Choosing a Tech Stack for Financial services marketing + careers/CMS platform in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/payday-express-checklist-guide",
    "title": "Financial services marketing + careers/CMS platform Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/payday-express-buyers-guide-guide",
    "title": "Financial services marketing + careers/CMS platform Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/payday-express-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Financial services marketing + careers/CMS platform",
    "kind": "Article"
   },
   {
    "href": "/blog/payday-express-roi-2026",
    "title": "ROI of Financial services marketing + careers/CMS platform: Outcomes Patterned After Payday Express",
    "kind": "Article"
   },
   {
    "href": "/blog/payday-express-architecture-2026",
    "title": "Architecture Lessons from Payday Express: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/payday-express-playbook-2026",
    "title": "Payday Express: Financial services marketing + careers/CMS platform Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "payday-website",
  "name": "Payday Website",
  "tagline": "Financial services platform with multi-step loan applications, calculators, and email integration",
  "pills": [
   "Software"
  ],
  "image": "/images/portfolio/payday.png",
  "overview": "Financial services platform with multi-step loan applications, calculators, and email integration",
  "industry": "Custom software",
  "stack": "React.js, Node.js, Firebase, Tailwind CSS",
  "servicesLabel": "Software Development",
  "liveUrl": "https://paydayexpress.ca",
  "liveLabel": "paydayexpress.ca",
  "background": [
   "Payday Website operates in custom software. Before this build, teams relied on fragmented tools and manual coordination that slowed delivery, limited visibility, and made scaling harder as demand grew."
  ],
  "challenge": [
   "The client needed a production-ready solution for Payday Website."
  ],
  "solution": [
   "Financial services platform with multi-step loan applications, calculators, and email integration"
  ],
  "steps": [
   {
    "title": "Discovery & architecture",
    "body": "We mapped stakeholders, workflows, and constraints for Payday Website, then defined a pragmatic architecture that balanced speed-to-market with long-term maintainability."
   },
   {
    "title": "Iterative build & integration",
    "body": "Financial services platform with multi-step loan applications, calculators, and email integration"
   },
   {
    "title": "Hardening & launch",
    "body": "We validated performance, security, and operational readiness before go-live—documenting handoffs so internal teams could own the platform after launch."
   }
  ],
  "delivered": [
   "Delivered a production system tailored to business workflows—delivered as part of a structured rollout with stakeholder sign-off.",
   "Improved operational visibility and user experience—delivered as part of a structured rollout with stakeholder sign-off."
  ],
  "outcomes": [
   "Delivered a production system tailored to business workflows",
   "Improved operational visibility and user experience"
  ],
  "outcomeNote": "Together, these outcomes gave Payday Website a clearer operating model: faster execution, better visibility for leadership, and a technical base that supports the next phase of growth.",
  "tech": [
   "React.js",
   "Node.js",
   "Firebase",
   "Tailwind CSS"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": []
 },
 {
  "slug": "pharma-serialization-track-and-trace",
  "name": "Pharma Serialization & Track-and-Trace",
  "tagline": "Product authentication, serialization, and supply chain traceability",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/pharma-sterialization.jpeg",
  "overview": "Pharma Serialization & Track-and-Trace: product authentication, serialization, and supply chain traceability. Improved product security and counterfeit protection.",
  "industry": "Pharmaceutical & Life Sciences",
  "stack": ".NET Core, React.js, SQL Server, QR Technologies",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Pharmaceutical manufacturers face growing pressure to prove that every pack reaching a patient is genuine. Regulators require serialization, distributors expect traceable batches, and recalls must be fast and precise.",
   "Pharma Serialization & Track-and-Trace is Tekvers' solution for pharmaceutical and life sciences manufacturers that must authenticate products, generate unique identifiers, manage aggregation, and trace supply chains end-to-end. It is designed to integrate with production and packaging lines and with the manufacturer's ERP."
  ],
  "challenge": [
   "Counterfeit medicine prevention requirements; regulatory serialization compliance; limited supply chain visibility; product recall and traceability challenges."
  ],
  "solution": [
   "Pharma Serialization & Track-and-Trace: product authentication, serialization, and supply chain traceability.",
   "Improved product security and counterfeit protection."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "Document pharmaceutical workflows, data sources, and approval paths; define module scope and success metrics for serialization and recall readiness."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of serialization, aggregation, authentication portal, and traceability capabilities with master data migration, training, and UAT aligned to production calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare, real-time monitoring, ERP integration, and mobile verification extensions as needed."
   }
  ],
  "delivered": [
   "Product serialization and unique QR code generation",
   "Aggregation management",
   "Product authentication and verification portal",
   "Supply chain traceability and batch tracking",
   "Recall management and regulatory reporting",
   "Real-time monitoring and ERP integration"
  ],
  "outcomes": [
   "Improved product security and counterfeit protection",
   "Enhanced regulatory compliance posture",
   "Complete product traceability for leadership and regulators",
   "Better supply chain visibility",
   "Increased consumer confidence via authentication checks"
  ],
  "outcomeNote": "Pharma Serialization & Track-and-Trace gives life sciences teams a unified operating model for product authentication and recall-ready supply chain visibility—protecting patients, brands, and regulatory standing.",
  "tech": [
   ".NET Core",
   "React.js",
   "SQL Server",
   "QR Technologies",
   "Mobile Apps",
   "REST APIs"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/pharma-serialization-track-and-trace-checklist-guide",
    "title": "Pharmaceutical & Life Sciences Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/pharma-serialization-track-and-trace-buyers-guide-guide",
    "title": "Pharmaceutical & Life Sciences Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/pharma-serialization-track-and-trace-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Pharmaceutical & Life Sciences",
    "kind": "Article"
   },
   {
    "href": "/blog/pharma-serialization-track-and-trace-roi-2026",
    "title": "ROI of Pharmaceutical & Life Sciences: Outcomes Patterned After Pharma Serialization & Track-and-Trace",
    "kind": "Article"
   },
   {
    "href": "/blog/pharma-serialization-track-and-trace-architecture-2026",
    "title": "Architecture Lessons from Pharma Serialization & Track-and-Trace: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/pharma-serialization-track-and-trace-playbook-2026",
    "title": "Pharma Serialization & Track-and-Trace: Pharmaceutical & Life Sciences Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "pharmaceutical-erp",
  "name": "Pharmaceutical ERP",
  "tagline": "Integrated ERP for pharma production, quality, compliance, and distribution",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/pharmaceutical-erp.jpeg",
  "overview": "Pharmaceutical ERP: integrated ERP for pharma production, quality, compliance, and distribution. Improved production efficiency.",
  "industry": "Pharmaceutical & Life Sciences",
  "stack": "React.js, .NET Core, SQL Server, Flutter",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Pharmaceutical manufacturers run some of the most demanding operations in industry: formula-driven batch production, rigorous quality control, strict expiry management, and regulated distribution. Tekvers' Pharmaceutical ERP brings formula, batch, QA, inventory, and distribution management into one integrated system built for life sciences manufacturers."
  ],
  "challenge": [
   "Complex batch manufacturing and validation; stringent quality and regulatory compliance; product traceability and recall management; inventory and expiry date control; limited operational visibility and delayed reporting."
  ],
  "solution": [
   "Pharmaceutical ERP: integrated ERP for pharma production, quality, compliance, and distribution.",
   "Improved production efficiency."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "Map batch manufacturing, QA, warehouse, and distribution approval paths; define module scope and success metrics."
   },
   {
    "title": "Core module rollout",
    "body": "Phased delivery of formula/recipe, batch control, QC, inventory, and sales/distribution with master data migration and UAT."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Hypercare, executive dashboards, regulatory compliance monitoring, and serialization integration."
   }
  ],
  "delivered": [
   "Formula & recipe management",
   "Batch manufacturing control and production scheduling",
   "Quality assurance and in-process QC",
   "Batch traceability and expiry monitoring",
   "Inventory & warehouse management",
   "Sales & distribution management",
   "Executive dashboards and regulatory compliance monitoring"
  ],
  "outcomes": [
   "Improved production efficiency",
   "Stronger quality compliance",
   "Complete product traceability",
   "Better inventory and expiry control",
   "Faster management reporting"
  ],
  "outcomeNote": "Pharmaceutical ERP gives life sciences manufacturers a single operating model for regulated production and distribution—improving control, compliance, and visibility from formula to customer.",
  "tech": [
   "React.js",
   ".NET Core",
   "SQL Server",
   "Flutter",
   "Cloud & On-Premise"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/pharmaceutical-erp-stack-guide",
    "title": "Choosing a Tech Stack for Pharmaceutical & Life Sciences in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/pharmaceutical-erp-checklist-guide",
    "title": "Pharmaceutical & Life Sciences Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/pharmaceutical-erp-buyers-guide-guide",
    "title": "Pharmaceutical & Life Sciences Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/pharmaceutical-erp-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Pharmaceutical & Life Sciences",
    "kind": "Article"
   },
   {
    "href": "/blog/pharmaceutical-erp-roi-2026",
    "title": "ROI of Pharmaceutical & Life Sciences: Outcomes Patterned After Pharmaceutical ERP",
    "kind": "Article"
   },
   {
    "href": "/blog/pharmaceutical-erp-architecture-2026",
    "title": "Architecture Lessons from Pharmaceutical ERP: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/pharmaceutical-erp-playbook-2026",
    "title": "Pharmaceutical ERP: Pharmaceutical & Life Sciences Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "portfolio-website",
  "name": "Portfolio Website",
  "tagline": "Next.js portfolio and lead-gen site with programmatic service×city SEO, SMTP contact, and a visitor engagement dashboard.",
  "pills": [
   "Web",
   "UI/UX"
  ],
  "image": "/images/portfolio/portfolio-website.png",
  "overview": "Portfolio Website: Next.js portfolio and lead-gen site with programmatic service×city SEO, SMTP contact, and a MongoDB visitor engagement dashboard. Rankable service and location coverage without CMS overhead.",
  "industry": "Professional developer portfolio",
  "stack": "Next.js 16, React 18, Tailwind CSS, Framer Motion",
  "servicesLabel": "Web Development, UI/UX Design",
  "liveUrl": "https://osamaqaseem.online",
  "liveLabel": "osamaqaseem.online",
  "background": [
   "This portfolio and lead-generation site showcases Muhammad Osama Qaseem's AI automation and full-stack development services. It combines a marketing homepage (About, Experience, Services, Projects, Tech stacks, Specializations, Blog, Contact—with tailored desktop and mobile layouts), programmatic service and city SEO pages, blog, guides, and tech content, an email contact form, and a MongoDB-backed visitor engagement dashboard.",
   "Content is managed as structured TypeScript data for speed and simplicity. The projects gallery features Velay, GT Estate, Strikers Gear, DEGN DApp, Synovo Labs, Softlogix, Punjab AC, NoblePOS, and more, and the site publishes llms.txt so AI assistants can understand its services."
  ],
  "challenge": [
   "A specialist developer needed a credible public portfolio that ranks for service-by-location searches, captures inbound leads by email, and shows which visits engage—without the overhead of a full CMS."
  ],
  "solution": [
   "Portfolio Website: Next.js portfolio and lead-gen site with programmatic service×city SEO, SMTP contact, and a MongoDB visitor engagement dashboard.",
   "Rankable service and location coverage without CMS overhead."
  ],
  "steps": [
   {
    "title": "Programmatic SEO content model",
    "body": "Structured service, city, location, blog, guide, and tech data drive dynamic service-by-city pages and content routes, with sitemaps, robots rules, and llms.txt generated automatically."
   },
   {
    "title": "Lead capture",
    "body": "A validated contact form (name, email, subject, message) delivers inquiries straight to the inbox via SMTP."
   },
   {
    "title": "First-party engagement insight",
    "body": "Session tracking, landing-page attribution, page engagement, and tracked links feed a private dashboard that shows which visits turn into contact intent."
   }
  ],
  "delivered": [
   "Next.js 16 App Router portfolio and marketing site",
   "Services index and detail pages plus service×city programmatic pages",
   "Projects gallery",
   "Blog, guides, tech, FAQ, about, and contact pages",
   "SMTP contact form; MongoDB-backed engagement tracking and dashboard",
   "Framer Motion, Geist, and Tailwind UI; automatic sitemap, robots, and llms.txt generation"
  ],
  "outcomes": [
   "Rankable service and location coverage without CMS overhead",
   "Measurable inbound leads via email and the engagement dashboard",
   "Portfolio proof points tied to real client and marketing builds"
  ],
  "outcomeNote": "Prospects see skills, projects, and local service pages in one fast Next.js experience—while the owner sees which visits convert into real inquiries.",
  "tech": [
   "Next.js 16",
   "React 18",
   "Tailwind CSS",
   "Framer Motion",
   "MongoDB",
   "Nodemailer",
   "TypeScript"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/portfolio-website-stack-guide",
    "title": "Choosing a Tech Stack for Professional developer portfolio in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/portfolio-website-checklist-guide",
    "title": "Professional developer portfolio Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/portfolio-website-buyers-guide-guide",
    "title": "Professional developer portfolio Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/portfolio-website-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Professional developer portfolio",
    "kind": "Article"
   },
   {
    "href": "/blog/portfolio-website-roi-2026",
    "title": "ROI of Professional developer portfolio: Outcomes Patterned After Portfolio Website",
    "kind": "Article"
   },
   {
    "href": "/blog/portfolio-website-architecture-2026",
    "title": "Architecture Lessons from Portfolio Website: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/portfolio-website-playbook-2026",
    "title": "Portfolio Website: Professional developer portfolio Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "pos",
  "name": "POS",
  "tagline": "Checkout that connects to your CRM — not another silo.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/noblepos.png",
  "overview": "Front-of-house teams need a fast, reliable checkout flow — open a register, ring up products, take payment, and close the session with a clean audit trail. Sales at the register should also update the customer record in CRM, and appointment deposits from scheduling should flow into the right tender without manual re-entry. POS is a standalone NestJS + Next.js product with its own API, portal, billing SKU, and schema prefix pos_. It delivers register → session → cart → sale → invoice with webhooks for scheduling collect-payment and optional CRM sale notifications — without shared databases across suite products.",
  "industry": "Retail & Front-of-House Sales",
  "stack": "NestJS API, Next.js portal, TypeScript contracts, PostgreSQL / Supabase (pos_* schema)",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "POS serves retail & front-of-house sales organizations that need integrated operations—not disconnected spreadsheets and siloed departments. Front-of-house teams need a fast, reliable checkout flow — open a register, ring up products, take payment, and close the session with a clean audit trail. Sales at the register should also update the customer record in CRM, and appointment deposits from scheduling should flow into the right tender without manual re-entry. POS is a standalone NestJS + Next.js product with its own API, portal, billing SKU, and schema prefix pos_. It delivers register → session → cart → sale → invoice with webhooks for scheduling collect-payment and optional CRM sale notifications — without shared databases across suite products."
  ],
  "challenge": [
   "Walk-in retail sales never appear on the customer timeline in CRM — reps sell blind Scheduling collects a deposit, but front desk re-keys it at checkout Open registers without proper close procedures create cash discrepancies POS shows stale stock because inventory lives elsewhere without links Sales happen at the register; invoicing becomes a separate afternoon task"
  ],
  "solution": [
   "Front-of-house teams need a fast, reliable checkout flow — open a register, ring up products, take payment, and close the session with a clean audit trail.",
   "Sales at the register should also update the customer record in CRM, and appointment deposits from scheduling should flow into the right tender without manual re-entry. POS is a standalone NestJS + Next.js product with its own API, portal, billing SKU, and schema prefix pos_. It delivers register → session → cart → sale → invoice with webhooks for scheduling collect-payment and optional CRM sale notifications — without shared databases across suite products."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "We documented current retail & front-of-house sales workflows, data sources, and approval paths—then defined module scope and success metrics for POS."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of POS capabilities with master data migration, user training, and UAT cycles aligned to operational calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare support, executive dashboards, and a backlog for automation, mobile extensions, and analytics."
   }
  ],
  "delivered": [
   "Registers and sessions — open/close with float tracking, multiple registers per location",
   "Product catalog — pricing, categories, inventory view, customer lookup at checkout",
   "Carts and tenders — build, hold, complete with multiple tender types and sales history",
   "Sales invoices — generate from completed sales with list and detail in the portal",
   "Scheduling integration — collect-payment webhook for appointment-driven payments",
   "CRM integration — optional sale-completed notifications without shared tables"
  ],
  "outcomes": [
   "Complete register-to-sale checkout flow in one product",
   "CRM and scheduling integration via webhooks — no shared DB tables",
   "Hold carts to serve multiple clients smoothly during peak hours",
   "Standalone API, portal, and data store — entitle POS without CRM if needed",
   "Session open/close discipline reduces cash discrepancies",
   "Invoices generated from completed sales in the same workflow"
  ],
  "outcomeNote": "POS gives retail & front-of-house sales teams a single operating system for the workflows that matter—visibility for leadership, structure for operators, and a foundation for the next phase of growth.",
  "tech": [
   "NestJS API",
   "Next.js portal",
   "TypeScript contracts",
   "PostgreSQL / Supabase (pos_* schema)",
   "JSON file store (local dev)",
   "Outbound webhooks (CRM)",
   "Inbound webhooks (scheduling collect-payment)"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/suite-platform-buyers-guide",
    "title": "Multi-Product Suite Gateway: Buyer's Guide for Identity, Entitlements & Handoff",
    "kind": "Guide"
   },
   {
    "href": "/guides/medical-billing-clinics",
    "title": "Medical Billing for Clinics: Deposits, Pay Links & Patient Balances",
    "kind": "Guide"
   },
   {
    "href": "/guides/pos-buyers-guide",
    "title": "POS Buyer's Guide: Registers, Checkout, CRM & Scheduling Integrations",
    "kind": "Guide"
   }
  ]
 },
 {
  "slug": "printing-packaging-erp",
  "name": "Printing & Packaging ERP",
  "tagline": "ERP for estimation, job costing, production, and dispatch operations",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/exaulted.png",
  "overview": "Printing & Packaging ERP: ERP for estimation, job costing, production, and dispatch operations. It links each quotation to the job order, material plan, production cost, and final delivery.",
  "industry": "Printing & Packaging",
  "stack": "React.js, .NET Core, SQL Server, Flutter",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Printing and packaging converters run on tight margins. Every job has a different mix of substrates, inks, plates, and machine time, and a quote that misses any of these costs money. Tekvers' Printing & Packaging ERP is built for this kind of operation and connects estimation, production, inventory, and dispatch in one system instead of separate spreadsheets."
  ],
  "challenge": [
   "Complex job costing and production estimation; multiple production stages; raw material and packaging inventory control; production scheduling and machine utilization; delivery commitments and order tracking."
  ],
  "solution": [
   "Printing & Packaging ERP: ERP for estimation, job costing, production, and dispatch operations.",
   "It links each quotation to the job order, material plan, production cost, and final delivery."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "Document quotation-to-dispatch workflows, machine/material data sources, and approval paths; define module scope and success metrics."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of estimation, job orders, MRP, inventory, costing, QA, and dispatch with master data migration and UAT."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Hypercare, BI/executive dashboards, and a roadmap for Flutter mobile extensions."
   }
  ],
  "delivered": [
   "Quotation & estimation management",
   "Job order and production planning",
   "Material requirement planning (MRP)",
   "Paper, ink & raw material management",
   "Production costing and job-wise cost analysis",
   "Quality assurance, dispatch, and BI reporting"
  ],
  "outcomes": [
   "Improved production planning and scheduling",
   "More accurate job costing",
   "Enhanced inventory visibility",
   "Reduced production delays and wastage",
   "Improved order fulfillment"
  ],
  "outcomeNote": "Printing & Packaging ERP gives converters one operating model from quote to dispatch, so they can price jobs with confidence, plan machine time, and meet delivery commitments.",
  "tech": [
   "React.js",
   ".NET Core",
   "SQL Server",
   "Flutter",
   "Power BI",
   "REST APIs"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/printing-packaging-erp-checklist-guide",
    "title": "Printing & Packaging Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/printing-packaging-erp-buyers-guide-guide",
    "title": "Printing & Packaging Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/printing-packaging-erp-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Printing & Packaging",
    "kind": "Article"
   },
   {
    "href": "/blog/printing-packaging-erp-roi-2026",
    "title": "ROI of Printing & Packaging: Outcomes Patterned After Printing & Packaging ERP",
    "kind": "Article"
   },
   {
    "href": "/blog/printing-packaging-erp-architecture-2026",
    "title": "Architecture Lessons from Printing & Packaging ERP: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/printing-packaging-erp-playbook-2026",
    "title": "Printing & Packaging ERP: Printing & Packaging Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "project-client-management",
  "name": "Project & Client Management",
  "tagline": "React + Express + MongoDB system for clients, projects, tasks, time logs, invoices, templates, and Excel/PDF exports.",
  "pills": [
   "Software",
   "AI"
  ],
  "image": "/images/portfolio/crm-system.png",
  "overview": "Tekvers delivered a MERN-style (React + Express + MongoDB) delivery-ops app covering client → project → task → time → invoice, with role-based authorization, dashboard/calendar/reports, and file exports.",
  "industry": "Professional services platform",
  "stack": "MongoDB, Express, React, Node.js",
  "servicesLabel": "Software Development, CRM Integrations, Business Process Automation",
  "background": [
   "Agency-style teams juggle clients, projects, tasks, and billable hours across many tools. Tekvers built a full-stack Project Management System that brings that work into one place. It has role-based access for admins, managers, and employees, plus management of clients, projects, and tasks, time logging that rolls up into actual hours per task, and invoicing for managers.",
   "The platform also includes reusable project templates, an MUI dashboard with Recharts analytics, Excel and PDF exports, email notifications over SMTP, and real-time project events powered by Socket.IO."
  ],
  "challenge": [
   "Services firms tracked clients, projects, and billable time across chat, sheets, and email—invoicing lagged delivery, and managers lacked a live utilization view."
  ],
  "solution": [
   "Tekvers delivered a MERN-style (React + Express + MongoDB) delivery-ops app covering client → project → task → time → invoice, with role-based authorization, dashboard/calendar/reports, and file exports."
  ],
  "steps": [
   {
    "title": "Role-scoped delivery loop",
    "body": "Employees see their assigned projects, tasks, and time logs; managers and admins create projects, tasks, and invoices; admins manage user access and client records."
   },
   {
    "title": "Operational analytics",
    "body": "Dashboard charts for project/task status, priority, and hours; a calendar view for due dates; report summary cards with one-click Excel exports."
   },
   {
    "title": "Automation where it counts",
    "body": "Time-log entries keep task hours current automatically; project and task emails notify the team; real-time events broadcast project changes."
   }
  ],
  "delivered": [
   "Secure authentication and user management with account deactivation",
   "Clients, projects, and tasks management with statuses, priorities, and hours",
   "Time logging with automatic roll-up to task actuals",
   "Invoices module for admins and managers with automatic numbering",
   "Reusable project templates",
   "Dashboard, calendar, and reports; Excel and PDF exports",
   "File uploads, task comments, and real-time project events"
  ],
  "outcomes": [
   "End-to-end delivery ops from client through invoice on one stack",
   "Distinct personas with enforced permissions",
   "Charting and exports without a separate BI tool"
  ],
  "outcomeNote": "Internal teams replaced scattered spreadsheets with a role-aware operations console. They can now see utilization, billable time, and invoicing status in one place.",
  "tech": [
   "MongoDB",
   "Express",
   "React",
   "Node.js",
   "TypeScript",
   "MUI",
   "Recharts",
   "Socket.IO",
   "ExcelJS",
   "PDFKit"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/crm-integrations",
    "label": "CRM Integrations"
   },
   {
    "href": "/services/business-process-automation",
    "label": "Business Process Automation"
   }
  ],
  "reading": [
   {
    "href": "/guides/project-client-management-stack-guide",
    "title": "Choosing a Tech Stack for Professional services platform in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/project-client-management-checklist-guide",
    "title": "Professional services platform Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/project-client-management-buyers-guide-guide",
    "title": "Professional services platform Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/project-client-management-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Professional services platform",
    "kind": "Article"
   },
   {
    "href": "/blog/project-client-management-roi-2026",
    "title": "ROI of Professional services platform: Outcomes Patterned After Project & Client Management",
    "kind": "Article"
   },
   {
    "href": "/blog/project-client-management-architecture-2026",
    "title": "Architecture Lessons from Project & Client Management: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/project-client-management-playbook-2026",
    "title": "Project & Client Management: Professional services platform Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "hostel-property-management-system",
  "name": "Property & Resident Management System",
  "tagline": "Every bed. Every branch. One system.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/gt-estate.jpeg",
  "overview": "The operational backbone for hostels and multi-branch properties — from first inquiry to checkout, billing, security, and management reporting. One database, one workflow, one audit trail from lead to ledger.",
  "industry": "Hostels & Multi-Branch Housing",
  "stack": "React.js, Next.js, Node.js, PostgreSQL",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Property & Resident Management System serves hostels & multi-branch housing organizations that need integrated operations—not disconnected spreadsheets and siloed departments. The operational backbone for hostels and multi-branch properties — from first inquiry to checkout, billing, security, and management reporting. One database, one workflow, one audit trail from lead to ledger."
  ],
  "challenge": [
   "Juggling admissions, bed inventory, rent collection, electricity, maintenance, gate security, mess, and transport across disconnected tools Double-booked beds and billing that drifts from actual occupancy No single audit trail from lead intake through posted invoices and payments Gate logs, leave requests, and occupancy living in separate spreadsheets Electricity allocation disputes with residents every billing cycle Managers losing visibility across dozens of branches and cities"
  ],
  "solution": [
   "The operational backbone for hostels and multi-branch properties — from first inquiry to checkout, billing, security, and management reporting.",
   "One database, one workflow, one audit trail from lead to ledger."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "We documented current hostels & multi-branch housing workflows, data sources, and approval paths—then defined module scope and success metrics for Property & Resident Management System."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of Property & Resident Management System capabilities with master data migration, user training, and UAT cycles aligned to operational calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare support, executive dashboards, and a backlog for automation, mobile extensions, and analytics."
   }
  ],
  "delivered": [
   "Lead tracking, applications, waitlists, and official bed offers with real-time validation",
   "Bed-level inventory hierarchy with concurrency-safe reservations",
   "Occupancy vs physical presence — gate in/out does not free a bed",
   "Immutable invoice posting with payment allocation and deposit tracking",
   "Room-level electricity allocation with configurable rate rules",
   "Gate movement, leave requests, guest approvals, and incident management"
  ],
  "outcomes": [
   "Single source of truth for CRM, occupancy, finance, ops, security, and governance",
   "Bed-level precision for sell, reserve, and bill at the right granularity",
   "Audit-ready finance with reversal-based corrections—not silent edits",
   "Transparent utility billing residents actually understand",
   "Security connected to the resident record—not a separate logbook",
   "Enterprise depth with operator-friendly configuration across branches"
  ],
  "outcomeNote": "Property & Resident Management System gives hostels & multi-branch housing teams a single operating system for the workflows that matter—visibility for leadership, structure for operators, and a foundation for the next phase of growth.",
  "tech": [
   "React.js",
   "Next.js",
   "Node.js",
   "PostgreSQL",
   "Flutter",
   "REST APIs"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": []
 },
 {
  "slug": "punjab-ac",
  "name": "Punjab AC",
  "tagline": "Punjab Car AC—Next.js catalog site, React CMS admin, and Express/MongoDB API for automotive AC products, services, and content.",
  "pills": [
   "Web",
   "Software"
  ],
  "image": "/images/portfolio/punjabac.jpeg",
  "overview": "Punjab AC: Punjab Car AC—Next.js catalog site, React CMS admin, and Express/MongoDB API for automotive AC products, services, and content. Staff manage catalog and blog content from the admin dashboard.",
  "industry": "CMS with admin dashboard",
  "stack": "Next.js 14, React, Express, MongoDB",
  "servicesLabel": "Software Development, Web Development",
  "liveUrl": "https://punjabac.com",
  "liveLabel": "punjabac.com",
  "background": [
   "Punjab Car AC is a Lahore-based automotive air-conditioning specialist. It needed a website that shows its full range of products and services and that staff can update without a developer. Tekvers delivered a three-part platform: a Next.js 14 public catalog site, a React admin CMS, and an Express/MongoDB API.",
   "The platform covers products, services, blogs, categories, brands, product benefits, and vehicle manufacturers. Customers can contact the business and request quotes directly from the site, and the inquiries reach the team by email."
  ],
  "challenge": [
   "An automotive AC retailer/service business needed a public catalog and company presence plus a back office for products, services, blogs, brands, and inquiries—without the overhead of online payments."
  ],
  "solution": [
   "Punjab AC: Punjab Car AC—Next.js catalog site, React CMS admin, and Express/MongoDB API for automotive AC products, services, and content.",
   "Staff manage catalog and blog content from the admin dashboard."
  ],
  "steps": [
   {
    "title": "Catalog domain model",
    "body": "Products link to brands, categories, benefits, and vehicle manufacturers; services and blogs are first-class content with SEO-friendly URLs."
   },
   {
    "title": "Three-tier delivery",
    "body": "Separate public site, admin dashboard, and API let each layer be deployed and scaled on its own, and the business email is integrated for inquiries."
   },
   {
    "title": "Operator-friendly content management",
    "body": "Staff get a single dashboard to manage every catalog entity and review customer messages."
   }
  ],
  "delivered": [
   "Next.js public site: home, services, products, blogs, brands, contact, get-quote, company, team, clients, and sub-dealers pages",
   "React admin CMS: blogs, products, categories, brands, benefits, services, vehicle manufacturers, messages",
   "Express API covering catalog, content, inquiries, and contact",
   "Secure staff authentication and interactive API documentation",
   "Contact and quote emails via Nodemailer"
  ],
  "outcomes": [
   "Staff manage catalog and blog content independently from the admin dashboard",
   "Visitors filter products by category, brand, vehicle manufacturer, benefit, and search",
   "Customers get a clear route to request quotes and contact the business"
  ],
  "outcomeNote": "Punjab Car AC now presents its automotive AC products and services online on a modern three-tier platform, and the team keeps the catalog current without developer help.",
  "tech": [
   "Next.js 14",
   "React",
   "Express",
   "MongoDB",
   "Mongoose",
   "JWT",
   "Tailwind CSS",
   "Redux Toolkit",
   "Nodemailer"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/punjab-ac-stack-guide",
    "title": "Choosing a Tech Stack for CMS with admin dashboard in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/punjab-ac-checklist-guide",
    "title": "CMS with admin dashboard Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/punjab-ac-buyers-guide-guide",
    "title": "CMS with admin dashboard Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/punjab-ac-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building CMS with admin dashboard",
    "kind": "Article"
   },
   {
    "href": "/blog/punjab-ac-roi-2026",
    "title": "ROI of CMS with admin dashboard: Outcomes Patterned After Punjab AC",
    "kind": "Article"
   },
   {
    "href": "/blog/punjab-ac-architecture-2026",
    "title": "Architecture Lessons from Punjab AC: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/punjab-ac-playbook-2026",
    "title": "Punjab AC: CMS with admin dashboard Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "rbac-form-generator",
  "name": "RBAC Form Generator",
  "tagline": "TypeScript CLI that generates NestJS GraphQL + Mongoose form modules with built-in RBAC decorators from JSON schemas.",
  "pills": [
   "Software",
   "AI"
  ],
  "image": "/images/portfolio/mern-stack-cms.png",
  "overview": "RBAC Form Generator: TypeScript CLI that generates NestJS GraphQL + Mongoose form modules with role-based access decorators from JSON schemas, so form APIs are built consistently and quickly.",
  "industry": "Developer tooling",
  "stack": "NestJS, TypeScript, GraphQL, Mongoose",
  "servicesLabel": "Software Development, Business Process Automation",
  "background": [
   "Backend teams often rebuild the same form-driven CRUD APIs by hand, and each time the validation and access rules come out slightly different. Tekvers built nestjs-form-generator, a TypeScript CLI and library that reads a JSON form definition and generates a complete NestJS GraphQL + Mongoose module set: type, input, schema, service, resolver, and module.",
   "Every generated operation includes role-based access decorators, so the new modules plug straight into a team's existing authentication layer. Sample schemas for user profiles and vehicle services show the workflow from start to finish."
  ],
  "challenge": [
   "Teams repeatedly hand-coded CRUD form backends with inconsistent RBAC wiring across NestJS modules."
  ],
  "solution": [
   "RBAC Form Generator: TypeScript CLI that generates NestJS GraphQL + Mongoose form modules with role-based access decorators from JSON schemas, so form APIs are built consistently and quickly."
  ],
  "steps": [
   {
    "title": "Generation pipeline",
    "body": "A central generator coordinates six file generators and a validation mapper; CLI flags control output location, Swagger, validation, timestamps, and soft delete."
   },
   {
    "title": "RBAC by contract",
    "body": "Each generated resolver operation carries JWT and role guards, which integrate with the host application's auth module."
   },
   {
    "title": "Review-ready output",
    "body": "The generated TypeScript is readable and conventional, so squads can review and extend it like hand-written code."
   }
  ],
  "delivered": [
   "Installable nestjs-form-generator CLI",
   "Programmatic generator API with multi-schema support",
   "Field types: text, textarea, number, email, date/datetime, boolean, dropdown, file, phone, url, password",
   "Example schemas and a smoke-test script",
   "Optional Swagger property generation",
   "Usage documentation"
  ],
  "outcomes": [
   "Faster NestJS form API delivery from JSON definitions",
   "Consistent validation mapping across generated modules",
   "Uniform RBAC integration with existing auth"
  ],
  "outcomeNote": "Backend squads build form APIs faster and with consistent validation and access control, so engineers spend their time on business logic instead of repeated setup.",
  "tech": [
   "NestJS",
   "TypeScript",
   "GraphQL",
   "Mongoose",
   "class-validator",
   "CLI"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/business-process-automation",
    "label": "Business Process Automation"
   }
  ],
  "reading": [
   {
    "href": "/guides/rbac-form-generator-checklist-guide",
    "title": "Developer tooling Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/rbac-form-generator-buyers-guide-guide",
    "title": "Developer tooling Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/rbac-form-generator-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Developer tooling",
    "kind": "Article"
   },
   {
    "href": "/blog/rbac-form-generator-roi-2026",
    "title": "ROI of Developer tooling: Outcomes Patterned After RBAC Form Generator",
    "kind": "Article"
   },
   {
    "href": "/blog/rbac-form-generator-architecture-2026",
    "title": "Architecture Lessons from RBAC Form Generator: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/rbac-form-generator-playbook-2026",
    "title": "RBAC Form Generator: Developer tooling Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "real-estate-ai",
  "name": "Real Estate AI",
  "tagline": "AI voice for property acquisition and disposition — not clinic booking alone.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/gt-estate.jpeg",
  "overview": "Real estate operators running acquisition and disposition need AI voice that understands property leads, seller motivation, and appointment setting for site visits — not med spa consult booking scripts. Real Estate AI extends the production AI voice receptionist stack with a dedicated real-estate module: inbound clinic features remain, while acquisition → inventory → disposition outbound funnels, lead management, property records, campaigns, DNC management, bookings, and KPI dashboards serve real estate operators.",
  "industry": "Real Estate Operations",
  "stack": "NestJS API, Next.js portals, TypeScript, Voice AI integration",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Real Estate AI serves real estate operations organizations that need integrated operations—not disconnected spreadsheets and siloed departments. Real estate operators running acquisition and disposition need AI voice that understands property leads, seller motivation, and appointment setting for site visits — not med spa consult booking scripts. Real Estate AI extends the production AI voice receptionist stack with a dedicated real-estate module: inbound clinic features remain, while acquisition → inventory → disposition outbound funnels, lead management, property records, campaigns, DNC management, bookings, and KPI dashboards serve real estate operators."
  ],
  "challenge": [
   "Generic receptionist scripts confuse seller leads and buyer inquiries on property calls Wholesale acquisition leads live in one CRM; disposition marketing in another — no unified voice layer DNC and calling rules for real estate require dedicated management, not a repurposed clinic dialer Leads need to connect to addresses and deal stage — not appointment types and provider calendars Pilot testing lacks structure without UAT scripts and synthetic data for market validation"
  ],
  "solution": [
   "Real estate operators running acquisition and disposition need AI voice that understands property leads, seller motivation, and appointment setting for site visits — not med spa consult booking scripts.",
   "Real Estate AI extends the production AI voice receptionist stack with a dedicated real-estate module: inbound clinic features remain, while acquisition → inventory → disposition outbound funnels, lead management, property records, campaigns, DNC management, bookings, and KPI dashboards serve real estate operators."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "We documented current real estate operations workflows, data sources, and approval paths—then defined module scope and success metrics for Real Estate AI."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of Real Estate AI capabilities with master data migration, user training, and UAT cycles aligned to operational calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare support, executive dashboards, and a backlog for automation, mobile extensions, and analytics."
   }
  ],
  "delivered": [
   "Dedicated real-estate API and voice webhook handlers",
   "Lead capture with property association and stage tracking",
   "Acquisition and disposition outbound funnels",
   "Campaign management with DNC scrub and compliance",
   "Site visit and showing booking for RE workflows",
   "Outbound KPI dashboard — connect, qualify, booking by funnel"
  ],
  "outcomes": [
   "Two funnels — acquisition and disposition — in one property-centric voice layer",
   "Leads tied to addresses and deal stage, not generic appointment slots",
   "DNC and compliance management built for real estate outbound",
   "Same production voice stack extended for RE — faster time to pilot than greenfield",
   "Structured UAT and KPI review before live rollout"
  ],
  "outcomeNote": "Real Estate AI gives real estate operations teams a single operating system for the workflows that matter—visibility for leadership, structure for operators, and a foundation for the next phase of growth.",
  "tech": [
   "NestJS API",
   "Next.js portals",
   "TypeScript",
   "Voice AI integration",
   "JSON store MVP",
   "Webhook handlers"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/real-estate-ai-voice",
    "title": "Real Estate AI Voice: Buyer's Guide for Acquisition & Disposition",
    "kind": "Guide"
   }
  ]
 },
 {
  "slug": "real-estate-management-system",
  "name": "Real Estate Management System",
  "tagline": "GT Estates—Next.js marketing site with GSAP/Lenis, staff CMS dashboard, and Express/MongoDB API for properties, gallery, inquiries, and careers.",
  "pills": [
   "Web",
   "UI/UX",
   "Software"
  ],
  "image": "/images/portfolio/portfolio-website.png",
  "overview": "Real Estate Management System: GT Estates—Next.js marketing site with GSAP/Lenis, staff CMS dashboard, and Express/MongoDB API for properties, gallery, inquiries, and careers. A cinematic brand site backed by property and gallery inventory that staff manage themselves.",
  "industry": "Real estate marketing + CMS (GT Estates)",
  "stack": "Next.js, Express, MongoDB, Mongoose",
  "servicesLabel": "Software Development, Web Development, UI/UX Design",
  "background": [
   "GT Estates (gtestates.com.pk) is a Pakistani real estate brand. It needed a premium online presence for its developments, plus tools for staff to keep listings current and follow up on leads. Tekvers delivered three connected parts: a Next.js marketing site with a cinematic GSAP and Lenis hero, smooth Framer Motion transitions and Swiper galleries; a Next.js staff dashboard; and an Express API on MongoDB.",
   "Staff manage properties and the gallery from the dashboard. Visitors browse projects and the gallery, send inquiries, and apply for jobs with a CV upload."
  ],
  "challenge": [
   "A Pakistani real estate brand needed a premium public presence and staff tools for catalog, gallery, and lead triage."
  ],
  "solution": [
   "Real Estate Management System: GT Estates—Next.js marketing site with GSAP/Lenis, staff CMS dashboard, and Express/MongoDB API for properties, gallery, inquiries, and careers.",
   "A cinematic brand site backed by property and gallery inventory that staff manage themselves."
  ],
  "steps": [
   {
    "title": "Marketing motion + live catalog",
    "body": "A motion-led desktop hero; pages for about, projects, gallery, team, what-we-do, contact, and careers; properties and gallery load live from the API."
   },
   {
    "title": "Lead and careers intake",
    "body": "Visitors submit inquiries, with optional email notification, and career applications with CV upload; staff review inquiries in the dashboard."
   },
   {
    "title": "Focused scope",
    "body": "The platform is a brand and catalog system built around how GT Estates actually sells: presentation first, then personal follow-up."
   }
  ],
  "delivered": [
   "Next.js marketing site with GSAP/Lenis/Framer Motion",
   "Next.js staff dashboard: secure login, properties management, gallery management, overview charts",
   "Express API: authentication, properties, gallery, inquiries, career applications",
   "MongoDB data models for users, properties, gallery items, inquiries, and applications",
   "Media upload handling for properties, gallery, and CVs"
  ],
  "outcomes": [
   "A cinematic brand site with property and gallery inventory that staff manage themselves",
   "Lead and career pipelines captured in MongoDB",
   "A clear, maintainable foundation for future growth"
  ],
  "outcomeNote": "GT Estates presents its developments with motion-led marketing, and staff keep inventory current and respond to inquiries from one dashboard.",
  "tech": [
   "Next.js",
   "Express",
   "MongoDB",
   "Mongoose",
   "JWT",
   "GSAP",
   "Framer Motion",
   "Lenis",
   "Tailwind CSS",
   "Recharts"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/real-estate-management-system-stack-guide",
    "title": "Choosing a Tech Stack for Real estate marketing + CMS (GT Estates) in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/real-estate-management-system-checklist-guide",
    "title": "Real estate marketing + CMS (GT Estates) Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/real-estate-management-system-buyers-guide-guide",
    "title": "Real estate marketing + CMS (GT Estates) Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/real-estate-management-system-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Real estate marketing + CMS (GT Estates)",
    "kind": "Article"
   },
   {
    "href": "/blog/real-estate-management-system-roi-2026",
    "title": "ROI of Real estate marketing + CMS (GT Estates): Outcomes Patterned After Real Estate Management System",
    "kind": "Article"
   },
   {
    "href": "/blog/real-estate-management-system-architecture-2026",
    "title": "Architecture Lessons from Real Estate Management System: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/real-estate-management-system-playbook-2026",
    "title": "Real Estate Management System: Real estate marketing + CMS (GT Estates) Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "rewards-engagement-platform",
  "name": "Rewards Engagement Platform",
  "tagline": "PerkUP—ASP.NET Core 6 JWT API over SQL Server, React admin, and Flutter apps for customers, vendors, and admins.",
  "pills": [
   "Software",
   "Marketing"
  ],
  "image": "/images/portfolio/paydayexpress.png",
  "overview": "Rewards Engagement Platform: PerkUP—ASP.NET Core 6 JWT API over SQL Server, React admin, and Flutter apps for customers, vendors, and admins. One API runs the loyalty catalog for every client app.",
  "industry": "Customer engagement / loyalty",
  "stack": "ASP.NET Core 6, EF Core, SQL Server, ADO.NET/SqlClient",
  "servicesLabel": "Software Development, Digital Marketing, CRM Integrations",
  "background": [
   "PerkUP is a multi-platform loyalty system. It runs on one ASP.NET Core 6 Web API over SQL Server, with a React 18 admin dashboard built on Vite and Flutter apps for admins, customers, and vendors.",
   "Customers browse offers, discounts, and vouchers, explore partner restaurants and their menus, and show QR codes to redeem perks. Vendors manage their perks and menus and scan customer QR codes. Admins manage users, geography (country → city → area → address), perks, and menus. Data access uses SQL Server stored procedures for performance."
  ],
  "challenge": [
   "Growth and vendor networks needed structured perk catalogs and multi-role clients instead of ad-hoc coupon spreadsheets."
  ],
  "solution": [
   "Rewards Engagement Platform: PerkUP—ASP.NET Core 6 JWT API over SQL Server, React admin, and Flutter apps for customers, vendors, and admins.",
   "One API runs the loyalty catalog for every client app."
  ],
  "steps": [
   {
    "title": "Shared API, multiple clients",
    "body": "Twelve API controllers cover authentication, users, roles, permissions, modules, perks, perk types, menus, and geography."
   },
   {
    "title": "Role-aware experiences",
    "body": "Admin, customer, and vendor user types each get a tailored app, backed by roles, permissions, and modules data for future access control."
   },
   {
    "title": "QR-driven engagement",
    "body": "Customers show a QR code for an offer; vendors scan and confirm it in their app."
   }
  ],
  "delivered": [
   "ASP.NET Core 6 API with JWT authentication and Swagger documentation",
   "React admin dashboard for users, perks, perk types, menus, and geography",
   "Flutter admin, customer, and vendor apps",
   "Domain model: perks, perk types, menus and menu items, countries/cities/areas/addresses, users",
   "Roles, permissions, and modules management APIs"
  ],
  "outcomes": [
   "A multi-client loyalty catalog run from one API",
   "Vendor menus and customer offer browsing with QR redemption flow",
   "A clear roadmap for points wallets and redemption history"
  ],
  "outcomeNote": "Operators configure perks and menus across web and mobile from one platform, and customers and vendors get dedicated apps built for their part of the loyalty program.",
  "tech": [
   "ASP.NET Core 6",
   "EF Core",
   "SQL Server",
   "ADO.NET/SqlClient",
   "JWT",
   "React",
   "TypeScript",
   "Vite",
   "Tailwind",
   "Flutter"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/digital-marketing",
    "label": "Digital Marketing"
   },
   {
    "href": "/services/crm-integrations",
    "label": "CRM Integrations"
   }
  ],
  "reading": [
   {
    "href": "/guides/rewards-engagement-platform-stack-guide",
    "title": "Choosing a Tech Stack for Customer engagement / loyalty in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/rewards-engagement-platform-checklist-guide",
    "title": "Customer engagement / loyalty Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/rewards-engagement-platform-buyers-guide-guide",
    "title": "Customer engagement / loyalty Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/rewards-engagement-platform-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Customer engagement / loyalty",
    "kind": "Article"
   },
   {
    "href": "/blog/rewards-engagement-platform-roi-2026",
    "title": "ROI of Customer engagement / loyalty: Outcomes Patterned After Rewards Engagement Platform",
    "kind": "Article"
   },
   {
    "href": "/blog/rewards-engagement-platform-architecture-2026",
    "title": "Architecture Lessons from Rewards Engagement Platform: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/rewards-engagement-platform-playbook-2026",
    "title": "Rewards Engagement Platform: Customer engagement / loyalty Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "sales-force-automation",
  "name": "Sales Force Automation",
  "tagline": "Mobile SFA for field sales, order booking, and territory management",
  "pills": [
   "ERP",
   "AI"
  ],
  "image": "/images/portfolio/crm-system.png",
  "overview": "Sales Force Automation: Mobile SFA for field sales, order booking, and territory management. Field reps book orders against live stock while managers track visits, routes, and targets in real time.",
  "industry": "Distribution & FMCG",
  "stack": "Flutter, .NET Core, SQL Server, GPS Services",
  "servicesLabel": "ERP & Digital Transformation, CRM Integrations, Business Process Automation",
  "background": [
   "Distribution and FMCG companies depend on field sales teams, but orders collected on paper or by phone leave management guessing about coverage, stock, and performance. Tekvers' Sales Force Automation solution puts order booking, visit tracking, and market intelligence in the hands of field reps and syncs them with the back office."
  ],
  "challenge": [
   "Manual order collection; limited field sales visibility; inefficient route management; delayed sales reporting; poor market intelligence collection."
  ],
  "solution": [
   "Sales Force Automation: Mobile SFA for field sales, order booking, and territory management.",
   "Field reps book orders against live stock while managers track visits, routes, and targets in real time."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "Document distribution/FMCG field workflows, distributor hierarchies, and ERP sync requirements; define module scope and success metrics."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of mobile booking, visit/GPS tracking, routes, catalogs, targets/surveys, and dashboards with master data migration and UAT."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Hypercare, offline sync hardening, and ERP integration for stock visibility and reporting."
   }
  ],
  "delivered": [
   "Mobile order booking with live stock visibility",
   "Customer visit management and GPS tracking",
   "Route planning and product catalog management",
   "Sales target monitoring and market surveys",
   "Distributor coordination and retail audit management",
   "Performance dashboards and offline sync"
  ],
  "outcomes": [
   "Increased field productivity",
   "Faster order processing",
   "Improved market coverage",
   "Better sales visibility",
   "Real-time sales reporting"
  ],
  "outcomeNote": "Sales Force Automation gives FMCG and distribution teams a connected field operating model, from the retailer visit to the ERP order, so they can sell more and see their market clearly.",
  "tech": [
   "Flutter",
   ".NET Core",
   "SQL Server",
   "GPS Services",
   "Mobile APIs"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   },
   {
    "href": "/services/crm-integrations",
    "label": "CRM Integrations"
   },
   {
    "href": "/services/business-process-automation",
    "label": "Business Process Automation"
   }
  ],
  "reading": [
   {
    "href": "/guides/sales-force-automation-checklist-guide",
    "title": "Distribution & FMCG Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/sales-force-automation-buyers-guide-guide",
    "title": "Distribution & FMCG Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/sales-force-automation-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Distribution & FMCG",
    "kind": "Article"
   },
   {
    "href": "/blog/sales-force-automation-roi-2026",
    "title": "ROI of Distribution & FMCG: Outcomes Patterned After Sales Force Automation",
    "kind": "Article"
   },
   {
    "href": "/blog/sales-force-automation-architecture-2026",
    "title": "Architecture Lessons from Sales Force Automation: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/sales-force-automation-playbook-2026",
    "title": "Sales Force Automation: Distribution & FMCG Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "seller-chat-assistant",
  "name": "Seller Chat Assistant",
  "tagline": "OpenAI-oriented Discord Q&A assistant foundation for Amazon FBA seller education communities, with rate limiting, caching, and usage metrics.",
  "pills": [
   "Software",
   "AI"
  ],
  "image": "/images/portfolio/crm-system.png",
  "overview": "Seller Chat Assistant: An OpenAI-oriented Discord Q&A assistant foundation for FBA seller education, built with cost and abuse controls from day one.",
  "industry": "E-commerce AI assistant",
  "stack": "Python, discord.py, OpenAI",
  "servicesLabel": "AI & Machine Learning, CRM Integrations, Software Development",
  "background": [
   "Amazon Cashflow Academy runs an active Discord community for Amazon FBA sellers. Members ask the same foundational questions again and again, and answering each one by hand takes time from the education team.",
   "Tekvers designed an OpenAI-oriented Discord assistant to answer routine seller questions in approved channels. It shares its foundation with our Marketplace Seller Assistant work. The operational core includes structured logging and usage metrics, per-user rate limiting, a response cache that cuts repeat AI costs, and guided setup content for community admins."
  ],
  "challenge": [
   "Support volume for routine FBA/seller education questions consumes staff time and OpenAI budget when every message is uncached and unlimited."
  ],
  "solution": [
   "Seller Chat Assistant: An OpenAI-oriented Discord Q&A assistant foundation for FBA seller education, built with cost and abuse controls from day one."
  ],
  "steps": [
   {
    "title": "Shared helper foundation",
    "body": "It reuses the cache, rate-limit, and metrics design from Marketplace Seller Assistant."
   },
   {
    "title": "Cost control first",
    "body": "Caching repeat answers and rate-limiting heavy users keep AI spend predictable as the community grows."
   },
   {
    "title": "Community-safe rollout",
    "body": "Channel allow-lists and usage statistics let admins decide where the assistant answers and track how it is used."
   }
  ],
  "delivered": [
   "Helper modules for logging/metrics, rate limiting, response caching, and setup guidance",
   "Configuration guidance for Discord, OpenAI, and rate limits",
   "Cloud hosting configuration for Replit and Railway",
   "Shared technical foundation with Marketplace Seller Assistant"
  ],
  "outcomes": [
   "Cost-control patterns that keep AI usage predictable",
   "Reusable components shared across seller-assistant products",
   "A clear foundation for automated community support"
  ],
  "outcomeNote": "Seller education communities get AI-assisted Discord support built with operational controls from the start, so routine answers scale without runaway costs.",
  "tech": [
   "Python",
   "discord.py",
   "OpenAI"
  ],
  "services": [
   {
    "href": "/services/ai-machine-learning",
    "label": "AI & Machine Learning"
   },
   {
    "href": "/services/crm-integrations",
    "label": "CRM Integrations"
   },
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/seller-chat-assistant-stack-guide",
    "title": "Choosing a Tech Stack for E-commerce AI assistant (incomplete Discord bot helpers) in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/seller-chat-assistant-checklist-guide",
    "title": "E-commerce AI assistant (incomplete Discord bot helpers) Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/seller-chat-assistant-buyers-guide-guide",
    "title": "E-commerce AI assistant (incomplete Discord bot helpers) Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/seller-chat-assistant-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building E-commerce AI assistant (incomplete Discord bot helpers)",
    "kind": "Article"
   },
   {
    "href": "/blog/seller-chat-assistant-roi-2026",
    "title": "ROI of E-commerce AI assistant (incomplete Discord bot helpers): Outcomes Patterned After Seller Chat Assistant",
    "kind": "Article"
   },
   {
    "href": "/blog/seller-chat-assistant-architecture-2026",
    "title": "Architecture Lessons from Seller Chat Assistant: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/seller-chat-assistant-playbook-2026",
    "title": "Seller Chat Assistant: E-commerce AI assistant (incomplete Discord bot helpers) Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "shestrends",
  "name": "SheStrends",
  "tagline": "She’s Trends fashion commerce—NestJS/MongoDB API, Next.js storefront, and React admin with PKR pricing and cash-on-delivery checkout.",
  "pills": [
   "Software"
  ],
  "image": "/images/portfolio/shestrends.png",
  "overview": "SheStrends: She’s Trends fashion commerce—NestJS/MongoDB API, Next.js storefront, and React admin with PKR pricing and cash-on-delivery checkout. The brand owns every step from merchandising to COD fulfillment.",
  "industry": "Headless e-commerce",
  "stack": "NestJS 10, Next.js 14, MongoDB, Mongoose",
  "servicesLabel": "Software Development",
  "liveUrl": "https://shestrends.com",
  "liveLabel": "shestrends.com",
  "background": [
   "She’s Trends (shestrends.com) is a Pakistani fashion brand. It wanted full control of its online store instead of working within a hosted platform's limits. Tekvers built a headless commerce stack: a NestJS API on MongoDB with 18 modules, a React admin dashboard, and a Next.js 14 storefront. Pricing is in PKR and checkout uses cash on delivery (COD), the way the brand's customers prefer to pay.",
   "The storefront includes shop, search, and product pages, a cart drawer, COD checkout, customer accounts and dashboard, WhatsApp chat, cookie consent, recently viewed items, personalization, and location-aware experiences. The admin covers the catalog, fashion master data (colors, materials, occasions, seasons, sizes, patterns and more), inventory, orders, delivery charges, banners, and analytics."
  ],
  "challenge": [
   "A fashion brand needed a custom store and operator console with full catalog/order control—without Shopify platform constraints—using COD-friendly Pakistan checkout norms."
  ],
  "solution": [
   "SheStrends: She’s Trends fashion commerce—NestJS/MongoDB API, Next.js storefront, and React admin with PKR pricing and cash-on-delivery checkout.",
   "The brand owns every step from merchandising to COD fulfillment."
  ],
  "steps": [
   {
    "title": "Fashion-rich commerce core",
    "body": "Master data families, size charts, inventory movements, banners, and delivery charges sit alongside products, categories, brands, cart, orders, coupons, payments, and shipping."
   },
   {
    "title": "Dual surfaces",
    "body": "A customer storefront for browsing through to COD checkout, and an admin dashboard for operations analytics with Recharts and store settings."
   },
   {
    "title": "Cloud-ready deployment",
    "body": "Serverless-friendly deployment on Vercel, secure cross-origin configuration for the storefront, and transactional email through Nodemailer."
   }
  ],
  "delivered": [
   "NestJS modules: admin, auth, product, customer, brand, category, order, cart, coupon, payment, shipping, inventory, review, notification, health, analytics, master-data, banner",
   "Next.js storefront with COD checkout and customer account areas",
   "React admin for catalog, master data, orders, customers, delivery charges, banners, analytics",
   "PKR currency and COD payment handling across orders and payments",
   "WhatsApp, cookie consent, recently viewed, and personalization UX"
  ],
  "outcomes": [
   "Brand-owned fashion commerce from merchandising to COD fulfillment",
   "Operator control of inventory and banners without being tied to a hosted template",
   "A checkout built around how Pakistani shoppers prefer to pay"
  ],
  "outcomeNote": "SheStrends runs its catalog and fulfillment on a Tekvers headless stack that matches how the brand collects payment, so the team has full control over growth.",
  "tech": [
   "NestJS 10",
   "Next.js 14",
   "MongoDB",
   "Mongoose",
   "React",
   "Tailwind",
   "Recharts",
   "Framer Motion",
   "Nodemailer",
   "JWT"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/shestrends-stack-guide",
    "title": "Choosing a Tech Stack for Headless e-commerce in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/shestrends-checklist-guide",
    "title": "Headless e-commerce Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/shestrends-buyers-guide-guide",
    "title": "Headless e-commerce Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/shestrends-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Headless e-commerce",
    "kind": "Article"
   },
   {
    "href": "/blog/shestrends-roi-2026",
    "title": "ROI of Headless e-commerce: Outcomes Patterned After SheStrends",
    "kind": "Article"
   },
   {
    "href": "/blog/shestrends-architecture-2026",
    "title": "Architecture Lessons from SheStrends: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/shestrends-playbook-2026",
    "title": "SheStrends: Headless e-commerce Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "softlogix",
  "name": "Softlogix",
  "tagline": "Dubai SoftLogix Consultancy brochure—tax/trading/packaging positioning, static service and product pages, and client-side catalogue PDF export.",
  "pills": [
   "Web",
   "Marketing"
  ],
  "image": "/images/portfolio/softlogix.png",
  "overview": "Softlogix: Dubai SoftLogix Consultancy brochure—tax/trading/packaging positioning, static service and product pages, and client-side catalogue PDF export. A multi-service corporate web presence with separate service, product, and industry pages.",
  "industry": "Corporate multi-service brochure site",
  "stack": "Next.js 16, React 19, TypeScript, Tailwind CSS 4",
  "servicesLabel": "Web Development, Digital Marketing",
  "liveUrl": "https://softlogixconsultancy.com",
  "liveLabel": "softlogixconsultancy.com",
  "background": [
   "SoftLogix Consultancy operates from Dubai Silicon Oasis across tax consultancy, general trading, and packaging and beverage products. Visitors arrive with different goals: some want consultancy, others want packaging or machinery quotes. A single generic homepage would have buried those offers.",
   "Tekvers built a fast, multi-page Next.js App Router site that gives each line of business its own dedicated pages. Because the site is fully static, it loads quickly, is secure, and costs very little to run."
  ],
  "challenge": [
   "The firm needed a professional multi-route site (services, products, industries, why-choose-us, contact, catalogue) with Dubai contact details and lead-oriented CTAs, launched quickly and without unnecessary infrastructure."
  ],
  "solution": [
   "Softlogix: Dubai SoftLogix Consultancy brochure—tax/trading/packaging positioning, static service and product pages, and client-side catalogue PDF export.",
   "A multi-service corporate web presence with separate service, product, and industry pages."
  ],
  "steps": [
   {
    "title": "Static brochure architecture",
    "body": "Pages are pre-rendered for speed and reliability, which suits a controlled corporate brochure where the copy changes rarely."
   },
   {
    "title": "Multi-intent IA",
    "body": "Home cards and dedicated Services, Products, Industries, and Why Choose Us pages separate consultancy journeys from packaging and product journeys; a Catalogue page offers a printable product presentation."
   },
   {
    "title": "Clear lead surface",
    "body": "The contact page shows the UAE phone number, the DSO-IFZA address, and business hours, with a form that lets visitors pick the service they are interested in."
   }
  ],
  "delivered": [
   "Next.js 16 App Router brochure for SoftLogix Consultancy",
   "Pages: home, about, services, products, industries, why-choose-us, contact, catalogue",
   "Sticky header, mobile navigation, and footer quick links",
   "Client-side catalogue PDF export with print-optimized styling",
   "Per-page Open Graph / Twitter metadata; Poppins and Montserrat typography",
   "Contact form with service-interest selection"
  ],
  "outcomes": [
   "A multi-service corporate web presence with separate service, product, and industry pages",
   "A downloadable, printable product catalogue",
   "A clear Dubai contact block for outbound campaigns",
   "A fast, low-maintenance site"
  ],
  "outcomeNote": "SoftLogix presents its consultancy, trading, and packaging offers on one Next.js site. Each visitor intent has its own pages, and the sales team has a catalogue it can share with prospects.",
  "tech": [
   "Next.js 16",
   "React 19",
   "TypeScript",
   "Tailwind CSS 4",
   "html2pdf.js"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/digital-marketing",
    "label": "Digital Marketing"
   }
  ],
  "reading": [
   {
    "href": "/guides/softlogix-checklist-guide",
    "title": "Corporate multi-service brochure site Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/softlogix-buyers-guide-guide",
    "title": "Corporate multi-service brochure site Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/softlogix-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Corporate multi-service brochure site",
    "kind": "Article"
   },
   {
    "href": "/blog/softlogix-roi-2026",
    "title": "ROI of Corporate multi-service brochure site: Outcomes Patterned After Softlogix",
    "kind": "Article"
   },
   {
    "href": "/blog/softlogix-architecture-2026",
    "title": "Architecture Lessons from Softlogix: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/softlogix-playbook-2026",
    "title": "Softlogix: Corporate multi-service brochure site Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "software-company-website",
  "name": "Software Company Website",
  "tagline": "An animated Tekvers brochure with 28 capability and 25 industry landing pages, a rich portfolio section, and GSAP/Framer/Lenis motion polish.",
  "pills": [
   "Web",
   "Marketing"
  ],
  "image": "/images/portfolio/softlogix.png",
  "overview": "Software Company Website: an animated Tekvers brochure with 28 capability and 25 industry landing pages, a rich portfolio section, and GSAP/Framer/Lenis motion polish. A scalable set of capability and industry pages driven from shared, typed content.",
  "industry": "Technology services brochure (alternate Tekvers site)",
  "stack": "Next.js 14, React 18, TypeScript, Tailwind CSS 3",
  "servicesLabel": "Web Development, Digital Marketing",
  "background": [
   "As Tekvers grew its service lines, it needed a marketing presence that could speak to many capabilities and industries at once. This brochure site was built as an earlier generation of the Tekvers web presence: an animated, content-heavy site with reusable capability and industry landing templates and a large portfolio of project pages, designed to support sales conversations and search visibility."
  ],
  "challenge": [
   "Tekvers needed a content-heavy marketing site that could publish dozens of capability and industry pages and portfolio project pages quickly and consistently—without waiting on a headless CMS rollout."
  ],
  "solution": [
   "Software Company Website: an animated Tekvers brochure with 28 capability and 25 industry landing pages, a rich portfolio section, and GSAP/Framer/Lenis motion polish.",
   "A scalable set of capability and industry pages driven from shared, typed content."
  ],
  "steps": [
   {
    "title": "Data-driven landing pages",
    "body": "Capability and industry pages share templates fed by typed TypeScript content, so new SEO pages can be added quickly and stay consistent."
   },
   {
    "title": "Portfolio depth",
    "body": "A large set of portfolio project pages gives the sales team case-style material to share with prospects."
   },
   {
    "title": "Agency-grade motion",
    "body": "GSAP, Framer Motion, and Lenis smooth scrolling give the site a premium, interactive feel that reflects Tekvers' frontend craft."
   }
  ],
  "delivered": [
   "Next.js 14 TypeScript brochure website",
   "28 capability and 25 industry landing templates",
   "Core pages: home, about, blog listing, contact, privacy, technologies, services",
   "Large portfolio project page set",
   "GSAP, Framer Motion, and Lenis presentation layer"
  ],
  "outcomes": [
   "Scalable capability and industry page set from shared content",
   "Portfolio depth for sales without CMS overhead",
   "A strong design and content foundation that informed the current tekvers.com",
   "Fast publishing of new landing pages from typed data"
  ],
  "outcomeNote": "The brochure showed how Tekvers can ship large, SEO-friendly marketing and portfolio sites from typed content—laying the groundwork for the current production tekvers.com platform.",
  "tech": [
   "Next.js 14",
   "React 18",
   "TypeScript",
   "Tailwind CSS 3",
   "Framer Motion",
   "GSAP",
   "Lenis"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/digital-marketing",
    "label": "Digital Marketing"
   }
  ],
  "reading": [
   {
    "href": "/guides/software-company-website-stack-guide",
    "title": "Choosing a Tech Stack for Technology services brochure (alternate Tekvers site) in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/software-company-website-checklist-guide",
    "title": "Technology services brochure (alternate Tekvers site) Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/software-company-website-buyers-guide-guide",
    "title": "Technology services brochure (alternate Tekvers site) Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/software-company-website-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Technology services brochure (alternate Tekvers site)",
    "kind": "Article"
   },
   {
    "href": "/blog/software-company-website-roi-2026",
    "title": "ROI of Technology services brochure (alternate Tekvers site): Outcomes Patterned After Software Company Website",
    "kind": "Article"
   },
   {
    "href": "/blog/software-company-website-architecture-2026",
    "title": "Architecture Lessons from Software Company Website: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/software-company-website-playbook-2026",
    "title": "Software Company Website: Technology services brochure (alternate Tekvers site) Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "splendid",
  "name": "Splendid",
  "tagline": "Splendid Sealing Industry brochure—gaskets, O-rings, oil seals, and custom parts across products, services, industries, gallery, and contact (WhatsApp-ready).",
  "pills": [
   "Web",
   "UI/UX"
  ],
  "image": "/images/portfolio/synovo-labs.png",
  "overview": "Splendid: Splendid Sealing Industry brochure—gaskets, O-rings, oil seals, and custom parts across products, services, industries, gallery, and contact (WhatsApp-ready). An industrial sealing brand presence built for B2B product and sector discovery.",
  "industry": "Industrial manufacturer marketing site",
  "stack": "Next.js 15, React 19, TypeScript, Tailwind CSS 4",
  "servicesLabel": "Web Development, UI/UX Design",
  "background": [
   "Splendid Sealing Industry Pvt. Ltd., based in Lahore's industrial area, manufactures industrial sealing products for automotive, industrial, and aerospace customers. The company needed a modern web presence that presented its product range and manufacturing capabilities clearly to B2B buyers.",
   "Tekvers built a multi-page marketing website with a strong industrial brand identity—deep navy and vivid orange—covering products, OEM and custom manufacturing services, the industries served, a gallery, and quick contact paths including WhatsApp."
  ],
  "challenge": [
   "An industrial sealing manufacturer needed its products, services, and industries online in a way B2B buyers could scan quickly, with simple ways to make an enquiry."
  ],
  "solution": [
   "Splendid: Splendid Sealing Industry brochure—gaskets, O-rings, oil seals, and custom parts across products, services, industries, gallery, and contact (WhatsApp-ready).",
   "An industrial sealing brand presence built for B2B product and sector discovery."
  ],
  "steps": [
   {
    "title": "Manufacturer-focused structure",
    "body": "Products (gaskets, O-rings, oil seals, custom parts), OEM and custom manufacturing services, and sector pages from automotive to aerospace follow the way industrial buyers research suppliers."
   },
   {
    "title": "Clear enquiry paths",
    "body": "Contact pages and WhatsApp deep links make it easy for buyers to reach the sales team directly."
   },
   {
    "title": "Motion and UI polish",
    "body": "Framer Motion and shadcn/ui components give the brochure a modern, polished feel across desktop and mobile."
   }
  ],
  "delivered": [
   "Next.js 15 / React 19 TypeScript manufacturer website",
   "Products, services, industries, about, gallery, and contact pages",
   "Brand design system and Framer Motion presentation",
   "WhatsApp click-to-chat contact path",
   "Admin interface layout for future content management",
   "Structured content inventory ready for CMS migration"
  ],
  "outcomes": [
   "Industrial sealing brand presence structured for B2B product and sector discovery",
   "Clear content inventory for future CMS migration",
   "Direct WhatsApp conversion path for buyer enquiries",
   "A clear roadmap for future content management and email features"
  ],
  "outcomeNote": "Splendid's website now reads clearly as a sealing manufacturer, so buyers can scan products and industries quickly and get in touch in a single tap.",
  "tech": [
   "Next.js 15",
   "React 19",
   "TypeScript",
   "Tailwind CSS 4",
   "Framer Motion",
   "shadcn/ui"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/splendid-stack-guide",
    "title": "Choosing a Tech Stack for Industrial manufacturer marketing site in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/splendid-checklist-guide",
    "title": "Industrial manufacturer marketing site Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/splendid-buyers-guide-guide",
    "title": "Industrial manufacturer marketing site Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/splendid-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Industrial manufacturer marketing site",
    "kind": "Article"
   },
   {
    "href": "/blog/splendid-roi-2026",
    "title": "ROI of Industrial manufacturer marketing site: Outcomes Patterned After Splendid",
    "kind": "Article"
   },
   {
    "href": "/blog/splendid-architecture-2026",
    "title": "Architecture Lessons from Splendid: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/splendid-playbook-2026",
    "title": "Splendid: Industrial manufacturer marketing site Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "sports-venue-booking-platform",
  "name": "Sports Venue Booking Platform",
  "tagline": "Multi-tenant court booking with live floor operations, Pakistan payment flows, and consumer discovery.",
  "pills": [
   "Software",
   "AI"
  ],
  "image": "/images/portfolio/velay.jpeg",
  "overview": "Tekvers delivered a six-application ecosystem on a NestJS multi-tenant API with WebSockets, Next.js web surfaces, React Native mobile apps for staff and players, WhatsApp-assisted intake, and Pakistan-ready payment flows.",
  "industry": "Multi-tenant booking SaaS",
  "stack": "NestJS, Next.js, React Native, PostgreSQL",
  "servicesLabel": "Software Development, Mobile App Development, AI Receptionist",
  "background": [
   "Sports and gaming venues across Pakistan still ran reservations on phone calls, WhatsApp threads, and offline spreadsheets—leaving courts double-booked and payments fragmented. Operators needed tenant isolation for multi-location brands, live availability for staff and players, and a path to digital payments without waiting on a gateway."
  ],
  "challenge": [
   "Venues needed booking, payments, tournaments, and customer communication in one system—but generic tools could not handle multi-tenant isolation, live court states, or local payment proof workflows."
  ],
  "solution": [
   "Tekvers delivered a six-application ecosystem on a NestJS multi-tenant API with WebSockets, Next.js web surfaces, React Native mobile apps for staff and players, WhatsApp-assisted intake, and Pakistan-ready payment flows."
  ],
  "steps": [
   {
    "title": "Multi-tenant domain model",
    "body": "Each venue operates in isolated tenant scope with shared platform infrastructure—locations, courts, staff roles, and booking pipelines stay separated at the data layer."
   },
   {
    "title": "Live floor operations",
    "body": "Courts expose real-time states (Idle, Soon, Live, Overtime, Inactive) so floor staff coordinate peak hours without shouting across the arena."
   },
   {
    "title": "Channel-unified bookings",
    "body": "Consumer app, web, walk-in, phone, and WhatsApp inquiries feed one calendar—eliminating double bookings from parallel spreadsheets."
   },
   {
    "title": "Payments without gateway lock-in",
    "body": "Cash, bank-transfer proof with sender capture, partial payments, and JazzCash/Easypaisa when configured—venues launch before merchant keys are ready."
   }
  ],
  "delivered": [
   "Consumer web and mobile apps with map-first venue discovery",
   "Staff mobile app for live courts, bookings, and payments",
   "Operator console for multi-venue oversight and bonus tiers",
   "Tournament registration, brackets, and scoring",
   "WhatsApp-assisted booking intake"
  ],
  "outcomes": [
   "Single source of truth for court availability across channels",
   "Live visibility during peak hours without front-desk chaos",
   "Payment proof workflows that match how venues actually collect",
   "Platform ready for multi-location brands and operator networks"
  ],
  "outcomeNote": "Venues replaced WhatsApp chaos and spreadsheet calendars with one booking and operations platform—players book online, staff see live courts, and operators scale across locations.",
  "tech": [
   "NestJS",
   "Next.js",
   "React Native",
   "PostgreSQL",
   "WebSockets",
   "TypeScript"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/mobile-app-development",
    "label": "Mobile App Development"
   },
   {
    "href": "/services/ai-receptionist",
    "label": "AI Receptionist"
   }
  ],
  "reading": [
   {
    "href": "/guides/venue-booking-management-software",
    "title": "Venue Booking Management Software: Buyer's Guide for Sports & Gaming Arenas",
    "kind": "Guide"
   }
  ]
 },
 {
  "slug": "stationary-ecommerce",
  "name": "Stationary E-commerce",
  "tagline": "GBS commerce platform—Next.js storefront, Next.js admin, and Express/MongoDB API for catalog, variants, inventory reservation, and orders (PKR).",
  "pills": [
   "Software"
  ],
  "image": "/images/portfolio/shestrends.png",
  "overview": "Stationary E-commerce: GBS commerce platform—Next.js storefront, Next.js admin, and Express/MongoDB API for catalog, variants, inventory reservation, and orders (PKR). An operable stationery, gifts, and uniforms catalog and order pipeline.",
  "industry": "Stationery & uniforms commerce stack",
  "stack": "Next.js 14, React 18, TypeScript, Tailwind CSS",
  "servicesLabel": "Software Development",
  "background": [
   "GBS (Gujrat Book Shop) sells stationery, gifts, and school uniforms. Tekvers built a complete e-commerce platform made up of three parts: a customer storefront, a staff admin dashboard, and an Express + MongoDB API that powers both. Pricing and formatting are in Pakistani rupees (PKR)."
  ],
  "challenge": [
   "A stationery retailer needed customer browsing plus staff catalog and order management on one shared data platform, supporting the variety of products it sells—from pens to school uniforms in multiple sizes."
  ],
  "solution": [
   "Stationary E-commerce: GBS commerce platform—Next.js storefront, Next.js admin, and Express/MongoDB API for catalog, variants, inventory reservation, and orders (PKR).",
   "An operable stationery, gifts, and uniforms catalog and order pipeline."
  ],
  "steps": [
   {
    "title": "Shared commerce domain",
    "body": "Products support uniform-specific attributes, bundles and sets, SKU variants, hierarchical categories, and brands—one data model for storefront and admin."
   },
   {
    "title": "Dedicated customer and staff apps",
    "body": "Customer and operator experiences ship as separate Next.js 14 apps against the same API, keeping each interface focused and fast."
   },
   {
    "title": "Reliable inventory",
    "body": "Variant-level stock is reserved when an order is created, protecting against overselling popular items."
   }
  ],
  "delivered": [
   "Next.js 14 customer storefront with PKR pricing",
   "Next.js 14 admin dashboard for catalog and order status",
   "Express 4 + Mongoose 8 REST API with JWT authentication and image upload",
   "Variant inventory with reservation on order creation",
   "Soft-delete catalog management and customer address book"
  ],
  "outcomes": [
   "Operable stationery, gifts, and uniforms catalog and order pipeline",
   "Staff self-serve catalog, inventory, and order status management",
   "A clear roadmap for online payments and deeper account features",
   "One API serving both storefront and admin"
  ],
  "outcomeNote": "GBS can run day-to-day stationery commerce from one Express/MongoDB platform and two focused Next.js apps—giving customers a clean shopping experience and staff full control of catalog and orders.",
  "tech": [
   "Next.js 14",
   "React 18",
   "TypeScript",
   "Tailwind CSS",
   "Express 4",
   "Mongoose 8",
   "MongoDB",
   "JWT",
   "Multer"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/stationary-ecommerce-checklist-guide",
    "title": "Stationery & uniforms commerce stack Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/stationary-ecommerce-buyers-guide-guide",
    "title": "Stationery & uniforms commerce stack Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/stationary-ecommerce-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Stationery & uniforms commerce stack",
    "kind": "Article"
   },
   {
    "href": "/blog/stationary-ecommerce-roi-2026",
    "title": "ROI of Stationery & uniforms commerce stack: Outcomes Patterned After Stationary E-commerce",
    "kind": "Article"
   },
   {
    "href": "/blog/stationary-ecommerce-architecture-2026",
    "title": "Architecture Lessons from Stationary E-commerce: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/stationary-ecommerce-playbook-2026",
    "title": "Stationary E-commerce: Stationery & uniforms commerce stack Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "stationery-commerce-group",
  "name": "Stationery Commerce Group",
  "tagline": "GBS group commerce architecture—storefront, admin, and API applications on one shared operational backbone, with room for storefront experiments.",
  "pills": [
   "Web",
   "Software"
  ],
  "image": "/images/portfolio/nature-harvest.jpeg",
  "overview": "Stationery Commerce Group: GBS group commerce architecture—storefront, admin, and API applications on one shared operational backbone, with room for storefront experiments. One clear source of truth for maintainers and operators.",
  "industry": "Multi-app stationery commerce platform",
  "stack": "Next.js 14, Node.js, TypeScript, Express",
  "servicesLabel": "Software Development, Web Development",
  "background": [
   "This case study looks at the GBS stationery business from an architecture perspective. Alongside the main storefront, admin, and API applications, the group explored alternative storefront and admin stacks—including Next.js 15, React, and NestJS—while evaluating how to grow its online retail.",
   "Tekvers organized this work around one clear operational backbone so that experiments could continue without splitting the business rules. For the customer and admin features, see the Stationary E-commerce case study."
  ],
  "challenge": [
   "Stationery retail experiments risked splitting catalog and order rules across multiple storefront trials and admin stacks.",
   "The group needed a single trusted backbone while keeping alternative implementations available for reference."
  ],
  "solution": [
   "Stationery Commerce Group: GBS group commerce architecture—storefront, admin, and API applications on one shared operational backbone, with room for storefront experiments.",
   "One clear source of truth for maintainers and operators."
  ],
  "steps": [
   {
    "title": "One operational backbone",
    "body": "The main storefront, admin, and API applications form the production platform, with alternative stacks clearly labelled as reference work."
   },
   {
    "title": "Brand-flexible storefronts",
    "body": "Storefront presentation can evolve while talking to the same operational API—so the group can scale without rewriting order rules for each experiment."
   },
   {
    "title": "Shared business rules",
    "body": "Catalog, inventory, and order logic live in one place, keeping pricing and stock consistent across every customer-facing surface."
   }
  ],
  "delivered": [
   "Documented multi-application stationery commerce architecture",
   "Production storefront, admin, and Express API",
   "Alternative Next.js, React, and NestJS stacks retained for reference",
   "Shared catalog and order model on the main server",
   "Environment and deployment mapping for storefront and API"
  ],
  "outcomes": [
   "One clear source of truth for maintainers",
   "Centralized retail operations on a single API",
   "Room for storefront experiments without forking business rules",
   "A scalable foundation for future brands and storefronts"
  ],
  "outcomeNote": "The stationery group scales from one well-documented commerce backbone—marketing and experiments can differ, while operators manage products and orders in one place.",
  "tech": [
   "Next.js 14",
   "Node.js",
   "TypeScript",
   "Express",
   "MongoDB",
   "NestJS"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/stationery-commerce-group-stack-guide",
    "title": "Choosing a Tech Stack for Multi-app stationery commerce monorepo in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/stationery-commerce-group-checklist-guide",
    "title": "Multi-app stationery commerce monorepo Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/stationery-commerce-group-buyers-guide-guide",
    "title": "Multi-app stationery commerce monorepo Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/stationery-commerce-group-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Multi-app stationery commerce monorepo",
    "kind": "Article"
   },
   {
    "href": "/blog/stationery-commerce-group-roi-2026",
    "title": "ROI of Multi-app stationery commerce monorepo: Outcomes Patterned After Stationery Commerce Group",
    "kind": "Article"
   },
   {
    "href": "/blog/stationery-commerce-group-architecture-2026",
    "title": "Architecture Lessons from Stationery Commerce Group: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/stationery-commerce-group-playbook-2026",
    "title": "Stationery Commerce Group: Multi-app stationery commerce monorepo Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "strikers-gear",
  "name": "Strikers Gear",
  "tagline": "Three-app platform for Strikers Gear—NestJS/MongoDB API, React/MUI admin, and Next.js storefront with Cash on Delivery and bank transfer checkout.",
  "pills": [
   "Software"
  ],
  "image": "/images/portfolio/shestrends.png",
  "overview": "Strikers Gear: Three-app platform for Strikers Gear—NestJS/MongoDB API, React/MUI admin, and Next.js storefront with Cash on Delivery and bank transfer checkout. An operable football-gear store across API, admin, and storefront.",
  "industry": "Football gear e-commerce platform",
  "stack": "NestJS 11, MongoDB/Mongoose 9, Redis (optional), React 19/Vite/MUI",
  "servicesLabel": "Software Development",
  "liveUrl": "https://strikersgear.com",
  "liveLabel": "strikersgear.com",
  "background": [
   "Strikers Gear sells football cleats and accessories—grip socks, jerseys, and shin pads—to players across Pakistan. Tekvers built a complete commerce platform of three applications: a NestJS API, a React/MUI admin dashboard for staff, and a Next.js storefront for shoppers."
  ],
  "challenge": [
   "A growing football-gear retailer needed staff tools for catalog, stock, and orders, plus a public shop with guest checkout that matched how local customers prefer to pay: Cash on Delivery and bank transfer."
  ],
  "solution": [
   "Strikers Gear: Three-app platform for Strikers Gear—NestJS/MongoDB API, React/MUI admin, and Next.js storefront with Cash on Delivery and bank transfer checkout.",
   "An operable football-gear store across API, admin, and storefront."
  ],
  "steps": [
   {
    "title": "Three-app architecture",
    "body": "A single NestJS API owns the data, while the admin dashboard and storefront share one product and order model through it."
   },
   {
    "title": "Built for a small team",
    "body": "Streamlined staff access for the operations team, plus secure JWT customer accounts for registered shoppers."
   },
   {
    "title": "Local payment habits",
    "body": "Guest and registered checkout support Cash on Delivery and bank transfer, with flat-rate shipping for simple pricing."
   }
  ],
  "delivered": [
   "NestJS 11 + Mongoose 9 REST API with Passport JWT and optional Redis",
   "React/MUI admin for products, stock, orders, categories, brands, sizes, and banners",
   "Next.js 14 storefront with Framer Motion and mobile-optimized components",
   "Guest and customer checkout (Cash on Delivery / bank transfer)",
   "Product reviews and promotional banners"
  ],
  "outcomes": [
   "Operable football-gear store across API, admin, and storefront",
   "Per-size stock management for cleats and accessories",
   "Guest checkout suited to local payment habits",
   "A clear roadmap for the next phase of features"
  ],
  "outcomeNote": "Strikers Gear runs catalog, stock, and orders from one NestJS/MongoDB core—players shop on a fast Next.js storefront while staff manage the business from a clean MUI dashboard.",
  "tech": [
   "NestJS 11",
   "MongoDB/Mongoose 9",
   "Redis (optional)",
   "React 19/Vite/MUI",
   "Next.js 14",
   "Tailwind",
   "Passport JWT"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/strikers-gear-stack-guide",
    "title": "Choosing a Tech Stack for Football gear e-commerce platform in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/strikers-gear-checklist-guide",
    "title": "Football gear e-commerce platform Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/strikers-gear-buyers-guide-guide",
    "title": "Football gear e-commerce platform Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/strikers-gear-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Football gear e-commerce platform",
    "kind": "Article"
   },
   {
    "href": "/blog/strikers-gear-roi-2026",
    "title": "ROI of Football gear e-commerce platform: Outcomes Patterned After Strikers Gear",
    "kind": "Article"
   },
   {
    "href": "/blog/strikers-gear-architecture-2026",
    "title": "Architecture Lessons from Strikers Gear: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/strikers-gear-playbook-2026",
    "title": "Strikers Gear: Football gear e-commerce platform Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "platform",
  "name": "Suite Platform",
  "tagline": "One gateway for your entire business software stack.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/erp-saas-solution.jpeg",
  "overview": "Growing operators do not want twelve logins, twelve billing relationships, and twelve disconnected tenant models. Suite Platform is the control plane that sits above CRM, POS, Finance, HRM, Inventory, Receptionist, CMS, and every other modular product. It handles identity, org structure, SKU entitlements, service-link registration, and short-lived handoff tokens so operators open the right product portal without re-entering credentials — while each product keeps its own API, portal, contracts, and data store.",
  "industry": "Multi-Product Business Software",
  "stack": "NestJS API, Next.js portal, TypeScript contracts, Supabase / PostgreSQL",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Suite Platform serves multi-product business software organizations that need integrated operations—not disconnected spreadsheets and siloed departments. Growing operators do not want twelve logins, twelve billing relationships, and twelve disconnected tenant models. Suite Platform is the control plane that sits above CRM, POS, Finance, HRM, Inventory, Receptionist, CMS, and every other modular product. It handles identity, org structure, SKU entitlements, service-link registration, and short-lived handoff tokens so operators open the right product portal without re-entering credentials — while each product keeps its own API, portal, contracts, and data store."
  ],
  "challenge": [
   "Each new module means another URL, another API key, and another onboarding flow — staff forget which portal does what Sales sells CRM today and Finance next quarter, but there is no single place to turn SKUs on or off per tenant Integrations devolve into hardcoded URLs and shared secrets scattered across env files instead of a registry operators can manage Leadership wants one dashboard showing counts and health across products — not five separate admin consoles"
  ],
  "solution": [
   "Growing operators do not want twelve logins, twelve billing relationships, and twelve disconnected tenant models.",
   "Suite Platform is the control plane that sits above CRM, POS, Finance, HRM, Inventory, Receptionist, CMS, and every other modular product. It handles identity, org structure, SKU entitlements, service-link registration, and short-lived handoff tokens so operators open the right product portal without re-entering credentials — while each product keeps its own API, portal, contracts, and data store."
  ],
  "steps": [
   {
    "title": "Process analysis & blueprint",
    "body": "We documented current multi-product business software workflows, data sources, and approval paths—then defined module scope and success metrics for Suite Platform."
   },
   {
    "title": "Core module rollout",
    "body": "Phased deployment of Suite Platform capabilities with master data migration, user training, and UAT cycles aligned to operational calendars."
   },
   {
    "title": "Go-live & continuous improvement",
    "body": "Controlled go-live with hypercare support, executive dashboards, and a backlog for automation, mobile extensions, and analytics."
   }
  ],
  "delivered": [
   "Suite home and federation — federated launcher with remote product metrics",
   "Identity and membership — org tenants, companies, roles, and permission catalog",
   "Per-tenant entitlements — enable or disable product SKUs per subscription plan",
   "Service link registry — sibling API URLs, portal URLs, and link modes",
   "Auth handoff — short-lived, single-use tokens for portal session open",
   "Audit and billing surface — operator action logs and plan/SKU exposure"
  ],
  "outcomes": [
   "One login for the entire suite instead of multiplying credentials per module",
   "15+ entitleable product SKUs with per-tenant toggles — no redeploy when sales closes an upsell",
   "Zero shared database tables across product boundaries — each module owns its persistence",
   "Seconds-level handoff token open time from Suite Home to product portal",
   "Federated operator view across entitled products without five separate admin consoles",
   "Audit trail for entitlement, service-link, and membership changes"
  ],
  "outcomeNote": "Suite Platform gives multi-product business software teams a single operating system for the workflows that matter—visibility for leadership, structure for operators, and a foundation for the next phase of growth.",
  "tech": [
   "NestJS API",
   "Next.js portal",
   "TypeScript contracts",
   "Supabase / PostgreSQL",
   "JSON file store (local dev)",
   "Stripe plan references"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/vehicle-maintenance-platform-checklist-guide",
    "title": "Mobility & fleet apps Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/vehicle-maintenance-platform-buyers-guide-guide",
    "title": "Mobility & fleet apps Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/guides/taxi-platform-stack-guide",
    "title": "Choosing a Tech Stack for Multi-package UK transfer booking platform in 2026",
    "kind": "Guide"
   }
  ]
 },
 {
  "slug": "synovo-labs",
  "name": "Synovo Labs",
  "tagline": "Animation-first Synovo Labs homepage—Next.js 15, GSAP timelines, Framer Motion flip cards, hero video, and six service narratives.",
  "pills": [
   "Web",
   "UI/UX"
  ],
  "image": "/images/portfolio/synovo-labs.png",
  "overview": "Synovo Labs: Animation-first Synovo Labs homepage—Next.js 15, GSAP timelines, Framer Motion flip cards, hero video, and six service narratives. A high-impact agency showcase for technical evaluators.",
  "industry": "Agency single-page marketing site",
  "stack": "Next.js 15, React 19, TypeScript, Tailwind CSS 3.4",
  "servicesLabel": "Web Development, UI/UX Design",
  "liveUrl": "https://synovolabs.com",
  "liveLabel": "synovolabs.com",
  "background": [
   "Synovo Labs is a Chicago-based multi-service agency offering AI, web and mobile development, video, SEO, games, and medical billing services. The agency needed a homepage that would immediately prove its frontend craft to technical buyers.",
   "Tekvers built a single-page, animation-first marketing site where motion itself is the pitch: a preloader, a video hero, flip-card service panels, and custom carousels that tell the agency's story in one long, polished scroll."
  ],
  "challenge": [
   "A multi-service agency needed a homepage that showed off frontend craft—preloader, video hero, flip cards, carousels—while clearly presenting its services, portfolio, and testimonials."
  ],
  "solution": [
   "Synovo Labs: Animation-first Synovo Labs homepage—Next.js 15, GSAP timelines, Framer Motion flip cards, hero video, and six service narratives.",
   "A high-impact agency showcase for technical evaluators."
  ],
  "steps": [
   {
    "title": "Motion as the product proof",
    "body": "GSAP entrances and Framer Motion flip and scroll effects carry the \"we build polished frontends\" message across one long page."
   },
   {
    "title": "Content built into the design",
    "body": "Services, testimonials, and portfolio highlights are built directly into section components for maximum design control and speed."
   },
   {
    "title": "Focused technology stack",
    "body": "A lean Next.js 15, GSAP, and Framer Motion stack keeps the site fast despite heavy animation."
   }
  ],
  "delivered": [
   "Single-page Next.js 15 agency homepage",
   "GSAP preloader and section storytelling",
   "Framer Motion service flip cards and interaction polish",
   "Hero background video and custom technology/process carousels",
   "Portfolio and testimonial sections",
   "Contact section with enquiry form layout"
  ],
  "outcomes": [
   "High-impact agency showcase for technical evaluators",
   "Six service narratives including medical billing and revenue cycle management",
   "Motion-rich homepage that stays fast and responsive",
   "A lean, maintainable stack built on GSAP and Framer Motion"
  ],
  "outcomeNote": "Synovo Labs now sells with a site that demonstrates its frontend craft first-hand—Tekvers engineered ambitious GSAP and Framer Motion animation on a single, fast-loading page.",
  "tech": [
   "Next.js 15",
   "React 19",
   "TypeScript",
   "Tailwind CSS 3.4",
   "GSAP",
   "Framer Motion"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/synovo-labs-checklist-guide",
    "title": "Agency single-page marketing site Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/synovo-labs-buyers-guide-guide",
    "title": "Agency single-page marketing site Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/synovo-labs-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Agency single-page marketing site",
    "kind": "Article"
   },
   {
    "href": "/blog/synovo-labs-roi-2026",
    "title": "ROI of Agency single-page marketing site: Outcomes Patterned After Synovo Labs",
    "kind": "Article"
   },
   {
    "href": "/blog/synovo-labs-architecture-2026",
    "title": "Architecture Lessons from Synovo Labs: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/synovo-labs-playbook-2026",
    "title": "Synovo Labs: Agency single-page marketing site Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "table-tennis-backend",
  "name": "Table Tennis Backend",
  "tagline": "Express + MongoDB API for player registration, payment-proof upload, referral and cashback tracking, tournament management, and knockout brackets on Vercel.",
  "pills": [
   "Software",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/portfolio-website.png",
  "overview": "Table Tennis Backend: Express + MongoDB API for player registration, payment-proof upload, referral and cashback tracking, tournament management, and knockout brackets on Vercel. A complete API foundation for tournament registration and admin operations.",
  "industry": "Tournament registration & bracket API",
  "stack": "Node.js, Express 4, Mongoose 7, MongoDB",
  "servicesLabel": "Software Development, Cloud & DevOps",
  "background": [
   "Table tennis tournament organizers needed a dependable backend to run registration and competition. Tekvers built an Express REST API that handles player registration, payment-proof uploads, referral tracking, the tournament lifecycle, match scoring, and knockout brackets, with data stored in MongoDB via Mongoose and deployment on Vercel."
  ],
  "challenge": [
   "Organizers needed online registration with capacity limits and entry fees, admin approval tied to payment status, referral incentives, and match and bracket management—all from a single API."
  ],
  "solution": [
   "Table Tennis Backend: Express + MongoDB API for player registration, payment-proof upload, referral and cashback tracking, tournament management, and knockout brackets on Vercel.",
   "A complete API foundation for tournament registration and admin operations."
  ],
  "steps": [
   {
    "title": "Registration-first design",
    "body": "Players, tournaments, registrations, matches, and brackets are modelled as core entities, with admin approval steps built in."
   },
   {
    "title": "Proof-based payments",
    "body": "Players choose a payment method and upload proof of payment, which admins verify before approving the registration—suited to local bank and wallet transfers."
   },
   {
    "title": "Flexible deployment",
    "body": "The API runs locally for development and as a serverless deployment on Vercel, with security hardening through Helmet and rate limiting."
   }
  ],
  "delivered": [
   "Express REST API with JWT and bcrypt authentication",
   "User registration, referral validation, and cashback tracking",
   "Tournament management with capacity, fee, and prize modelling",
   "Match scoring and knockout bracket generation and advancement",
   "Payment-proof upload for registrations",
   "Vercel serverless deployment plus local development server",
   "Test scripts for key flows"
  ],
  "outcomes": [
   "API foundation for tournament registration and admin operations",
   "Referral and cashback tracking built into registration",
   "Bracket and match management for knockout play",
   "Cloud deployment on Vercel with MongoDB Atlas hosting"
  ],
  "outcomeNote": "Organizers can run the full flow—registration, payment proof, approval, and brackets—from one Express API, reducing manual admin work on tournament day.",
  "tech": [
   "Node.js",
   "Express 4",
   "Mongoose 7",
   "MongoDB",
   "JWT",
   "bcrypt",
   "Multer",
   "Helmet",
   "express-rate-limit",
   "Vercel"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   }
  ],
  "reading": [
   {
    "href": "/guides/table-tennis-backend-stack-guide",
    "title": "Choosing a Tech Stack for Tournament registration & bracket API in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/table-tennis-backend-checklist-guide",
    "title": "Tournament registration & bracket API Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/table-tennis-backend-buyers-guide-guide",
    "title": "Tournament registration & bracket API Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/table-tennis-backend-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Tournament registration & bracket API",
    "kind": "Article"
   },
   {
    "href": "/blog/table-tennis-backend-roi-2026",
    "title": "ROI of Tournament registration & bracket API: Outcomes Patterned After Table Tennis Backend",
    "kind": "Article"
   },
   {
    "href": "/blog/table-tennis-backend-architecture-2026",
    "title": "Architecture Lessons from Table Tennis Backend: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/table-tennis-backend-playbook-2026",
    "title": "Table Tennis Backend: Tournament registration & bracket API Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "tekvers",
  "name": "Tekvers",
  "tagline": "tekvers.com—Next.js 16 content platform, GSAP/Lenis interactive shell, programmatic city×service SEO, email lead capture, and first-party visitor analytics.",
  "pills": [
   "Web",
   "UI/UX"
  ],
  "image": "/images/portfolio/tekvers.png",
  "overview": "Tekvers: tekvers.com—Next.js 16 content platform, GSAP/Lenis interactive shell, programmatic city×service SEO, email lead capture, and first-party visitor analytics. A premium technology services site with distinctive interactive UX.",
  "industry": "Technology services corporate site (primary)",
  "stack": "Next.js 16, React 19, TypeScript, Tailwind CSS 4",
  "servicesLabel": "Web Development, UI/UX Design",
  "liveUrl": "https://tekvers.com",
  "liveLabel": "tekvers.com",
  "background": [
   "tekvers.com is Tekvers' flagship corporate website and the clearest demonstration of how the team builds for clients. It runs on Next.js 16 with secure HTTPS and canonical www routing, and all services, products, portfolio, blog, and guide content is managed as typed content modules—fast to build, easy to version, and free of CMS overhead."
  ],
  "challenge": [
   "Tekvers needed a flagship site that showed its delivery standards: interactive UX, deep service, product, portfolio, blog, and guide content, thousands of location-targeted SEO pages, reliable lead email, and first-party engagement analytics."
  ],
  "solution": [
   "Tekvers: tekvers.com—Next.js 16 content platform, GSAP/Lenis interactive shell, programmatic city×service SEO, email lead capture, and first-party visitor analytics.",
   "A premium technology services site with distinctive interactive UX."
  ],
  "steps": [
   {
    "title": "Brand experience as product proof",
    "body": "Motion and interaction patterns demonstrate the frontend quality clients hire Tekvers for."
   },
   {
    "title": "Programmatic SEO at scale",
    "body": "Service-by-city pages, robots rules, segmented sitemaps, and AI-crawler guidance support discovery across many markets."
   },
   {
    "title": "First-party analytics",
    "body": "Consent-aware analytics capture sessions and engagement events in MongoDB, giving the team privacy-respecting insight into how visitors use the site."
   }
  ],
  "delivered": [
   "Next.js 16 tekvers.com marketing platform",
   "GSAP/Lenis interactive shell with cookie consent",
   "Typed content modules for services, products, portfolio, blog, guides, and locations",
   "Programmatic location SEO with segmented sitemaps and AI-crawler guidance",
   "Nodemailer contact flow with spam protection",
   "MongoDB-backed visitor analytics with an internal reporting dashboard"
  ],
  "outcomes": [
   "Premium technology services site with distinctive interactive UX",
   "Large programmatic location-service SEO footprint",
   "Reliable lead capture straight to the team's inbox",
   "First-party traffic and engagement insight"
  ],
  "outcomeNote": "tekvers.com works as both a growth engine and proof of craft—interactive, content-rich, SEO-scaled, and instrumented with first-party analytics—built on the same modern Next.js stack Tekvers recommends to clients.",
  "tech": [
   "Next.js 16",
   "React 19",
   "TypeScript",
   "Tailwind CSS 4",
   "GSAP",
   "Lenis",
   "MongoDB",
   "Nodemailer",
   "react-markdown"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/tekvers-checklist-guide",
    "title": "Technology services corporate site (primary) Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/tekvers-buyers-guide-guide",
    "title": "Technology services corporate site (primary) Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/tekvers-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Technology services corporate site (primary)",
    "kind": "Article"
   },
   {
    "href": "/blog/tekvers-roi-2026",
    "title": "ROI of Technology services corporate site (primary): Outcomes Patterned After Tekvers",
    "kind": "Article"
   },
   {
    "href": "/blog/tekvers-architecture-2026",
    "title": "Architecture Lessons from Tekvers: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/tekvers-playbook-2026",
    "title": "Tekvers: Technology services corporate site (primary) Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "textile-erp",
  "name": "Textile ERP",
  "tagline": "ERP for textile and garment manufacturers—connecting spinning, weaving, dyeing, and garment production with inventory, finance, and reporting.",
  "pills": [
   "ERP"
  ],
  "image": "/images/portfolio/textile-erp.jpeg",
  "overview": "Textile ERP: ERP for textile and garment manufacturers—connecting spinning, weaving, dyeing, and garment production with inventory, finance, and reporting. One connected view of the production chain.",
  "industry": "Textile & garment manufacturing ERP",
  "stack": "React, .NET Core, SQL Server, Flutter",
  "servicesLabel": "ERP & Digital Transformation",
  "background": [
   "Textile and garment manufacturers run long, multi-stage production chains—from spinning and weaving to dyeing and garment finishing. When each stage runs on separate spreadsheets or legacy tools, management loses sight of work-in-progress, material usage, and costs.",
   "Tekvers delivers ERP solutions for textile manufacturers that bring production stages, inventory, and finance into one connected system."
  ],
  "challenge": [
   "Textile manufacturers needed one view of production across spinning, weaving, dyeing, and garment stages, connected to inventory and finance, so they could plan better and control costs."
  ],
  "solution": [
   "Textile ERP: ERP for textile and garment manufacturers—connecting spinning, weaving, dyeing, and garment production with inventory, finance, and reporting.",
   "One connected view of the production chain."
  ],
  "steps": [
   {
    "title": "Stage-by-stage production modelling",
    "body": "Production is modelled around the real textile stages—spinning, weaving, dyeing, and garment manufacturing—so work-in-progress can be tracked end to end."
   },
   {
    "title": "Connected operations",
    "body": "Inventory and finance are linked to production, so material usage and costs flow through automatically."
   },
   {
    "title": "Insight for management",
    "body": "Power BI reporting and mobile access give managers visibility on the factory floor and in the office."
   }
  ],
  "delivered": [
   "Textile production modules for spinning, weaving, dyeing, and garments",
   "Inventory and finance integration",
   "Management reporting dashboards"
  ],
  "outcomes": [
   "One connected view of the production chain",
   "Better cost and material control across stages"
  ],
  "outcomeNote": "Textile ERP helps manufacturers replace disconnected tools with one system, giving management clear visibility from raw material to finished garment.",
  "tech": [
   "React",
   ".NET Core",
   "SQL Server",
   "Flutter",
   "Power BI"
  ],
  "services": [
   {
    "href": "/services/erp-digital-transformation",
    "label": "ERP & Digital Transformation"
   }
  ],
  "reading": [
   {
    "href": "/guides/textile-erp-stack-guide",
    "title": "Choosing a Tech Stack for Textile & garment manufacturing (portfolio brief) in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/textile-erp-checklist-guide",
    "title": "Textile & garment manufacturing (portfolio brief) Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/textile-erp-buyers-guide-guide",
    "title": "Textile & garment manufacturing (portfolio brief) Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/textile-erp-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Textile & garment manufacturing (portfolio brief)",
    "kind": "Article"
   },
   {
    "href": "/blog/textile-erp-roi-2026",
    "title": "ROI of Textile & garment manufacturing (portfolio brief): Outcomes Patterned After Textile ERP",
    "kind": "Article"
   },
   {
    "href": "/blog/textile-erp-architecture-2026",
    "title": "Architecture Lessons from Textile ERP: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/textile-erp-playbook-2026",
    "title": "Textile ERP: Textile & garment manufacturing (portfolio brief) Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "trading-community-landing",
  "name": "Trading Community Landing",
  "tagline": "Forex Rocket—a Telegram-first XAUUSD and BTC signals landing page built on Next.js 16 with GSAP motion and a gold/red brand theme.",
  "pills": [
   "Web",
   "UI/UX",
   "Marketing"
  ],
  "image": "/images/portfolio/forex-rocket.jpeg",
  "overview": "Forex Rocket: a Telegram-first XAUUSD and BTC signals landing page built on Next.js 16 with GSAP motion and a gold/red brand theme. A clear public funnel into the Telegram signals community.",
  "industry": "Fintech / signals marketing landing",
  "stack": "Next.js 16, React 19, TypeScript, Tailwind CSS 3.4",
  "servicesLabel": "Web Development, Digital Marketing, UI/UX Design",
  "background": [
   "Forex Rocket is a trading signals community focused on XAUUSD (Gold) and BTC, with Telegram as its home. Tekvers built a fast single-page Next.js landing that introduces the community, explains the free channel and VIP access through a Vantage account or IB move, and sends every visitor straight to the Telegram invite or the VIP admin chat."
  ],
  "challenge": [
   "Prospects needed a polished public page covering the pairs the community trades, the pricing model, events, rules, and FAQs—so they could make a confident decision before joining on Telegram."
  ],
  "solution": [
   "Forex Rocket: a Telegram-first XAUUSD and BTC signals landing page built on Next.js 16 with GSAP motion and a gold/red brand theme.",
   "A clear public funnel into the Telegram signals community."
  ],
  "steps": [
   {
    "title": "Messaging-first funnel",
    "body": "Every primary CTA points to Telegram—the site educates and converts, and the community lives where members already are."
   },
   {
    "title": "Trust sections",
    "body": "Pricing, rules, and FAQ sections answer common questions up front and cut onboarding support."
   },
   {
    "title": "Premium brand motion",
    "body": "GSAP-animated sections and a bold gold/red theme give the community a confident, high-energy first impression."
   }
  ],
  "delivered": [
   "Next.js 16 single-page Forex Rocket landing",
   "GSAP-animated marketing sections",
   "Configurable Telegram community and VIP admin links",
   "Gold/red brand theme with Outfit font",
   "Lightweight, fast-loading static architecture"
  ],
  "outcomes": [
   "Clear public funnel into the Telegram signals community",
   "Self-serve answers for the pricing model and rules",
   "Maintainable marketing surface for campaigns"
  ],
  "outcomeNote": "Prospects understand the XAUUSD/BTC offer and the VIP path in one scroll, then join through Telegram—without staff repeating the same onboarding answers.",
  "tech": [
   "Next.js 16",
   "React 19",
   "TypeScript",
   "Tailwind CSS 3.4",
   "GSAP",
   "Outfit font"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/digital-marketing",
    "label": "Digital Marketing"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": [
   {
    "href": "/guides/trading-community-landing-stack-guide",
    "title": "Choosing a Tech Stack for Fintech / signals marketing landing in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/trading-community-landing-checklist-guide",
    "title": "Fintech / signals marketing landing Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/trading-community-landing-buyers-guide-guide",
    "title": "Fintech / signals marketing landing Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/trading-community-landing-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Fintech / signals marketing landing",
    "kind": "Article"
   },
   {
    "href": "/blog/trading-community-landing-roi-2026",
    "title": "ROI of Fintech / signals marketing landing: Outcomes Patterned After Trading Community Landing",
    "kind": "Article"
   },
   {
    "href": "/blog/trading-community-landing-architecture-2026",
    "title": "Architecture Lessons from Trading Community Landing: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/trading-community-landing-playbook-2026",
    "title": "Trading Community Landing: Fintech / signals marketing landing Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "vehicle-maintenance-platform",
  "name": "Vehicle Maintenance Platform",
  "tagline": "Offline-first Flutter car-maintenance tracker paired with a NestJS/MongoDB API for multi-user vehicle and service management.",
  "pills": [
   "UI/UX",
   "Software",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/heathrow.jpeg",
  "overview": "Vehicle Maintenance Platform: an offline-first Flutter car-maintenance tracker paired with a NestJS/MongoDB API for multi-user vehicle and service management. On-device vehicle inventory and a solid maintenance data foundation.",
  "industry": "Mobility & fleet apps",
  "stack": "Flutter, Provider, sqflite, NestJS 11",
  "servicesLabel": "Software Development, UI/UX Design, Cloud & DevOps",
  "background": [
   "Car owners lose track of service history, receipts, and upcoming maintenance. Tekvers built a vehicle maintenance platform around a Flutter mobile app that stores the garage on the device with SQLite, so records are available anywhere—even offline. Alongside it, a NestJS API models users, cars, maintenance records, and notifications with JWT authentication and role-based access, giving the product a foundation for multi-user and fleet scenarios. The engagement also included a React TailAdmin admin client and a code-generation CLI that speeds up building NestJS GraphQL modules."
  ],
  "challenge": [
   "Vehicle owners needed a dependable place to keep service history and due dates, and the business needed a server-side domain model that could support multiple users and vehicles as the product grows."
  ],
  "solution": [
   "Vehicle Maintenance Platform: an offline-first Flutter car-maintenance tracker paired with a NestJS/MongoDB API for multi-user vehicle and service management.",
   "On-device vehicle inventory and a solid maintenance data foundation."
  ],
  "steps": [
   {
    "title": "Offline-first mobile",
    "body": "SQLite keeps the garage usable without a connection, so owners can log and review service records at the workshop."
   },
   {
    "title": "API as companion domain",
    "body": "NestJS models the same cars and maintenance concepts with ownership rules and analytics queries, ready for authenticated clients."
   },
   {
    "title": "Developer tooling",
    "body": "A form code-generator CLI and an admin client speed up building and operating related products."
   }
  ],
  "delivered": [
   "Flutter maintenance tracker with Provider and sqflite",
   "NestJS 11 API for cars, maintenance, users, and notifications",
   "JWT auth and admin-gated user management",
   "Maintenance aggregation with upcoming and overdue queries",
   "React TailAdmin admin client",
   "NestJS GraphQL form code-generator CLI with examples"
  ],
  "outcomes": [
   "On-device vehicle inventory and maintenance history",
   "Multi-role NestJS API ready for authenticated clients",
   "Upcoming and overdue maintenance insight for owners",
   "Reusable tooling that accelerates future module delivery"
  ],
  "outcomeNote": "Owners keep a durable maintenance record in their pocket, and the business has a clean server-side domain model to grow into multi-user and fleet offerings.",
  "tech": [
   "Flutter",
   "Provider",
   "sqflite",
   "NestJS 11",
   "Mongoose",
   "Passport JWT",
   "React TailAdmin",
   "TypeScript CLI tooling"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   },
   {
    "href": "/services/cloud-devops",
    "label": "Cloud & DevOps"
   }
  ],
  "reading": [
   {
    "href": "/guides/vehicle-maintenance-platform-checklist-guide",
    "title": "Mobility & fleet apps Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/vehicle-maintenance-platform-buyers-guide-guide",
    "title": "Mobility & fleet apps Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/vehicle-maintenance-platform-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Mobility & fleet apps",
    "kind": "Article"
   },
   {
    "href": "/blog/vehicle-maintenance-platform-roi-2026",
    "title": "ROI of Mobility & fleet apps: Outcomes Patterned After Vehicle Maintenance Platform",
    "kind": "Article"
   },
   {
    "href": "/blog/vehicle-maintenance-platform-architecture-2026",
    "title": "Architecture Lessons from Vehicle Maintenance Platform: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/vehicle-maintenance-platform-playbook-2026",
    "title": "Vehicle Maintenance Platform: Mobility & fleet apps Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "voxity",
  "name": "Voxity",
  "tagline": "Next.js 14 glassmorphism agency site—twelve services, project showcase, Perspectives articles, and automated proposal and newsletter email.",
  "pills": [
   "Web",
   "UI/UX",
   "Marketing"
  ],
  "image": "/images/portfolio/voxity.png",
  "overview": "Voxity: a Next.js 14 glassmorphism agency site with twelve services, a project showcase, Perspectives articles, and automated proposal and newsletter email. A web presence that supports Web3 go-to-market storytelling.",
  "industry": "Web3 marketing agency site",
  "stack": "Next.js 14, React 18, TypeScript, Tailwind CSS",
  "servicesLabel": "Web Development, UI/UX Design, Social Media Management",
  "liveUrl": "https://voxity.io",
  "liveLabel": "voxity.io",
  "background": [
   "Voxity is a Web3 growth, community, and go-to-market agency. Its offer spans ambassador programs, community management, influencer and affiliate marketing, fundraising support, UI/UX, 3D animation, presales, and performance marketing for crypto, DeFi, NFT, and gaming projects. Tekvers built a crypto-native marketing website that showcases these services and past work, publishes thought leadership, and turns visitors into partnership conversations. The site is deployed on Vercel for fast global delivery."
  ],
  "challenge": [
   "A Web3 agency needed a site with crypto-native visual sensibility and strong project proof that converts visitors into partnership proposals."
  ],
  "solution": [
   "Voxity: a Next.js 14 glassmorphism agency site with twelve services, a project showcase, Perspectives articles, and automated proposal and newsletter email.",
   "A web presence that supports Web3 go-to-market storytelling."
  ],
  "steps": [
   {
    "title": "Web3 visual system",
    "body": "Glassmorphism depth and motion that feel native to crypto audiences without sacrificing form readability."
   },
   {
    "title": "Services & proof architecture",
    "body": "Twelve services, a project showcase, and Perspectives articles answer buyer questions before a proposal request."
   },
   {
    "title": "Direct lead delivery",
    "body": "Proposal and newsletter forms send straight to the team’s inbox via SMTP for fast follow-up."
   }
  ],
  "delivered": [
   "Dark glassmorphism Next.js site for voxity.io",
   "Animated sections with Framer Motion",
   "Twelve service cards and a project showcase",
   "Six Perspectives articles with markdown rendering",
   "Nodemailer proposal and newsletter email delivery",
   "LinkedIn company link and email contact surfaces"
  ],
  "outcomes": [
   "Agency web presence supporting Web3 GTM storytelling",
   "Clear service packaging that accelerates proposal conversations",
   "Reliable SMTP lead delivery with fallback ports",
   "Thought-leadership content that builds credibility"
  ],
  "outcomeNote": "Voxity’s site reads as a Web3-native agency—motion, proof, Perspectives, and a direct path to a partnership conversation.",
  "tech": [
   "Next.js 14",
   "React 18",
   "TypeScript",
   "Tailwind CSS",
   "Framer Motion",
   "Nodemailer",
   "react-markdown"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   },
   {
    "href": "/services/social-media-management",
    "label": "Social Media Management"
   }
  ],
  "reading": [
   {
    "href": "/guides/voxity-stack-guide",
    "title": "Choosing a Tech Stack for Web3 marketing agency site in 2026",
    "kind": "Guide"
   },
   {
    "href": "/guides/voxity-checklist-guide",
    "title": "Web3 marketing agency site Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/voxity-buyers-guide-guide",
    "title": "Web3 marketing agency site Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/voxity-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Web3 marketing agency site",
    "kind": "Article"
   },
   {
    "href": "/blog/voxity-roi-2026",
    "title": "ROI of Web3 marketing agency site: Outcomes Patterned After Voxity",
    "kind": "Article"
   },
   {
    "href": "/blog/voxity-architecture-2026",
    "title": "Architecture Lessons from Voxity: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/voxity-playbook-2026",
    "title": "Voxity: Web3 marketing agency site Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "wingz-impex",
  "name": "Wingz Impex",
  "tagline": "Wingz Impex three-tier platform—Next.js public catalog, TailAdmin CMS, and Express/MongoDB API for products, brands, blogs, quotes, and supplier intake.",
  "pills": [
   "Web",
   "Software"
  ],
  "image": "/images/portfolio/wingsimpex.png",
  "overview": "Wingz Impex: a three-tier platform with a Next.js public catalog, TailAdmin CMS, and Express/MongoDB API for products, brands, blogs, quotes, and supplier intake. A live food trading discovery surface with a self-managed catalog.",
  "industry": "Food & beverage trading catalog platform",
  "stack": "Next.js 14, React 18, TypeScript, Tailwind",
  "servicesLabel": "Software Development, Web Development",
  "liveUrl": "https://wingzimpex.com",
  "liveLabel": "wingzimpex.com",
  "background": [
   "Wingz Impex is a food and beverage trading business that sells through quotes and supplier relationships rather than a consumer checkout. Tekvers built a three-tier platform: a Next.js public catalog and company site, a React TailAdmin CMS for staff, and an Express/MongoDB API that manages products, categories, brands, blogs, quote requests, and supplier applications. Buyers browse the range and request quotes, while the team keeps the catalog and content current themselves."
  ],
  "challenge": [
   "A food trading business needed a browsable catalog, company pages, blogs and updates, quote requests, and supplier applications that staff can manage—built around how trading deals actually close."
  ],
  "solution": [
   "Wingz Impex: a three-tier platform with a Next.js public catalog, TailAdmin CMS, and Express/MongoDB API for products, brands, blogs, quotes, and supplier intake.",
   "A live food trading discovery surface with a self-managed catalog."
  ],
  "steps": [
   {
    "title": "Trading catalog model",
    "body": "Products and nested categories are shared by the storefront and admin, so updates appear instantly."
   },
   {
    "title": "Quote- and supplier-led intake",
    "body": "Lead workflows match how trading inquiries close—quote requests and supplier applications land in one admin inbox."
   },
   {
    "title": "Self-serve content",
    "body": "Staff publish blogs, brands, and products from the CMS without developer help."
   }
  ],
  "delivered": [
   "Next.js 14 Wingz Impex public catalog and company site",
   "React TailAdmin CMS for blogs, products, brands, categories, suppliers, and quotes",
   "Express/MongoDB REST API with JWT authentication",
   "Quote request and supplier application funnels",
   "Media upload handling for products and content",
   "Swagger API documentation for development"
  ],
  "outcomes": [
   "Live food trading discovery surface with a self-managed catalog",
   "Quote and supplier intake integrated with the admin inbox",
   "Content updates via blogs without a separate CMS product",
   "A platform shaped around B2B trading workflows"
  ],
  "outcomeNote": "Wingz Impex presents its catalog and company story online and captures trading demand in one system—Tekvers replaced ad-hoc product lists with a three-tier platform staff can operate themselves.",
  "tech": [
   "Next.js 14",
   "React 18",
   "TypeScript",
   "Tailwind",
   "Express 4",
   "Mongoose 7",
   "MongoDB",
   "JWT",
   "Redux Toolkit",
   "Axios"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   }
  ],
  "reading": [
   {
    "href": "/guides/wingz-impex-checklist-guide",
    "title": "Food & beverage trading catalog platform Implementation Checklist for Growing Teams",
    "kind": "Guide"
   },
   {
    "href": "/guides/wingz-impex-buyers-guide-guide",
    "title": "Food & beverage trading catalog platform Buyer's Guide: How to Evaluate Vendors (2026)",
    "kind": "Guide"
   },
   {
    "href": "/blog/wingz-impex-mistakes-2026",
    "title": "7 Mistakes Teams Make Before Building Food & beverage trading catalog platform",
    "kind": "Article"
   },
   {
    "href": "/blog/wingz-impex-roi-2026",
    "title": "ROI of Food & beverage trading catalog platform: Outcomes Patterned After Wingz Impex",
    "kind": "Article"
   },
   {
    "href": "/blog/wingz-impex-architecture-2026",
    "title": "Architecture Lessons from Wingz Impex: What We Shipped and Why",
    "kind": "Article"
   },
   {
    "href": "/blog/wingz-impex-playbook-2026",
    "title": "Wingz Impex: Food & beverage trading catalog platform Implementation Playbook (2026)",
    "kind": "Article"
   }
  ]
 },
 {
  "slug": "woocommerce-integration-layer",
  "name": "WooCommerce Integration Layer",
  "tagline": "Typed Express middleware that securely connects custom tools to WooCommerce products, orders, and customers.",
  "pills": [
   "Software",
   "Cloud & Security"
  ],
  "image": "/images/portfolio/mern-stack-cms.png",
  "overview": "WooCommerce Integration Layer: typed Express middleware that securely connects custom tools to WooCommerce products, orders, and customers. A safer pattern for server-side WooCommerce access.",
  "industry": "Commerce middleware / API bridge",
  "stack": "Express, TypeScript, WooCommerce REST API, Node.js",
  "servicesLabel": "Software Development, CRM Integrations, Cybersecurity",
  "background": [
   "Merchants running WooCommerce often need custom operational tools that read and update store data. Tekvers built a lightweight TypeScript Express integration layer that sits between those tools and WooCommerce, keeping WooCommerce as the single system of record while giving developers a clean, typed interface for products, orders, and customers. A React TypeScript dashboard starter is included as a base for future internal tools."
  ],
  "challenge": [
   "Ad-hoc WooCommerce API calls from scripts are brittle and risk exposing store credentials.",
   "Operators needed a thin server layer that keeps credentials server-side and standardizes access to store data."
  ],
  "solution": [
   "WooCommerce Integration Layer: typed Express middleware that securely connects custom tools to WooCommerce products, orders, and customers.",
   "A safer pattern for server-side WooCommerce access."
  ],
  "steps": [
   {
    "title": "Credential isolation",
    "body": "Store credentials stay on the server, so client tools never handle sensitive keys."
   },
   {
    "title": "Thin CRUD proxy",
    "body": "Products, orders, and customers map directly to WooCommerce operations without duplicating catalog storage."
   },
   {
    "title": "Focused scope",
    "body": "A small, well-typed layer that is easy to extend into custom operational tools."
   }
  ],
  "delivered": [
   "TypeScript Express WooCommerce bridge",
   "Server-side credential handling",
   "Products, orders, and customers proxy endpoints",
   "React TypeScript dashboard starter",
   "Compiled production build output"
  ],
  "outcomes": [
   "Safer pattern for server-side WooCommerce access",
   "Reusable starting point for custom operational tools",
   "WooCommerce remains the single source of truth"
  ],
  "outcomeNote": "Merchants keep WooCommerce as the engine while custom tooling talks to it through a secure, typed Express layer.",
  "tech": [
   "Express",
   "TypeScript",
   "WooCommerce REST API",
   "Node.js"
  ],
  "services": [
   {
    "href": "/services/software-development",
    "label": "Software Development"
   },
   {
    "href": "/services/crm-integrations",
    "label": "CRM Integrations"
   },
   {
    "href": "/services/cybersecurity",
    "label": "Cybersecurity"
   }
  ],
  "reading": []
 },
 {
  "slug": "writer-website",
  "name": "Writer Website",
  "tagline": "Nawa Sohail full-stack author site—Next.js 15 storefront and admin, Express/MongoDB API, role-based access, cart/checkout, and PayFast-compatible payments.",
  "pills": [
   "Web",
   "UI/UX"
  ],
  "image": "/images/portfolio/nawa-sohail.jpeg",
  "overview": "Writer Website: a Nawa Sohail full-stack author site with a Next.js 15 storefront and admin, Express/MongoDB API, role-based access, cart/checkout, and PayFast-compatible payments. An operable author brand with catalog and content surfaces.",
  "industry": "Author platform with books commerce",
  "stack": "Next.js 15, React 19, TypeScript, Tailwind CSS",
  "servicesLabel": "Web Development, UI/UX Design",
  "liveUrl": "https://nawasohail.com",
  "liveLabel": "nawasohail.com",
  "background": [
   "Author Nawa Sohail needed more than a brochure site. Tekvers built a full-stack author platform: a Next.js 15 public site with an integrated admin dashboard, backed by an Express/MongoDB API. Readers browse and buy books, read the blog, explore the gallery, and leave reviews, while payments run through a PayFast-compatible integration. Built-in fallback content keeps key pages available even if the API is temporarily unreachable."
  ],
  "challenge": [
   "A published author needed books ecommerce, a blog, gallery, and reviews—plus an admin console to manage it all—instead of relying on static brochure pages."
  ],
  "solution": [
   "Writer Website: a Nawa Sohail full-stack author site with a Next.js 15 storefront and admin, Express/MongoDB API, role-based access, cart/checkout, and PayFast-compatible payments.",
   "An operable author brand with catalog and content surfaces."
  ],
  "steps": [
   {
    "title": "Author-brand commerce",
    "body": "Books and content sit side by side with cart and checkout, rather than in a generic theme store."
   },
   {
    "title": "Role-gated dashboard",
    "body": "Customer and admin roles protect content and catalog management."
   },
   {
    "title": "Local payment integration",
    "body": "PayFast-compatible payments alongside cash on delivery suit the author’s Pakistani readership."
   }
  ],
  "delivered": [
   "Next.js 15 author storefront and admin dashboard",
   "Express/MongoDB API with role-based authentication",
   "Books, blog, gallery, reviews, and orders modules",
   "Cart, wishlist, and checkout flows",
   "PayFast-compatible payment integration",
   "Resilient fallback content when the API is unavailable"
  ],
  "outcomes": [
   "Operable author brand with catalog and content surfaces",
   "Admin self-serve for books and editorial assets",
   "Order path with COD and online payment options",
   "Resilience when the API is temporarily unavailable"
  ],
  "outcomeNote": "Nawa Sohail’s readers browse books and content and buy through checkout, while the author manages the catalog from the dashboard—Tekvers delivered a real author commerce platform.",
  "tech": [
   "Next.js 15",
   "React 19",
   "TypeScript",
   "Tailwind CSS",
   "Express",
   "MongoDB/Mongoose",
   "JWT",
   "PayFast"
  ],
  "services": [
   {
    "href": "/services/web-development-pakistan",
    "label": "Web Development"
   },
   {
    "href": "/services/ui-ux-design",
    "label": "UI/UX Design"
   }
  ],
  "reading": []
 }
];

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
