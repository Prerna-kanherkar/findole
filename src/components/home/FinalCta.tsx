import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";
import { ERP_URLS } from "@/lib/constants";

export default function FinalCta() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#0F172A] via-[#0E2B52] to-[#0D9488] px-6 py-14 text-center text-white shadow-xl sm:px-12 lg:py-16">
            <h2 className="mx-auto max-w-3xl text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              Ready to simplify your inventory, billing, and accounts?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-slate-200 sm:text-base">
              Start your free 1-company trial today. Experience VAT-ready B2B
              invoicing, FIFO stock control, and high-speed B2C POS in one cloud
              workspace.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href={ERP_URLS.signup}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-7 py-3.5 text-sm font-bold text-[#0F172A] shadow-sm transition hover:bg-[#F0FDFA] sm:w-auto"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={ERP_URLS.login}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-md border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20 sm:w-auto"
              >
                Login to Your Company
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}