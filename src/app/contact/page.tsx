"use client";

import { useState, FormEvent } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";
import { CONTACT_INFO, ERP_URLS } from "@/lib/constants";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F0FDFA] to-white py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Contact Us
            </p>
            <h1 className="mt-3 text-3xl font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
              Let&apos;s Talk About Your Business
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              Need a personalized demo, free trial guidance, or partnership
              info? Our Dubai team is ready to help.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Form */}
            <FadeIn className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                {submitted ? (
                  <div className="py-12 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#0D9488]" />
                    <h2 className="mt-4 text-2xl font-bold text-[#0F172A]">
                      Message Received!
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Thank you for reaching out. Our team will get back to you
                      shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-md border border-[#0F172A]/25 px-5 py-2 text-sm font-semibold text-[#0F172A] hover:border-[#0D9488] hover:text-[#0D9488]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-semibold text-[#0F172A]">
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your full name"
                          className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0F172A]">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your company"
                          className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-semibold text-[#0F172A]">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="you@company.com"
                          className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0F172A]">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+971 50 000 0000"
                          className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0F172A]">
                        Inquiry Type
                      </label>
                      <select className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15">
                        <option>Sales &amp; Demo</option>
                        <option>Free Trial Help</option>
                        <option>Support</option>
                        <option>Partnership</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0F172A]">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about your business requirements..."
                        className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0D9488] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F172A] sm:w-auto"
                    >
                      Send Inquiry
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </FadeIn>

            {/* Right Sidebar: Direct Channels & Portal Callout */}
            <FadeIn delay={0.1} className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#0F172A]">
                  Direct Channels
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                    <span>{CONTACT_INFO.address}</span>
                  </li>
                  {CONTACT_INFO.phones.map((phone) => (
                    <li key={phone} className="flex items-center gap-3">
                      <Phone className="h-5 w-5 shrink-0 text-[#0D9488]" />
                      <a
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="hover:text-[#0D9488]"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                  <li className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-[#0D9488]" />
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="hover:text-[#0D9488]"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="h-5 w-5 shrink-0 text-[#0D9488]" />
                    <span>{CONTACT_INFO.hours}</span>
                  </li>
                </ul>
              </div>

              {/* Existing Customer Callout */}
              <div className="rounded-2xl bg-[#0F172A] p-6 text-white sm:p-8">
                <h3 className="text-lg font-bold">Existing Customer?</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Already have a findoSoft company account? Sign in to open a
                  Support Ticket directly from your portal.
                </p>
                <a
                  href={ERP_URLS.login}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0F172A]"
                >
                  Login to Portal
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}