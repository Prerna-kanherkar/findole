import { Table2, Command, Link2 } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";

const UX_PILLARS = [
  {
    icon: Table2,
    tag: "Power Grids",
    title: "Munim-Style Power Tables",
    desc: "Drag-and-drop column reordering, show/hide columns, row density toggle, fullscreen mode (Esc to exit), and multi-filter toolbars across every module.",
  },
  {
    icon: Command,
    tag: "Ctrl + K",
    title: "Multi-Company Management",
    desc: "Switch seamlessly between multiple companies from a single account with global Ctrl+K keyboard search for instant navigation.",
  },
  {
    icon: Link2,
    tag: "Zero Dead Ends",
    title: "Interlinked Records",
    desc: "Click any customer, vendor, manufacturer, product, or invoice anywhere in the ERP to jump directly to its full detail history.",
  },
];

export default function UxShowcase() {
  return (
    <section className="bg-[#0F172A] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#2DD4BF]">
            Designed for Speed &amp; Control
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Built for Power Users Who Hate Slow Software
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Every screen is engineered to save clicks—whether you are billing 200
            retail customers or auditing a full financial year.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {UX_PILLARS.map((item, idx) => (
            <FadeIn key={item.title} delay={idx * 0.1}>
              <div className="h-full rounded-xl border border-white/10 bg-white/5 p-7 backdrop-blur-xs transition hover:border-[#2DD4BF]/50 hover:bg-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0D9488] text-white">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-[#2DD4BF]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}