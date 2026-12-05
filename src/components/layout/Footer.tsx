import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { FOOTER_LINKS, CONTACT_INFO } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand Logo & Tagline */}
          <div>
            <Link href="/" className="inline-block rounded-md bg-white px-3 py-2">
              <Image
                src="/images/findole-logo.png"
                alt="findoSoft Logo"
                width={150}
                height={40}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-slate-300/90">
              {CONTACT_INFO.tagline}
            </p>

            {/* Social Icons (Inline SVGs) */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition hover:bg-[#0D9488]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition hover:bg-[#0D9488]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition hover:bg-[#0D9488]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition hover:bg-[#0D9488]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Contact Info (Dubai Office) */}
          <div>
            <h3 className="text-base font-semibold text-white">Contact Info</h3>
            <div className="mt-2 h-0.5 w-10 bg-[#0D9488]" />
            <ul className="mt-5 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
                <span className="leading-relaxed">{CONTACT_INFO.address}</span>
              </li>
              {CONTACT_INFO.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#2DD4BF]" />
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="transition hover:text-white"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#2DD4BF]" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="transition hover:text-white"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Product / ERP Modules */}
          <div>
            <h3 className="text-base font-semibold text-white">ERP Modules</h3>
            <div className="mt-2 h-0.5 w-10 bg-[#0D9488]" />
            <ul className="mt-5 space-y-2.5 text-sm">
              {FOOTER_LINKS.product.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition hover:pl-1 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company & Portal Access */}
          <div>
            <h3 className="text-base font-semibold text-white">
              Quick Links & Portal
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-[#0D9488]" />
            <ul className="mt-5 space-y-2.5 text-sm">
              {FOOTER_LINKS.company.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 transition hover:pl-1 hover:text-white"
                    >
                      {item.label}
                      <ExternalLink className="h-3.5 w-3.5 text-[#2DD4BF]" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-slate-300 transition hover:pl-1 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#08172C]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
         <p>
             © 2026 findoSoft by GBR Findole. All rights reserved.
         </p>
          <div className="flex items-center gap-6">
            {FOOTER_LINKS.legal.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}