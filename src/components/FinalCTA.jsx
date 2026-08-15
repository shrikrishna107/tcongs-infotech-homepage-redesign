import React from "react";
import { ArrowRight, Mail, MapPin, Calendar, Clock, Sparkles } from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";

export default function FinalCTA({ onOpenContact }) {
  return (
    <section className="relative py-24 bg-[#0b0f19] border-t border-white/10 overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/10 to-purple-900/20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="gradient-border p-1 rounded-3xl shadow-2xl">
          <div className="bg-[#0f172a]/95 rounded-[23px] p-8 sm:p-12 lg:p-16 text-center border border-white/10 relative overflow-hidden">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs sm:text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Turn Your Vision Into Reality</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto mb-6">
              Let’s Build Something <span className="gradient-text font-black">You’ll Be Proud Of</span>
            </h2>

            {/* Subtext */}
            <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Have an idea or project in mind? Whether you need a web app, mobile application, e-commerce store, or growth strategy, our team is ready to deliver.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <button
                onClick={onOpenContact}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-base shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 group"
              >
                <span>Start Your Project Now 🚀</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={COMPANY_INFO.calendlyUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-base border border-white/15 transition flex items-center justify-center gap-2.5"
              >
                <Calendar className="w-5 h-5 text-blue-400" />
                <span>Schedule 30-Min Call 💬</span>
              </a>
            </div>

            {/* Quick Guarantees Footer Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10 text-xs sm:text-sm text-gray-300 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>Response within 1 business day</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4 text-purple-400" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-blue-300 underline font-semibold">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Mumbai Office, India</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
