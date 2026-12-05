import { Zap, ShieldCheck, Globe2, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";
import { ERP_URLS } from "@/lib/constants";

const PILLARS = [
  {
    icon: Zap,
    title: "Speed First",
    desc: "Keyboard shortcuts (Ctrl+K), quick access tiles, and a multi-tab POS counter engineered so your team never waits on slow screens.",
  },
  {
    icon: ShieldCheck,
    title: "Accountability",
    desc: "Every create, update, stock adjustment, and deletion is logged with actor, timestamp, and before/after context.",
  },
  {
    icon: Globe2,
    title: "Regional Fit",
    desc: "Purpose-built for UAE & GCC businesses with UAE calendar financial year (Jan 1 – Dec 31), AED currency formatting, and TRN/VAT-ready invoicing.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F0FDFA] to-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              About findoSoft
            </p>
            <h1 className="mt-3 text-3xl font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
              Built to Replace Fragmented Spreadsheets &amp; Legacy Software
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              findoSoft is a fast, modern cloud ERP tailored specifically for
              UAE &amp; GCC wholesale, distribution, and retail operations—bringing
              billing, FIFO inventory, accounting, and audit trails together.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Why We Built findoSoft */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8 sm:p-12">
              <h2 className="text-2xl font-bold text-[#0F172A]">
                Why We Built findoSoft
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Growing businesses in the UAE and GCC shouldn&apos;t have to
                choose between messy spreadsheets and clunky, overpriced legacy
                ERPs that take months to configure. We built findoSoft around
                four practical realities: <strong>fast onboarding</strong> (with
                demo data and Excel import),{" "}
                <strong>strict inventory &amp; batch accuracy</strong>,{" "}
                <strong>clean VAT-ready accounting</strong>, and{" "}
                <strong>full auditability</strong> from day one.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Our Pillars */}
      <section className="pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Our Pillars
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
              What Drives Every Feature We Ship
            </h2>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map((pillar, idx) => (
              <FadeIn key={pillar.title} delay={idx * 0.1}>
                <div className="h-full rounded-xl border border-slate-200 bg-white p-7 shadow-xs">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F0FDFA] text-[#0D9488]">
                    <pillar.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* CTA */}
          <FadeIn className="mt-16 text-center">
            <a
              href={ERP_URLS.signup}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#0D9488] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0F172A]"
            >
              Join findoSoft — Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}