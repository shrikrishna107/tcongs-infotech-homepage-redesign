import React, { useState } from "react";
import { 
  Layout, 
  Code2, 
  ShoppingBag, 
  TrendingUp, 
  Palette, 
  Rocket, 
  ArrowUpRight,
  Check
} from "lucide-react";
import { SERVICE_CATEGORIES } from "../data/companyData";

const categoryIconMap = {
  Layout: Layout,
  Code2: Code2,
  ShoppingBag: ShoppingBag,
  TrendingUp: TrendingUp,
  Palette: Palette,
  Rocket: Rocket,
};

export default function Services({ onOpenContact }) {
  const [activeTabId, setActiveTabId] = useState(SERVICE_CATEGORIES[0].id);

  const activeCategory = SERVICE_CATEGORIES.find((cat) => cat.id === activeTabId) || SERVICE_CATEGORIES[0];
  const ActiveIcon = categoryIconMap[activeCategory.icon] || Code2;

  return (
    <section id="services" className="relative py-24 bg-[#0b0f19] overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Specialized Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6">
            Scalable Solutions For <span className="gradient-text font-black">Modern Businesses</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            From web & app development to e-commerce marketplace scaling and digital marketing, we deliver end-to-end services engineered for real business growth.
          </p>
        </div>

        {/* Category Tabs Selector Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {SERVICE_CATEGORIES.map((cat) => {
            const TabIcon = categoryIconMap[cat.icon] || Code2;
            const isActive = cat.id === activeTabId;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTabId(cat.id)}
                className={`px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2.5 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/30 scale-105"
                    : "bg-slate-900/60 text-gray-400 hover:text-white hover:bg-slate-800 border border-white/5"
                }`}
              >
                <TabIcon className={`w-4 h-4 ${isActive ? "text-white" : "text-gray-400"}`} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Header Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/90 border border-white/10 mb-10 backdrop-blur-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-4 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <ActiveIcon className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                {activeCategory.tagline}
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">
                {activeCategory.title}
              </h3>
              <p className="text-sm text-gray-300 mt-2 max-w-2xl">
                {activeCategory.description}
              </p>
            </div>
          </div>

          <button
            onClick={onOpenContact}
            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/10 transition shrink-0 flex items-center gap-2"
          >
            <span>Inquire About {activeCategory.title}</span>
            <ArrowUpRight className="w-4 h-4 text-blue-400" />
          </button>
        </div>

        {/* Sub-Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeCategory.services.map((service, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-2xl flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center text-xs font-bold font-mono">
                    0{index + 1}
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <h4 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors mb-2">
                  {service.name}
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                  {service.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] font-medium text-gray-400 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> Tailored Delivery
                </span>
                <button
                  onClick={onOpenContact}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition"
                >
                  Get Quote →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
