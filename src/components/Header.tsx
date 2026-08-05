import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shirt, Calculator, Menu, X, ArrowUpRight, Phone, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  onOpenRFQ: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenRFQ, activeSection, setActiveSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Fabric Specs', href: '#fabrics' },
    { name: 'Product Catalog', href: '#products' },
    { name: 'Manufacturing QC', href: '#manufacturing' },
    { name: 'Infrastructure', href: '#infrastructure' },
    { name: 'Compliance', href: '#compliance' },
    { name: 'Contact & Map', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(href.substring(1));
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 transition-all duration-300 pointer-events-none">
      <div className="max-w-7xl mx-auto">
        <div
          className={`pointer-events-auto rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'glass-panel-light shadow-xl shadow-slate-900/5 py-3 px-4 sm:px-6 border-slate-200/90'
              : 'bg-white/85 backdrop-blur-md border border-slate-200/60 shadow-sm py-3.5 px-4 sm:px-6'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <Shirt className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg sm:text-2xl tracking-tight text-slate-900 flex items-center gap-1.5 leading-none">
                  ARPUTHA <span className="text-amber-600 font-serif italic font-extrabold">GARMENTS</span>
                </span>
                <span className="font-mono-custom text-[10px] tracking-widest text-slate-500 uppercase font-bold mt-1">
                  Precision Knitwear Exporter • Tirupur Hub
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/80">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.href)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                        : 'text-slate-700 hover:text-blue-600 hover:bg-white'
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
            </nav>

            {/* Live Facility Badge & CTA */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-mono-custom font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                </span>
                <span>TIRUPUR: ACTIVE</span>
              </div>

              {/* Magnetic RFQ CTA */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenRFQ}
                id="header-rfq-button"
                className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/25 flex items-center gap-2 cursor-pointer border border-blue-500/30"
              >
                <Calculator className="w-4 h-4 text-white/90 group-hover:rotate-12 transition-transform" />
                <span>Request B2B Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-blue-600"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="pointer-events-auto lg:hidden mt-2 max-w-7xl mx-auto bg-white border border-slate-200 rounded-2xl p-5 shadow-2xl shadow-slate-900/10"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-mono-custom font-bold text-blue-600">NAVIGATION MENU</span>
                <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-mono-custom font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Direct Export Line Active
                </div>
              </div>
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left py-2.5 px-3 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-blue-600 transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenRFQ();
                  }}
                  className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-600/20"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Build B2B Export Quote</span>
                </button>
                <a
                  href="tel:+919894214186"
                  className="w-full py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-medium text-xs flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>Call Export Direct: +91 98942 14186</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
