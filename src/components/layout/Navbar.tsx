"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, FEATURE_DROPDOWN, ERP_URLS } from "@/lib/constants";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState(false);
  const [mobileFeaturesOpen, setMobileFeaturesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-7xl rounded-2xl border border-slate-200/90 bg-white/90 px-4 shadow-lg shadow-slate-900/5 backdrop-blur-md sm:px-6">
          <div className="flex h-20 items-center justify-between">
            {/* Brand Logo */}
            <Link href="/" className="flex shrink-0 items-center">
              <Image
                src="/images/findole-logo.png"
                alt="findoSoft Logo"
                width={200}
                height={56}
                priority
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-7 lg:flex">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.href}
                      className="relative"
                      onMouseEnter={() => setDesktopDropdown(true)}
                      onMouseLeave={() => setDesktopDropdown(false)}
                    >
                      <Link
                        href={link.href}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                          isActive
                            ? "bg-[#F0FDFA] text-[#0D9488]"
                            : "text-[#0F172A] hover:bg-slate-100 hover:text-[#0D9488]"
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            desktopDropdown ? "rotate-180 text-[#0D9488]" : ""
                          }`}
                        />
                      </Link>

                      <AnimatePresence>
                        {desktopDropdown && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.18 }}
                            className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
                          >
                            {FEATURE_DROPDOWN.map((item) => (
                              <Link
                                key={item.label}
                                href={item.href}
                                className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#F0FDFA] hover:text-[#0D9488]"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#F0FDFA] text-[#0D9488]"
                        : "text-[#0F172A] hover:bg-slate-100 hover:text-[#0D9488]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Pill CTAs */}
            <div className="hidden items-center gap-2.5 lg:flex">
              <a
                href={ERP_URLS.login}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-[#0F172A] transition hover:border-[#0D9488] hover:text-[#0D9488]"
              >
                Login
              </a>
              <a
                href={ERP_URLS.signup}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F172A]"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open Menu"
              className="rounded-xl border border-slate-200 p-2 text-[#0F172A] transition hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Side Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed inset-y-0 right-0 z-50 flex w-80 max-w-[85vw] flex-col bg-white shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-[#F0FDFA] px-5 py-4">
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  <Image
                    src="/images/findole-logo.png"
                    alt="findoSoft Logo"
                    width={145}
                    height={40}
                    className="h-10 w-auto object-contain"
                  />
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close Menu"
                  className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#0F172A]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5">
                <div className="space-y-1">
                  {NAV_LINKS.map((link) => {
                    if (link.hasDropdown) {
                      return (
                        <div key={link.href}>
                          <div className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[#0F172A] hover:bg-[#F0FDFA]">
                            <Link
                              href={link.href}
                              onClick={() => setMobileOpen(false)}
                              className="text-base font-semibold"
                            >
                              {link.label}
                            </Link>
                            <button
                              onClick={() =>
                                setMobileFeaturesOpen(!mobileFeaturesOpen)
                              }
                              className="p-1"
                            >
                              <ChevronDown
                                className={`h-5 w-5 transition-transform ${
                                  mobileFeaturesOpen
                                    ? "rotate-180 text-[#0D9488]"
                                    : ""
                                }`}
                              />
                            </button>
                          </div>
                          <AnimatePresence>
                            {mobileFeaturesOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="ml-4 overflow-hidden border-l-2 border-[#0D9488]/30 pl-3"
                              >
                                {FEATURE_DROPDOWN.map((sub) => (
                                  <Link
                                    key={sub.label}
                                    href={sub.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-2 text-sm text-slate-600 hover:text-[#0D9488]"
                                  >
                                    {sub.label}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-xl px-3 py-2.5 text-base font-semibold ${
                          pathname === link.href
                            ? "bg-[#F0FDFA] text-[#0D9488]"
                            : "text-[#0F172A] hover:bg-[#F0FDFA]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-2.5">
                  <a
                    href={ERP_URLS.login}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-full border border-slate-300 bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#0F172A]"
                  >
                    Login
                  </a>
                  <a
                    href={ERP_URLS.signup}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Start Free Trial
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}