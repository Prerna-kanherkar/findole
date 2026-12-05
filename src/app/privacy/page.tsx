export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
          Legal
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: December 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="text-lg font-bold text-[#0F172A]">
              1. Data Ownership
            </h2>
            <p className="mt-2">
              Your company retains 100% ownership of all business records,
              invoices, inventory batches, customer ledgers, and financial data
              entered into findoSoft.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A]">
              2. Security &amp; Encryption
            </h2>
            <p className="mt-2">
              All data transmitted between your browser and the findoSoft cloud
              portal is encrypted in transit using TLS/HTTPS, and stored securely
              with strict account-level isolation.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A]">
              3. Audit Trail Retention
            </h2>
            <p className="mt-2">
              Account-level audit logs recording create, update, delete, and
              stock adjustment events are retained to support internal governance
              and UAE VAT compliance reviews.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A]">
              4. No Third-Party Data Selling
            </h2>
            <p className="mt-2">
              We never sell, rent, or trade your company or customer data to
              third parties for marketing or advertising purposes.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}