import React from "react";
import { Award, Globe, Star, Users, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "../data/companyData";

export default function TrustBar() {
  const stats = [
    {
      icon: Award,
      value: COMPANY_INFO.experienceYears,
      label: "Years Expertise",
      subtext: "Delivering Tech Solutions"
    },
    {
      icon: CheckCircle2,
      value: COMPANY_INFO.projectsCompleted,
      label: "Projects Delivered",
      subtext: "Web, App & Enterprise"
    },
    {
      icon: Users,
      value: COMPANY_INFO.happyClients,
      label: "Happy Clients",
      subtext: "Startup to Enterprise"
    },
    {
      icon: Star,
      value: COMPANY_INFO.rating,
      label: "Client Rating",
      subtext: "High Satisfaction Score"
    }
  ];

  return (
    <section className="relative py-12 border-y border-white/10 bg-slate-900/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all group"
              >
                <div className="inline-flex p-2.5 rounded-lg bg-blue-500/10 text-blue-400 mb-3 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-gray-200 mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {stat.subtext}
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Client Reach Bar */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Globe className="w-4 h-4 text-blue-400" />
            <span className="font-medium text-gray-300">HQ in Mumbai, India.</span>
            <span>Serving Clients Worldwide:</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {COMPANY_INFO.globalRegions.map((region) => (
              <span
                key={region}
                className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-800 text-gray-300 border border-white/10"
              >
                {region === "India" ? "🇮🇳 India" : region === "USA" ? "🇺🇸 USA" : region === "Canada" ? "🇨🇦 Canada" : region === "UK" ? "🇬🇧 UK" : "🇦🇪 UAE"}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
