export default function TermsOfServicePage() {
  return (
    <div className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
          Legal
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: December 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="text-lg font-bold text-[#0F172A]">
              1. Free Trial Terms
            </h2>
            <p className="mt-2">
              Every new findoSoft account includes a 1-company free trial to
              evaluate platform features. No credit card is required to start
              your trial.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A]">
              2. Subscription &amp; Renewals
            </h2>
            <p className="mt-2">
              Paid subscriptions (B2B Plan or B2C Plan) are billed per company on
              Monthly, Quarterly, Annual, or custom multi-month cycles as
              selected inside your portal.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A]">
              3. Acceptable Use
            </h2>
            <p className="mt-2">
              Users agree to use findoSoft solely for lawful business accounting,
              inventory, and billing operations, and to maintain the
              confidentiality of portal login credentials.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A]">
              4. Uptime &amp; Support Scope
            </h2>
            <p className="mt-2">
              We strive for high cloud availability and provide technical support
              via the built-in portal Support Ticket system during UAE business
              hours.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}