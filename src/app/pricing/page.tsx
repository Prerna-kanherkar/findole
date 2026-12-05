import { Check, ArrowRight, Sparkles, CalendarClock } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";
import Accordion, { FaqItem } from "@/components/ui/Accordion";
import { ERP_URLS } from "@/lib/constants";

const PLANS = [
  {
    name: "B2B Plan",
    badge: "Wholesale & Distribution",
    popular: false,
    desc: "Best for wholesalers, distributors, and service companies.",
    ctaLabel: "Start B2B Free Trial",
    features: [
      "B2B Bulk Sales, Proformas & Returns",
      "Purchases, POs & Vendor Rate Comparison",
      "Account Master (CoA, Ledgers & Banks)",
      "Configurable UAE VAT Rates & 4 Invoice Templates",
      "Masters, FIFO Batches, Expiry Alerts & Audit Logs",
    ],
  },
  {
    name: "B2C Plan",
    badge: "Most Popular • Includes Full B2B Suite",
    popular: true,
    desc: "Best for retail stores, supermarkets, and hybrid wholesale + retail businesses.",
    ctaLabel: "Start B2C + B2B Free Trial",
    features: [
      "Everything in B2B Plan included by default",
      "Multi-Tab High-Speed B2C POS Counter",
      "Automatic FIFO Batch Stock Locking",
      "Customer Mobile Lookup & Paid/Balance Bills",
      "B2C Retail Sales, POS Returns & Thermal Receipts",
    ],
  },
];

const FAQS: FaqItem[] = [
  {
    question: "Who is eligible for the free trial?",
    answer:
      "Every new account automatically receives a 1-company free trial to explore findoSoft's B2B and B2C modules before subscribing—no credit card required.",
  },
  {
    question: "Can I switch between the B2B and B2C plans later?",
    answer:
      "Yes. You can upgrade from the B2B Plan to the B2C Plan (which includes the full B2B suite) at any time without losing any invoices, batches, or accounting history.",
  },
  {
    question: "How does multi-company billing work?",
    answer:
      "You can manage multiple companies from a single account using Ctrl+K switching. Subscription cycles (Monthly, Quarterly, Annual, or custom multi-month) are managed flexibly per company.",
  },
  {
    question: "Is findoSoft compliant with UAE VAT?",
    answer:
      "Yes. findoSoft supports TRN registration, configurable VAT slabs, UAE calendar financial year (Jan 1 – Dec 31) default filtering, and VAT-ready tax invoice templates.",
  },
  {
    question: "Can I export my data and audit logs?",
    answer:
      "Absolutely. You retain full ownership of your data with built-in Excel/CSV exports for masters, reports, and complete account-level audit logs.",
  },
];

export default function PricingPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F0FDFA] to-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Pricing &amp; Plans
            </p>
            <h1 className="mt-3 text-3xl font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
              Simple, Transparent Plans for Every Business
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
              Choose the exact plan that fits your operation—whether you run a
              wholesale distribution hub or a hybrid retail + B2B business.
            </p>

            {/* Free Trial Banner */}
            <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-lg border border-[#0D9488]/25 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-xs">
              <Sparkles className="h-4 w-4 text-[#0D9488]" />
              Every new account gets a{" "}
              <span className="text-[#0D9488]">1-company free trial</span> to
              explore findoSoft before subscribing.
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Plan Cards */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {PLANS.map((plan, idx) => (
              <FadeIn key={plan.name} delay={idx * 0.1}>
                <div
                  className={`flex h-full flex-col rounded-2xl border p-8 transition ${
                    plan.popular
                      ? "border-[#0D9488] bg-[#0F172A] text-white shadow-xl"
                      : "border-slate-200 bg-white text-[#0F172A] shadow-xs"
                  }`}
                >
                  <span
                    className={`inline-block w-fit rounded-full px-3 py-1 text-xs font-bold ${
                      plan.popular
                        ? "bg-[#0D9488] text-white"
                        : "bg-[#F0FDFA] text-[#0D9488]"
                    }`}
                  >
                    {plan.badge}
                  </span>

                  <h2 className="mt-5 text-2xl font-extrabold">{plan.name}</h2>
                  <p
                    className={`mt-2 text-sm ${
                      plan.popular ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {plan.desc}
                  </p>

                  <ul className="mt-7 flex-1 space-y-3.5 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <Check
                          className={`mt-0.5 h-5 w-5 shrink-0 ${
                            plan.popular ? "text-[#2DD4BF]" : "text-[#0D9488]"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={ERP_URLS.signup}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold transition ${
                      plan.popular
                        ? "bg-[#0D9488] text-white hover:bg-white hover:text-[#0F172A]"
                        : "bg-[#0F172A] text-white hover:bg-[#0D9488]"
                    }`}
                  >
                    {plan.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Billing Flexibility Note */}
          <FadeIn className="mt-10">
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-[#F0FDFA]/50 p-6 text-center sm:flex-row sm:text-left">
              <CalendarClock className="h-6 w-6 shrink-0 text-[#0D9488]" />
              <p className="text-sm text-slate-700">
                <strong className="text-[#0F172A]">Billing Flexibility:</strong>{" "}
                Monthly, Quarterly, Annual, and custom multi-month subscription
                cycles managed independently per company.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-slate-200 bg-slate-50/70 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              FAQ
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Accordion items={FAQS} />
          </FadeIn>
        </div>
      </section>
    </div>
  );
}