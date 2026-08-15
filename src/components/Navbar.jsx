import React, { useState, useEffect } from "react";
import { 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  Code2, 
  Layout, 
  ShoppingBag, 
  TrendingUp, 
  Palette, 
  Rocket,
  ArrowRight,
  PhoneCall
} from "lucide-react";
import { COMPANY_INFO, NAV_LINKS, SERVICE_CATEGORIES } from "../data/companyData";

const iconMap = {
  Layout: Layout,
  Code2: Code2,
  ShoppingBag: ShoppingBag,
  TrendingUp: TrendingUp,
  Palette: Palette,
  Rocket: Rocket,
};

export default function Navbar({ onOpenContact }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0b0f19]/85 backdrop-blur-md border-b border-white/10 py-3 shadow-xl shadow-black/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 p-[2px] shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300">
              <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-blue-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight text-white font-sans">
                  TCONGS
                </span>
                <span className="text-xl font-extrabold text-blue-500">
                  INFOTECH
                </span>
              </div>
              <span className="text-[10px] text-gray-400 font-medium tracking-wider uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Global Tech Agency
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 backdrop-blur-sm border border-white/5 rounded-full px-4 py-1.5">
            {NAV_LINKS.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setSolutionsDropdownOpen(true)}
                    onMouseLeave={() => setSolutionsDropdownOpen(false)}
                  >
                    <a
                      href={link.href}
                      className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors rounded-full hover:bg-white/5"
                    >
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${solutionsDropdownOpen ? 'rotate-180 text-blue-400' : ''}`} />
                    </a>

                    {/* Solutions Mega Menu Dropdown */}
                    {solutionsDropdownOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[680px] p-4 bg-[#0f172a]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/80 grid grid-cols-2 gap-3 transition-all duration-200 animate-in fade-in slide-in-from-top-2">
                        {SERVICE_CATEGORIES.map((cat) => {
                          const IconComp = iconMap[cat.icon] || Code2;
                          return (
                            <a
                              key={cat.id}
                              href="#services"
                              onClick={() => setSolutionsDropdownOpen(false)}
                              className="group/item p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all flex items-start gap-3"
                            >
                              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors">
                                <IconComp className="w-5 h-5" />
                              </div>
                              <div>
                                <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider block">
                                  {cat.tagline}
                                </span>
                                <h4 className="text-sm font-semibold text-white group-hover/item:text-blue-300 transition-colors">
                                  {cat.title}
                                </h4>
                                <p className="text-xs text-gray-400 line-clamp-1 mt-0.5">
                                  {cat.description}
                                </p>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={COMPANY_INFO.calendlyUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium text-gray-300 hover:text-white flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-white/5 transition"
            >
              <PhoneCall className="w-3.5 h-3.5 text-blue-400" />
              Book Call
            </a>
            <button
              onClick={onOpenContact}
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-semibold rounded-full group bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
            >
              <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-[#0b0f19] rounded-full group-hover:bg-opacity-0 flex items-center gap-2">
                <span>Start Your Project</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenContact}
              className="px-3 py-1.5 text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition shadow-md shadow-blue-600/30"
            >
              Consult
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-[#0b0f19]/95 backdrop-blur-2xl border-b border-white/10 p-6 shadow-2xl transition-all duration-300 animate-in slide-in-from-top">
          <div className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-gray-200 hover:text-blue-400 py-2 border-b border-white/5 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ArrowRight className="w-4 h-4 text-gray-500" />
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <a
                href={COMPANY_INFO.calendlyUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold flex items-center justify-center gap-2 border border-white/10"
              >
                <PhoneCall className="w-4 h-4 text-blue-400" />
                Schedule 30-Min Call
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
