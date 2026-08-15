import React from "react";
import { Sparkles, Mail, MapPin, Globe, PhoneCall } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS, SERVICE_CATEGORIES } from "../data/companyData";

export default function Footer({ onOpenContact }) {
  return (
    <footer className="relative bg-[#070a12] border-t border-white/10 text-gray-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          
          {/* Column 1: Company Profile (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 p-[2px]">
                <div className="w-full h-full bg-[#070a12] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xl font-extrabold text-white">TCONGS</span>
                <span className="text-xl font-extrabold text-blue-500">INFOTECH</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              Empowering global brands with 8+ years of expertise in custom web development, e-commerce marketplace optimization, SaaS systems, and Generative Engine Optimization (GEO). We turn complex challenges into seamless digital growth.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-gray-300">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
              <span>{COMPANY_INFO.headquarters}</span>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-300">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition">
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-blue-400 transition">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Specialized Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Specialized Services</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a href="#services" className="hover:text-blue-400 transition">
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Scale Online Business & Booking (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Scale Your Business</h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li>• Launch on Top Marketplaces</li>
              <li>• Build High-Converting Stores</li>
              <li>• Optimize Listings for Sales</li>
              <li>• Run Profitable Ad Campaigns</li>
              <li>• Grow Globally across USA & UAE</li>
            </ul>

            <div className="pt-3">
              <a
                href={COMPANY_INFO.calendlyUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold border border-white/10 flex items-center justify-center gap-2 transition"
              >
                <PhoneCall className="w-3.5 h-3.5 text-blue-400" />
                <span>Schedule 30-Min Call</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © {COMPANY_INFO.copyrightYear} Tcongs Infotech. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="#hero" className="hover:text-gray-300 transition">Back to top ↑</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
