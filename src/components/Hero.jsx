import React from "react";
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle, 
  Code, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Globe2, 
  Calendar,
  Cpu
} from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";

export default function Hero({ onOpenContact }) {
  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden flex items-center">
      {/* Background Glowing Orbs & Ambient Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Grid Pattern Backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md shadow-inner">
              <Sparkles className="w-4 h-4 text-blue-400 animate-spin-slow" />
              <span>8+ Years Expertise • Serving India, USA, Canada, UK & UAE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              Build. Scale. <br className="hidden sm:inline" />
              <span className="gradient-text">Grow Your Digital</span> Business.
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl font-normal leading-relaxed mb-8">
              At <strong className="text-white font-semibold">Tcongs Infotech</strong>, we deliver powerful web, app, custom software, and digital marketing solutions designed to help your business grow faster, scale smarter, and succeed globally.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={onOpenContact}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-base shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-3 group"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={COMPANY_INFO.calendlyUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-gray-200 hover:text-white font-semibold text-base border border-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2.5 backdrop-blur-md"
              >
                <Calendar className="w-5 h-5 text-blue-400" />
                <span>Schedule 30-Min Call</span>
              </a>
            </div>

            {/* Key Value Checklist */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 w-full">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Custom Solutions</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transparent Pricing</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Dedicated Support</span>
              </div>
            </div>
          </div>

          {/* Right Column: 2026 Technology Interactive SaaS Dashboard Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              
              {/* Main Glowing Backdrop Card */}
              <div className="gradient-border p-1 rounded-2xl shadow-2xl shadow-blue-900/30">
                <div className="bg-[#0f172a]/90 backdrop-blur-xl rounded-[15px] p-6 text-left border border-white/5 space-y-5 relative overflow-hidden">
                  
                  {/* Card Header Bar */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                      <span className="text-xs text-gray-400 font-mono ml-2">tcongs-core-system</span>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">
                      SYSTEM ACTIVE
                    </span>
                  </div>

                  {/* Visual Analytics / Tech Pulse Metric */}
                  <div className="bg-slate-900/90 rounded-xl p-4 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                        <Cpu className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Generative Engine Optimization</div>
                        <div className="text-sm font-bold text-white">Scale & Digital Growth</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-amber-400 font-bold">★ 4.9</div>
                      <div className="text-[10px] text-gray-400">Client Satisfaction</div>
                    </div>
                  </div>

                  {/* Code / Architecture Snippet */}
                  <div className="bg-black/60 rounded-xl p-4 font-mono text-xs text-gray-300 space-y-2 border border-white/5">
                    <div className="text-gray-500">// Tcongs Engineering Blueprint</div>
                    <div className="text-purple-400">
                      const <span className="text-blue-400">project</span> = new TechEngine({"{"}
                    </div>
                    <div className="pl-4 text-emerald-400">
                      architecture: <span className="text-amber-300">'Custom & Scalable'</span>,
                    </div>
                    <div className="pl-4 text-emerald-400">
                      stack: <span className="text-amber-300">'Figma & Webflow Built'</span>,
                    </div>
                    <div className="pl-4 text-emerald-400">
                      support: <span className="text-amber-300">'Global Delivery'</span>
                    </div>
                    <div className="text-purple-400">{"}"});</div>
                  </div>

                  {/* Stack Badges Bar */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="px-2.5 py-1 text-xs bg-white/5 hover:bg-white/10 text-gray-300 rounded-md border border-white/5 transition">React.js</span>
                    <span className="px-2.5 py-1 text-xs bg-white/5 hover:bg-white/10 text-gray-300 rounded-md border border-white/5 transition">Node.js</span>
                    <span className="px-2.5 py-1 text-xs bg-white/5 hover:bg-white/10 text-gray-300 rounded-md border border-white/5 transition">Shopify</span>
                    <span className="px-2.5 py-1 text-xs bg-white/5 hover:bg-white/10 text-gray-300 rounded-md border border-white/5 transition">Flutter</span>
                    <span className="px-2.5 py-1 text-xs bg-white/5 hover:bg-white/10 text-gray-300 rounded-md border border-white/5 transition">AWS Cloud</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: 150+ Projects */}
              <div className="absolute -bottom-6 -left-6 bg-slate-900/90 backdrop-blur-md border border-white/15 p-4 rounded-xl shadow-xl flex items-center gap-3 hidden sm:flex">
                <div className="w-10 h-10 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
                  150+
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Projects Delivered</div>
                  <div className="text-[10px] text-gray-400">Global Client Base</div>
                </div>
              </div>

              {/* Floating Badge 2: 4.9 Rating */}
              <div className="absolute -top-6 -right-6 bg-slate-900/90 backdrop-blur-md border border-white/15 p-3 px-4 rounded-xl shadow-xl flex items-center gap-2.5 hidden sm:flex">
                <div className="flex items-center text-amber-400 text-xs font-bold">
                  ★ 4.9
                </div>
                <div className="text-[11px] text-gray-200 font-medium">
                  Client Satisfaction
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
