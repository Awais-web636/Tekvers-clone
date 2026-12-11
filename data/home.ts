// Homepage-specific content (mirrors the sections of https://www.tekvers.com/).
export const homeProductCards = [
  { slug: "platform", category: "Multi-product suite", name: "Suite Platform", tagline: "One gateway for your entire business software stack.", bullets: ["Suite home & federation", "Identity & membership", "Per-tenant entitlements"] },
  { slug: "crm", category: "Sales & customer ops", name: "CRM", tagline: "A CRM that grows with your suite — not against it.", bullets: ["Core sales entities", "Extended modules", "Sales pipeline"] },
  { slug: "pos", category: "Retail & front-of-house", name: "POS", tagline: "Checkout that connects to your CRM — not another silo.", bullets: ["Registers and sessions", "Product catalog", "Carts and tenders"] },
  { slug: "finance", category: "Accounting & finance", name: "Finance", tagline: "Finance that links to sales and procurement — not a monolith.", bullets: ["Currencies & chart of accounts", "Journal entries", "Accounts receivable"] },
  { slug: "hrm", category: "HR & people ops", name: "HRM", tagline: "People ops with interop built in — not an HR island.", bullets: ["Organization structure", "Leave management", "Payroll"] },
  { slug: "cosmetics-personal-care-erp", category: "Cosmetics & personal care", name: "Cosmetics & Personal Care ERP", tagline: "Complete digital transformation for cosmetic manufacturing, quality control, and compliance.", bullets: ["Formula & recipe management with revision control", "Batch processing & material consumption", "Raw material, in-process and finished goods QC"] },
  { slug: "pharmaceutical-erp", category: "Pharma & life sciences", name: "Pharmaceutical ERP", tagline: "Integrated ERP for pharma production, quality, compliance, and distribution.", bullets: ["Formula & recipe management", "Batch manufacturing control & scheduling", "Quality assurance & in-process QC"] },
  { slug: "hostel-property-management-system", category: "Hostels & housing", name: "Property & Resident Management System", tagline: "Every bed. Every branch. One system.", bullets: ["Lead tracking, applications, waitlists and bed offers", "Bed-level inventory hierarchy with concurrency-safe reservations", "Occupancy vs physical presence"] },
  { slug: "real-estate-ai", category: "Real estate operations", name: "Real Estate AI", tagline: "AI voice for property acquisition and disposition — not clinic booking alone.", bullets: ["Dedicated real-estate API & voice webhook handlers", "Lead capture with property association", "Acquisition & disposition outbound funnels"] },
  { slug: "manpower", category: "UAE workforce supply", name: "Manpower ERP", tagline: "One timesheet. Payroll and client invoice. Real margin.", bullets: ["Worker, deployment and site assignment management", "Timesheet capture with supervisor approval", "Single approved timesheet feeds payroll & invoicing"] },
  { slug: "outbound", category: "Outbound sales & agencies", name: "AI Outbound Dialer", tagline: "Outbound that qualifies leads — not inbound that answers them.", bullets: ["Campaign management with AI disclosure scripts", "CSV contact import with consent flags", "Dial loop with calling windows & DNC scrub"] },
  { slug: "medical-billing", category: "Med spa & clinics", name: "Medical Billing", tagline: "Collect deposits and balances — without a full POS or RCM stack.", bullets: ["Service catalog with pricing for estimates & voice quoting", "Deposit collection at booking via scheduling webhooks", "Invoice generation for patient balances"] },
] as const;

export const exploreLinks = [
  { label: "Zallo", href: "/products/zallo" },
  { label: "Tekvers ERP", href: "/products/erp" },
  { label: "Tekvers LIMS", href: "/products/lims" },
  { label: "Tekvers TMS", href: "/products/tms" },
  { label: "Suite Platform", href: "/products/platform" },
  { label: "CRM", href: "/products/crm" },
  { label: "POS", href: "/products/pos" },
  { label: "Finance", href: "/products/finance" },
  { label: "HRM", href: "/products/hrm" },
  { label: "HRM guide", href: "/guides/hrm-buyers-guide" },
  { label: "HRM use cases", href: "/blog/hrm-employee-lifecycle-use-cases" },
] as const;
