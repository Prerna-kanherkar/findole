import {
  LayoutDashboard,
  Boxes,
  ShoppingCart,
  ShoppingBag,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";
import { ERP_URLS } from "@/lib/constants";

const MODULES = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    badge: "Module 01",
    title: "Dashboard & Business Intelligence",
    subtitle: "Real-time visibility into sales, cash flow, and stock health.",
    points: [
      "Top KPI cards: Total Sales (B2B + B2C), Total Receivable, Revenue Inflow (Cash vs Bank/Card), Purchase & Payable, and Available Stock Value.",
      "12 Quick Access shortcuts for one-click billing, POS, and stock operations.",
      "Proactive Low Stock & Near-Expiry Alerts alongside Top Selling Items and Recent Activity.",
      "Interactive 6-month Sales vs Purchases bar chart and Revenue & Collection breakdown.",
    ],
  },
  {
    id: "inventory",
    icon: Boxes,
    badge: "Module 02",
    title: "Masters & Inventory Control",
    subtitle: "Strict SKU, batch, and expiry accuracy powered by FIFO.",
    points: [
      "Items & Products: SKU/product code-first display, cost/selling prices, reorder points, units, categories, and manufacturers.",
      "Batches & Stock Intake: Manufacturing date, expiry date, batch numbers, automatic FIFO consumption, and near-expiry tracking.",
      "Parties: Dedicated pages & detail views for Customers, Vendors, and Manufacturers with complete transaction history.",
      "Bulk Operations: Excel bulk import for items and bulk price updates.",
    ],
  },
  {
    id: "sales-pos",
    icon: ShoppingCart,
    badge: "Module 03",
    title: "Sales & B2C POS",
    subtitle: "Handle wholesale B2B invoicing and high-speed retail checkout together.",
    points: [
      "B2B Sales: Tax Invoices, Proforma Invoices, Sales Returns, payment recording, due date & status filters.",
      "B2C POS Counter: Multi-tab checkout, customer mobile lookup, paid/balance bills, POS returns, and thermal receipt printing.",
      "Invoice Customization: 4 print templates (Modern Banner, Classic Corporate, Clean Minimalist, Compact Thermal) + logo & authorized signature toggles + custom prefixes/terms.",
    ],
  },
  {
    id: "purchases",
    icon: ShoppingBag,
    badge: "Module 04",
    title: "Purchases & Procurement",
    subtitle: "Streamline supplier orders and always buy at the best rate.",
    points: [
      "Complete procurement flow: Purchase Orders (POs), Purchase Bills, and Purchase Returns.",
      "Payable tracking with vendor-wise ledgers and due date monitoring.",
      "Vendor Rate Comparison: Side-by-side comparison across supplier quotes to protect margins.",
    ],
  },
  {
    id: "accounting",
    icon: Landmark,
    badge: "Module 05",
    title: "Accounting, Banking & UAE VAT",
    subtitle: "Clean, compliant books built for UAE & GCC regulations.",
    points: [
      "Account Master: Chart of Accounts (CoA), custom account groups, ledgers, and Bank/Cash account management.",
      "Tax & VAT: Configurable VAT/tax slabs and company tax registration (TRN/GSTIN) support.",
      "UAE Financial Year: Calendar-year (Jan 1 – Dec 31) default filtering with multi-year & custom date-range switching.",
    ],
  },
  {
    id: "audit",
    icon: ShieldCheck,
    badge: "Module 06",
    title: "Audit Logs & Support",
    subtitle: "Complete accountability and built-in helpdesk inside your portal.",
    points: [
      "Audit Logs: Account-level tracking of every create, update, delete, stock intake/adjustment, and settings change.",
      "10+ filters, JSON payload inspection, and instant CSV/print export for auditors.",
      "Support Tickets: Built-in company helpdesk to raise and track support requests directly inside the portal.",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F0FDFA] to-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Platform Capabilities
            </p>
            <h1 className="mt-3 text-3xl font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
              Every Module Your Business Needs
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
              Explore how findoSoft connects B2B invoicing, FIFO inventory, B2C
              POS, procurement, UAE VAT accounting, and audit trails in one
              unified cloud ERP.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Modules List */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {MODULES.map((mod, idx) => (
            <FadeIn key={mod.id} delay={idx * 0.05}>
              <div
                id={mod.id}
                className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#0D9488]/40 sm:p-10"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  {/* Module Header */}
                  <div className="lg:col-span-4">
                    <span className="inline-block rounded-full bg-[#F0FDFA] px-3 py-1 text-xs font-bold text-[#0D9488]">
                      {mod.badge}
                    </span>
                    <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                      <mod.icon className="h-6 w-6" />
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-[#0F172A]">
                      {mod.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {mod.subtitle}
                    </p>
                  </div>

                  {/* Module Bullet Points */}
                  <div className="lg:col-span-8">
                    <ul className="space-y-3.5">
                      {mod.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 rounded-lg bg-slate-50/80 p-3.5 text-sm leading-relaxed text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-200 bg-[#0F172A] py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Experience All 6 Modules with Your Free Trial
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              1-company free trial included. Ready in 2 minutes. No credit card
              required.
            </p>
            <a
              href={ERP_URLS.signup}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#0D9488] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-white hover:text-[#0F172A]"
            >
              Try All Features Free
              <ArrowRight className="h-4 w-4" />
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}