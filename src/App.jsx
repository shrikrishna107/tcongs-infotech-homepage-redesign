import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Services from "./components/Services";
import AboutCompany from "./components/AboutCompany";
import Technologies from "./components/Technologies";
import Process from "./components/Process";
import WhyChooseUs from "./components/WhyChooseUs";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import ContactModal from "./components/ContactModal";
import Footer from "./components/Footer";

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleOpenContact = () => setIsContactOpen(true);
  const handleCloseContact = () => setIsContactOpen(false);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-100 font-sans selection:bg-blue-600 selection:text-white antialiased">
      {/* Navigation Bar */}
      <Navbar onOpenContact={handleOpenContact} />

      <main>
        {/* Hero Section */}
        <Hero onOpenContact={handleOpenContact} />

        {/* Social Proof & Trust Bar */}
        <TrustBar />

        {/* Specialized Services Grid & Tabs */}
        <Services onOpenContact={handleOpenContact} />

        {/* About Company & Core Values */}
        <AboutCompany />

        {/* Modern Technology Ecosystem */}
        <Technologies />

        {/* 6-Step Growth Process */}
        <Process onOpenContact={handleOpenContact} />

        {/* Why Choose Us */}
        <WhyChooseUs onOpenContact={handleOpenContact} />

        {/* FAQ Accordion */}
        <FAQ onOpenContact={handleOpenContact} />

        {/* Closing High Impact CTA */}
        <FinalCTA onOpenContact={handleOpenContact} />
      </main>

      {/* Footer */}
      <Footer onOpenContact={handleOpenContact} />

      {/* Interactive Project Inquiry Modal */}
      <ContactModal isOpen={isContactOpen} onClose={handleCloseContact} />
    </div>
  );
}
