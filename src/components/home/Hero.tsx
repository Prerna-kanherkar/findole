"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Package,
  CreditCard,
  Receipt,
  AlertCircle,
} from "lucide-react";
import { ERP_URLS } from "@/lib/constants";

const DASHBOARD_TABS = {
  overview: {
    label: "Overview",
    kpis: [
      { title: "Total Sales (AED)", value: "482,950", change: "+14.2%" },
      { title: "Receivables", value: "64,200", change: "12 Pending" },
      { title: "Stock Value", value: "1,240,800", change: "FIFO Active" },
    ],
    bars: [
      { month: "Jul", sales: 62, purchase: 44 },
      { month: "Aug", sales: 74, purchase: 52 },
      { month: "Sep", sales: 68, purchase: 48 },
      { month: "Oct", sales: 85, purchase: 58 },
      { month: "Nov", sales: 79, purchase: 50 },
      { month: "Dec", sales: 94, purchase: 61 },
    ],
  },
  b2b: {
    label: "B2B Invoicing",
    kpis: [
      { title: "B2B Tax Invoices", value: "318,400", change: "48 Invoices" },
      { title: "Proformas Open", value: "82,500", change: "9 Quotes" },
      { title: "UAE VAT (5%)", value: "15,920", change: "TRN Ready" },
    ],
    bars: [
      { month: "Jul", sales: 55, purchase: 38 },
      { month: "Aug", sales: 70, purchase: 45 },
      { month: "Sep", sales: 64, purchase: 40 },
      { month: "Oct", sales: 88, purchase: 52 },
      { month: "Nov", sales: 82, purchase: 49 },
      { month: "Dec", sales: 96, purchase: 58 },
    ],
  },
  pos: {
    label: "B2C POS",
    kpis: [
      { title: "POS Counter Sales", value: "164,550", change: "1,420 Bills" },
      { title: "Cash / Card Split", value: "42% / 58%", change: "Synced" },
      { title: "Near-Expiry Alerts", value: "6 Batches", change: "Action Needed" },
    ],
    bars: [
      { month: "Jul", sales: 72, purchase: 50 },
      { month: "Aug", sales: 68, purchase: 46 },
      { month: "Sep", sales: 78, purchase: 54 },
      { month: "Oct", sales: 82, purchase: 56 },
      { month: "Nov", sales: 90, purchase: 60 },
      { month: "Dec", sales: 98, purchase: 65 },
    ],
  },
};

type TabKey = keyof typeof DASHBOARD_TABS;

export default function Hero() {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const current = DASHBOARD_TABS[activeTab];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F0FDFA] via-white to-white pb-20 pt-14 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/25 bg-white px-4 py-1.5 text-xs font-semibold text-[#0D9488] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
            Built for UAE &amp; GCC Businesses • VAT-Ready ERP
          </div>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#0F172A] sm:text-5xl">
            Run Your Entire Business — From B2B Invoicing &amp; Stock Batches to
            B2C POS — <span className="text-[#0D9488]">In One Place.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            findoSoft unifies inventory, batch &amp; expiry tracking,
            B2B/proforma billing, retail POS, vendor purchases, accounting, and
            full audit trails in one fast cloud workspace.
          </p>

          {/* Pill CTA Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={ERP_URLS.signup}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D9488] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0F172A] sm:w-auto"
            >
              Start Your Free Trial
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={ERP_URLS.login}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#0F172A] transition hover:border-[#0D9488] hover:text-[#0D9488] sm:w-auto"
            >
              Company Login
            </a>
          </div>

          {/* Micro-copy */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 sm:text-sm">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
              1-company free trial included
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
              Ready in 2 minutes
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
              No credit card required
            </span>
          </div>
        </motion.div>

        {/* Wide Interactive Dashboard Below */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mx-auto mt-14 max-w-4xl"
        >
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#0F172A] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-xs font-medium text-slate-300">
                  erp.findosoft.com — UAE FY 2026
                </span>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-white/10 p-1 text-xs">
                {(Object.keys(DASHBOARD_TABS) as TabKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`rounded-full px-3 py-1 font-medium transition ${
                      activeTab === key
                        ? "bg-[#0D9488] text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {DASHBOARD_TABS[key].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {current.kpis.map((kpi) => (
                  <div
                    key={kpi.title}
                    className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <p className="text-xs font-medium text-slate-500">
                      {kpi.title}
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#0F172A]">
                      {kpi.value}
                    </p>
                    <span className="mt-1.5 inline-block rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-[11px] font-semibold text-[#0D9488]">
                      {kpi.change}
                    </span>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="mt-5 rounded-2xl border border-slate-100 bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                    <TrendingUp className="h-4 w-4 text-[#0D9488]" />
                    6-Month Sales vs Purchases
                  </p>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
                      Sales
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-slate-300" />
                      Purchases
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex h-36 items-end justify-between gap-3 px-2">
                  {current.bars.map((bar) => (
                    <div
                      key={bar.month}
                      className="flex flex-1 flex-col items-center gap-1.5"
                    >
                      <div className="flex h-28 w-full items-end justify-center gap-1.5">
                        <motion.div
                          key={`${activeTab}-${bar.month}-s`}
                          initial={{ height: 0 }}
                          animate={{ height: `${bar.sales}%` }}
                          transition={{ duration: 0.4 }}
                          className="w-3.5 rounded-t-md bg-[#0D9488] sm:w-5"
                        />
                        <motion.div
                          key={`${activeTab}-${bar.month}-p`}
                          initial={{ height: 0 }}
                          animate={{ height: `${bar.purchase}%` }}
                          transition={{ duration: 0.4, delay: 0.05 }}
                          className="w-3.5 rounded-t-md bg-slate-300 sm:w-5"
                        />
                      </div>
                      <span className="text-[11px] font-medium text-slate-500">
                        {bar.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Access */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Receipt, label: "New Invoice" },
                  { icon: CreditCard, label: "Open POS" },
                  { icon: Package, label: "Stock Intake" },
                  { icon: AlertCircle, label: "Expiry Alerts" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-[#0F172A]"
                  >
                    <item.icon className="h-4 w-4 text-[#0D9488]" />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}