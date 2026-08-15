import React from "react";
import { 
  Search, 
  FileText, 
  Palette, 
  Code, 
  CheckCircle2, 
  Rocket,
  ArrowRight
} from "lucide-react";
import { PROCESS_STEPS } from "../data/companyData";

const stepIconMap = {
  Search: Search,
  FileText: FileText,
  Figma: Palette,
  Code: Code,
  CheckCircle2: CheckCircle2,
  Rocket: Rocket,
};

export default function Process({ onOpenContact }) {
  return (
    <section id="process" className="relative py-24 bg-slate-950/80 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Our Proven Methodology
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6">
            Our Process, <span className="gradient-text font-black">Your Growth</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            At Tcongs Infotech, we follow a structured 6-step roadmap to transform your vision into scalable, high-performing digital products.
          </p>
        </div>

        {/* 6-Step Roadmap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {PROCESS_STEPS.map((item, index) => {
            const IconComp = stepIconMap[item.icon] || Code;
            return (
              <div
                key={item.step}
                className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden group border border-white/10 hover:border-blue-500/40"
              >
                {/* Large Background Step Number */}
                <span className="absolute -top-4 -right-2 text-7xl font-extrabold text-white/[0.04] font-mono pointer-events-none select-none group-hover:text-blue-500/10 transition-colors">
                  {item.step}
                </span>

                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    STEP {item.step}
                  </span>
                </div>

                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-1">
                  {item.subtitle}
                </span>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-medium text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Phase {index + 1} Execution</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process CTA Banner */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-purple-900/40 border border-blue-500/30 text-center flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="text-xl font-bold text-white">Ready to start with Step 01 Discovery?</h4>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">We’ll analyze your goals and provide a clear proposal within 1 business day.</p>
          </div>
          <button
            onClick={onOpenContact}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 shrink-0 flex items-center gap-2"
          >
            <span>Start Discovery Phase</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
