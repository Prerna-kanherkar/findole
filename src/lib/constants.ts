export const ERP_URLS = {
  portal: "https://erp.findosoft.com",
  login: "https://erp.findosoft.com/login",
  signup: "https://erp.findosoft.com/signup",
};

export const FEATURE_DROPDOWN = [
  { label: "Dashboard & Live KPIs", href: "/features#dashboard" },
  { label: "Inventory, Batches & FIFO", href: "/features#inventory" },
  { label: "B2B Invoicing & Proformas", href: "/features#sales-pos" },
  { label: "High-Speed B2C POS", href: "/features#sales-pos" },
  { label: "Purchases & Vendor Rates", href: "/features#purchases" },
  { label: "UAE VAT & Accounting", href: "/features#accounting" },
  { label: "Audit Logs & Support", href: "/features#audit" },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features", hasDropdown: true },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  product: [
    { label: "B2B Billing & Proformas", href: "/features#sales-pos" },
    { label: "B2C POS Counter", href: "/features#sales-pos" },
    { label: "Inventory & Batches", href: "/features#inventory" },
    { label: "Purchases & Vendor Rates", href: "/features#purchases" },
    { label: "Accounting & UAE VAT", href: "/features#accounting" },
    { label: "Audit Logs", href: "/features#audit" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Pricing & Free Trial", href: "/pricing" },
    { label: "Contact Us", href: "/contact" },
    { label: "Company Login", href: ERP_URLS.login, external: true },
    { label: "Start Free Trial", href: ERP_URLS.signup, external: true },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export const CONTACT_INFO = {
  tagline:
    "Cloud ERP, B2B Invoicing, Inventory & B2C POS built for UAE & GCC businesses. Precision in numbers, speed in execution.",
  address:
    "303, City Avenue, Opp. Pullman Hotels, Near DCC, Deira, Dubai, United Arab Emirates",
  phones: ["+971 04 284 2742", "+971 58 217 7254"],
  email: "info@gbrfindole.com",
  hours: "Mon – Sat, 9:00 AM – 6:00 PM GST",
};