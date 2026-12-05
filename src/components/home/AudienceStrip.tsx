import { Building2, Store, PackageCheck } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";

const AUDIENCES = [
  {
    icon: Building2,
    title: "Wholesale & Distribution (B2B)",
    description:
      "Proforma invoices, bulk orders, customer ledgers, and credit & receivables tracking built for high-volume distributors.",
  },
  {
    icon: Store,
    title: "Retail & Supermarkets (B2C POS)",
    description:
      "Multi-tab fast POS counter, instant barcode/SKU lookup, cash/card/bank split payments, and thermal receipt printing.",
  },
  {
    icon: PackageCheck,
    title: "FMCG & Batch-Tracked Businesses",
    description:
      "Manufacturing & expiry date tracking, automatic FIFO batch deduction, and proactive low-stock & near-expiry alerts.",
  },
];

export default function AudienceStrip() {
  return (
    <section className="border-y border-slate-200 bg-slate-50/70 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            Who Is findoSoft For?
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
            Tailored for Growing UAE &amp; GCC Operations
          </h2>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {AUDIENCES.map((item, idx) => (
            <FadeIn key={item.title} delay={idx * 0.1}>
              <div className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-[#0D9488]/40 hover:shadow-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F0FDFA] text-[#0D9488]">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}