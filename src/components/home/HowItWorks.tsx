import { UserPlus, Settings2, Zap, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";
import { ERP_URLS } from "@/lib/constants";

const STEPS = [
  {
    step: "01",
    icon: UserPlus,
    title: "Create Your Account",
    desc: "Sign up on erp.findosoft.com and activate your free 1-company trial in under 2 minutes.",
  },
  {
    step: "02",
    icon: Settings2,
    title: "Set Up Your Company",
    desc: "Follow the guided Setup Checklist (company profile & TRN, VAT slabs, invoice prefixes, bank ledgers, and demo data or Excel import).",
  },
  {
    step: "03",
    icon: Zap,
    title: "Start Billing & Tracking",
    desc: "Issue B2B invoices, run the POS counter, track stock batches, and monitor everything in real time.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#F0FDFA]/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            How It Works
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl">
            Go Live in 3 Simple Steps
          </h2>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {STEPS.map((item, idx) => (
            <FadeIn key={item.step} delay={idx * 0.12}>
              <div className="relative h-full rounded-xl border border-slate-200 bg-white p-7 shadow-xs">
                <span className="text-4xl font-extrabold text-[#F0FDFA]">
                  {item.step}
                </span>
                <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-lg bg-[#F0FDFA] text-[#0D9488]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <a
            href={ERP_URLS.signup}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#0D9488] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0F172A]"
          >
            Launch Free Trial Now
            <ArrowRight className="h-4 w-4" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}