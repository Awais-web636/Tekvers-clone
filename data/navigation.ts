import type { NavGroup } from "@/types";

export const mainNav: NavGroup[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Case studies", href: "/projects" },
  { label: "Insights", href: "/guides" },
];

export const megaMenus = {
  About: {
    description: "A software and AI studio building products and custom systems for businesses worldwide.",
    cta: { label: "Our story", href: "/about" },
    groups: [
      {
        heading: "Company",
        items: [
          { label: "Who we are", description: "Mission, team and approach", href: "/about" },
          { label: "What we do", description: "Capabilities at a glance", href: "/services" },
          { label: "Our products", description: "Software we build and run", href: "/products" },
          { label: "Portfolio", description: "Selected work", href: "/projects" },
        ],
      },
      {
        heading: "Connect",
        items: [
          { label: "Contact us", description: "Start a project conversation", href: "/contact" },
          { label: "Blog", description: "Notes from the team", href: "/blog" },
          { label: "Guides", description: "Buyer and how-to guides", href: "/guides" },
        ],
      },
    ],
  },
  Services: {
    description: "End-to-end delivery, from AI and automation to web, mobile, ERP and cloud.",
    cta: { label: "All services", href: "/services" },
    groups: [
      {
        heading: "AI & automation",
        items: [
          { label: "AI & machine learning", href: "/services/ai-machine-learning" },
          { label: "Generative AI & LLMs", href: "/services/generative-ai-llm" },
          { label: "AI receptionist & voice", href: "/services/ai-receptionist" },
          { label: "Process automation", href: "/services/business-process-automation" },
          { label: "Workflow automation", href: "/services/workflow-automation" },
        ],
      },
      {
        heading: "Build",
        items: [
          { label: "Custom software", href: "/services/software-development" },
          { label: "Web applications", href: "/services/web-development-pakistan" },
          { label: "Mobile apps", href: "/services/mobile-app-development" },
          { label: "E-commerce", href: "/services/ecommerce-solutions" },
        ],
      },
      {
        heading: "Business systems",
        items: [
          { label: "ERP & transformation", href: "/services/erp-digital-transformation" },
          { label: "CRM integrations", href: "/services/crm-integrations" },
          { label: "Data analytics", href: "/services/data-analytics" },
          { label: "Cloud & DevOps", href: "/services/cloud-devops" },
          { label: "Quality assurance", href: "/services/quality-assurance" },
        ],
      },
    ],
  },
  Products: {
    description: "Software we build and run, ready to help your business work better.",
    cta: { label: "All products", href: "/products" },
    groups: [
      {
        heading: "Business suite",
        items: [
          { label: "Suite platform", href: "/products/platform" },
          { label: "CRM", href: "/products/crm" },
          { label: "POS", href: "/products/pos" },
          { label: "Finance", href: "/products/finance" },
          { label: "HRM", href: "/products/hrm" },
        ],
      },
      {
        heading: "Flagship",
        items: [
          { label: "Zallo", description: "AI receptionist", href: "/products/zallo" },
          { label: "Tekvers ERP", description: "Operations and finance", href: "/products/erp" },
          { label: "Tekvers LIMS", description: "Laboratory information system", href: "/products/lims" },
          { label: "Tekvers TMS", description: "Industrial task management", href: "/products/tms" },
        ],
      },
      {
        heading: "Industry products",
        items: [
          { label: "Cosmetics ERP", href: "/products/cosmetics-personal-care-erp" },
          { label: "Pharmaceutical ERP", href: "/products/pharmaceutical-erp" },
          { label: "Property management", href: "/products/hostel-property-management-system" },
          { label: "Manpower ERP", href: "/products/manpower" },
        ],
      },
    ],
  },
  Solutions: {
    description: "Ready-made platforms for specific industries and operational needs.",
    cta: { label: "All solutions", href: "/solutions" },
    groups: [
      {
        heading: "Industry solutions",
        items: [
          { label: "Court & booking management", href: "/solutions/court-booking-management" },
          { label: "Property & resident management", href: "/solutions/hostel-property-management" },
        ],
      },
    ],
  },
  "Case studies": {
    description: "Real systems we have shipped, with the problems they solved.",
    cta: { label: "All case studies", href: "/projects" },
    groups: [
      {
        heading: "ERP & operations",
        items: [
          { label: "Textile ERP", href: "/projects/textile-erp" },
          { label: "Pharmaceutical ERP", href: "/projects/pharmaceutical-erp" },
          { label: "Manpower ERP", href: "/projects/manpower" },
        ],
      },
      {
        heading: "Platforms & apps",
        items: [
          { label: "Zallo", href: "/projects/zallo" },
          { label: "Altitude Arena", href: "/projects/sports-venue-booking-platform" },
          { label: "Property management", href: "/projects/hostel-property-management-system" },
        ],
      },
    ],
  },
} as const;

export const footerServices = [
  { label: "AI & Machine Learning", href: "/services/ai-machine-learning" },
  { label: "Generative AI & LLMs", href: "/services/generative-ai-llm" },
  { label: "AI Receptionist & Voice AI", href: "/services/ai-receptionist" },
  { label: "Business Process Automation", href: "/services/business-process-automation" },
  { label: "CRM Integrations", href: "/services/crm-integrations" },
  { label: "Custom Software Development", href: "/services/software-development" },
  { label: "ERP Solutions", href: "/services/erp-digital-transformation" },
  { label: "Cloud Solutions", href: "/services/cloud-devops" },
  { label: "Web Applications", href: "/services/web-development-pakistan" },
];

export const footerCompany = [
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Portfolio", href: "/projects" },
  { label: "Global Locations", href: "/services/locations" },
  { label: "Guides", href: "/guides" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerProducts = [
  { label: "Tekvers ERP", href: "https://erp.tekvers.com" },
  { label: "Tekvers LIMS", href: "https://lims.tekvers.com" },
  { label: "Tekvers TMS", href: "https://tms.tekvers.com" },
  { label: "BuildOS (Construction)", href: "https://pms.tekvers.com" },
  { label: "Tekvers RMS (Restaurants)", href: "https://rms.tekvers.com" },
  { label: "Hostel Management", href: "https://hms.tekvers.com" },
  { label: "ManpowerHub", href: "https://mp.tekvers.com" },
];
