import React from "react";
import { Cpu, Layers, Server, Smartphone, ShoppingBag, Sparkles } from "lucide-react";
import { TECH_STACK } from "../data/companyData";

const categoryIcons = {
  Frontend: Layers,
  Backend: Server,
  Mobile: Smartphone,
  "E-Commerce": ShoppingBag,
  "AI & Cloud": Cpu,
};

export default function Technologies() {
  return (
    <section id="technologies" className="relative py-24 bg-[#0b0f19] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>Modern Technology Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6">
            Engineered With <span className="gradient-text font-black">Modern Tech Stacks</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            We build robust, scalable, and future-proof digital applications using enterprise-grade frameworks and cloud infrastructure.
          </p>
        </div>

        {/* Tech Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TECH_STACK.map((group) => {
            const IconComp = categoryIcons[group.category] || Layers;
            return (
              <div
                key={group.category}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {group.category}
                      </h3>
                      <span className="text-xs text-gray-400">
                        Modern Standards
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-blue-600/20 text-xs font-semibold text-gray-200 hover:text-blue-300 border border-white/10 hover:border-blue-500/30 transition duration-200 cursor-default flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 text-[11px] font-medium text-gray-400 flex items-center justify-between">
                  <span>Optimized Performance</span>
                  <span className="text-blue-400 font-semibold">Scalable Architecture</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
