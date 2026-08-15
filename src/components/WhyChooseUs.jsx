import React from "react";
import { 
  Shield, 
  DollarSign, 
  Clock, 
  Sparkles, 
  Users, 
  Globe2, 
  Award,
  CheckCircle
} from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";

export default function WhyChooseUs({ onOpenContact }) {
  const points = [
    {
      icon: Award,
      title: "8+ Years of Proven Expertise",
      desc: "Deep domain knowledge in custom web engineering, enterprise SaaS, and marketplace management with 150+ successful client deliveries."
    },
    {
      icon: Shield,
      title: "End-to-End Business Solutions",
      desc: "We don't just write code. From discovery and UI/UX design to cloud scaling and marketing, we manage your complete digital growth."
    },
    {
      icon: DollarSign,
      title: "Transparent & Fair Pricing",
      desc: "No hidden charges or sudden fees. You receive explicit milestone proposals and clear project timelines before work begins."
    },
    {
      icon: Clock,
      title: "Smooth & Responsive Communication",
      desc: "We assign dedicated project managers who provide consistent updates, fast responses, and transparent progress reports."
    },
    {
      icon: Globe2,
      title: "Global Client Support",
      desc: "Trusted by startups, mid-sized companies, and brands across India, USA, Canada, UK, and UAE with seamless remote execution."
    },
    {
      icon: Sparkles,
      title: "Modern Technology Ecosystem",
      desc: "Building with modern frameworks (React, Node, Flutter, Shopify, AWS) and Generative Engine Optimization (GEO) strategies."
    }
  ];

  return (
    <section id="why-us" className="relative py-24 bg-[#0b0f19] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Why Partner With Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6">
            Why Businesses Choose <span className="gradient-text font-black">Tcongs Infotech</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            We focus on real business results—combining technology, design, and growth strategy to build digital solutions you will be proud of.
          </p>
        </div>

        {/* Differentiators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((pt, idx) => {
            const IconComp = pt.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-blue-500/40 flex flex-col justify-between group"
              >
                <div>
                  <div className="p-3.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 w-fit mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {pt.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {pt.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" /> Verified Advantage
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
