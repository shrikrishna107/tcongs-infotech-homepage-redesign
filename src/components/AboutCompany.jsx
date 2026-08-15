import React from "react";
import { 
  Building2, 
  Target, 
  Lightbulb, 
  ShieldCheck, 
  MapPin, 
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { COMPANY_INFO, CORE_VALUES } from "../data/companyData";

export default function AboutCompany() {
  return (
    <section id="about" className="relative py-24 bg-slate-950/60 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Vision & Identity */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>About Tcongs Infotech</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              We Turn Complex Ideas Into <span className="gradient-text font-black">Seamless Digital Growth</span>
            </h2>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              <strong>Tcongs Infotech</strong> is a modern web development and digital solutions agency focused on building powerful, scalable, and user-friendly products. We empower startups, growing brands, and enterprises to build a strong online presence and achieve measurable business results.
            </p>

            {/* Our Mission Box */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-md relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 shrink-0">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1">Our Mission</h4>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    To empower businesses worldwide with innovative, cost-effective digital solutions. We combine modern technology, user-centered design, and transparent execution to deliver high-performance digital products that scale.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Values Grid */}
            <div className="pt-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                Our Core Principles
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CORE_VALUES.map((val) => (
                  <div
                    key={val.number}
                    className="p-4 rounded-xl bg-slate-900/40 border border-white/5 hover:border-blue-500/30 transition group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                        {val.number}
                      </span>
                      <h5 className="text-sm font-bold text-white group-hover:text-blue-300 transition">
                        {val.title}
                      </h5>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Company Footprint Card */}
          <div className="lg:col-span-5 relative">
            <div className="gradient-border p-1 rounded-2xl shadow-2xl">
              <div className="bg-[#0f172a] rounded-[15px] p-6 text-left border border-white/5 space-y-6">
                
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                    <MapPin className="w-4 h-4 text-blue-400" />
                    <span>HQ: Mumbai, India</span>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                    8+ YEARS EXPERTISE
                  </span>
                </div>

                {/* Company Global Footprint Map Card */}
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-white flex items-center justify-between">
                    <span>Global Footprint</span>
                    <span className="text-xs text-gray-400 font-normal">India • USA • UK • Canada • UAE</span>
                  </h4>

                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                        <div>
                          <div className="text-xs font-bold text-white">Mumbai Office</div>
                          <div className="text-[10px] text-gray-400">Primary Tech & Delivery Hub</div>
                        </div>
                      </div>
                      <span className="text-[11px] text-emerald-400 font-semibold">Active HQ</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                        <div>
                          <div className="text-xs font-bold text-white">North America (USA & Canada)</div>
                          <div className="text-[10px] text-gray-400">Software & SaaS Clients</div>
                        </div>
                      </div>
                      <span className="text-[11px] text-blue-400 font-semibold">Remote Support</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                        <div>
                          <div className="text-xs font-bold text-white">Middle East (UAE)</div>
                          <div className="text-[10px] text-gray-400">E-Commerce & Retail</div>
                        </div>
                      </div>
                      <span className="text-[11px] text-purple-400 font-semibold">Marketplace Growth</span>
                    </div>
                  </div>
                </div>

                {/* Verified Guarantee Box */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border border-blue-500/20 text-xs text-gray-300 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-semibold mb-0.5">100% Quality & Transparency</strong>
                    We maintain clear timelines, regular progress updates, and transparent pricing on every engagement.
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
