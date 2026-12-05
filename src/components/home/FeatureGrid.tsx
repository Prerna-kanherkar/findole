import Link from "next/link";
import {
  LayoutDashboard,
  Boxes,
  FileText,
  ShoppingCart,
  ShoppingBag,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";

const CORE_FEATURES = [
  {
    icon: LayoutDashboard,
    title: "Smart Dashboard & Live KPIs",
    desc: "Real-time sales, receivables, payables, cash/bank inflow, stock value, 6-month sales vs purchase trends, and an interactive Setup Guide.",
  },
  {
    icon: Boxes,
    title: "Inventory, Batches & Expiry (FIFO)",
    desc: "Product code-first catalog, batch/lot intake, expiry alerts, reorder thresholds, and bulk Excel price imports.",
  },
  {
    icon: FileText,
    title: "B2B Invoicing & Proformas",
    desc: "Create B2B tax invoices, proformas, and sales returns with 4 customizable print templates (Modern Banner, Classic Corporate, Clean Minimalist, Compact Thermal).",
  },
  {
    icon: ShoppingCart,
    title: "High-Speed B2C POS Counter",
    desc: "Multi-tab retail billing, instant SKU/barcode search, automatic FIFO batch stock locking, and instant receipt printing.",
  },
  {
    icon: ShoppingBag,
    title: "Purchases & Vendor Rate Comparison",
    desc: "Purchase Orders, Purchase Bills, Purchase Returns, and side-by-side vendor quote comparison to always buy at the best rate.",
  },
  {
    icon: ShieldCheck,
    title: "UAE VAT, Accounts & Audit Logs",
    desc: "Configurable VAT rates, Chart of Accounts & bank ledgers, UAE calendar-year (Jan 1 – Dec 31) filtering, and a complete account-level Audit Log.",
  },
];

export default function FeatureGrid() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            Core Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl">
            Everything You Need to Run &amp; Scale
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Six integrated modules working together in real time—no spreadsheets,
            no disconnected apps.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_FEATURES.map((feat, idx) => (
            <FadeIn key={feat.title} delay={idx * 0.08}>
              <div className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:border-[#0D9488] hover:shadow-lg hover:shadow-[#0F172A]/5">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F172A] text-white transition group-hover:bg-[#0D9488]">
                  <feat.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                  {feat.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {feat.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488] transition hover:text-[#0F172A]"
          >
            Explore all ERP modules in detail
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}