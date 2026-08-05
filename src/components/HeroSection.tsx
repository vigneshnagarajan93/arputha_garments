import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Shirt, ArrowRight, ShieldCheck, Globe2, Award, Sparkles, ChevronDown, Check, Layers, Factory, Zap } from 'lucide-react';

interface HeroSectionProps {
  onOpenRFQ: () => void;
  onExploreProducts: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenRFQ, onExploreProducts }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax scroll transforms
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const badgesY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);

  const heroImages = [
    {
      url: 'https://images.unsplash.com/photo-1605289355680-75fb41239154?auto=format&fit=crop&q=80&w=1920',
      title: 'Automated Precision Circular Knitting Facility',
      tag: 'Tirupur Global Hub'
    },
    {
      url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=1920',
      title: '100% GOTS Certified Organic Combed Yarns',
      tag: 'Sustainable Textile Excellence'
    },
    {
      url: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=1920',
      title: 'Heavyweight Streetwear & Luxury Casualwear',
      tag: 'Custom US & EU OEM Exports'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen h-[100vh] pt-28 sm:pt-36 pb-12 flex flex-col justify-between overflow-hidden bg-[#FAFBFD] weave-pattern-light"
    >
      {/* Parallax Background Layer */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 z-0 opacity-15 mix-blend-multiply pointer-events-none"
      >
        {heroImages.map((image, index) => (
          <motion.div
            key={image.url}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image.url})` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFBFD]/80 via-white/50 to-[#FAFBFD]" />
      </motion.div>

      {/* Vibrant Ambient Glow Mesh */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-vibrant-glow pointer-events-none" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Container with Parallax Y transform */}
      <motion.div 
        style={{ y: textY }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto w-full"
      >
        {/* Formal Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 border border-slate-200/90 shadow-md shadow-slate-900/5 text-xs font-mono-custom tracking-wider text-slate-800 mb-6"
        >
          <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
          <span className="font-semibold text-slate-900">EST. TIRUPUR, INDIA</span>
          <span className="text-slate-300">•</span>
          <span className="text-blue-700 font-bold uppercase">GLOBAL KNITWEAR EXPORTER</span>
        </motion.div>

        {/* Main Formal Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif font-bold text-4xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight text-slate-900 max-w-5xl leading-[1.06] mb-6"
        >
          Bespoke Knitwear <br />
          <span className="bg-gradient-to-r from-blue-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent font-serif italic">
            Engineering Excellence
          </span>{' '}
          for Global Brands.
        </motion.h1>

        {/* Formal Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg lg:text-xl text-slate-700 max-w-3xl leading-relaxed font-normal mb-8"
        >
          Pioneering precision garment manufacturing from Tirupur, India. Custom OEM/ODM jersey, French terry, rib, fleece, and GOTS-certified organic cotton apparel tailored for international luxury and retail fashion houses.
        </motion.p>

        {/* Primary Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4 mb-10"
        >
          <button
            onClick={onOpenRFQ}
            id="hero-rfq-primary-button"
            className="group px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white font-semibold text-base shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 cursor-pointer border border-blue-500/20"
          >
            <span>Request Custom B2B Quote</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreProducts}
            className="px-7 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base border border-slate-200/90 shadow-md shadow-slate-900/5 hover:border-slate-300 hover:shadow-lg transition-all flex items-center gap-2.5 cursor-pointer"
          >
            <Layers className="w-4 h-4 text-blue-600" />
            <span>Explore Product Catalog</span>
          </button>

          {/* Overseas Export Destinations Floating Badge */}
          <div className="hidden lg:flex items-center gap-4 ml-auto border-l border-slate-200/80 pl-6 py-1">
            <div className="flex -space-x-2">
              <span className="w-9 h-9 rounded-full bg-blue-50 border-2 border-white flex items-center justify-center text-[11px] font-bold text-blue-800 shadow-sm">EU</span>
              <span className="w-9 h-9 rounded-full bg-indigo-50 border-2 border-white flex items-center justify-center text-[11px] font-bold text-indigo-800 shadow-sm">US</span>
              <span className="w-9 h-9 rounded-full bg-amber-50 border-2 border-white flex items-center justify-center text-[11px] font-bold text-amber-800 shadow-sm">UK</span>
              <span className="w-9 h-9 rounded-full bg-emerald-50 border-2 border-white flex items-center justify-center text-[11px] font-bold text-emerald-800 shadow-sm">UAE</span>
            </div>
            <div className="text-xs">
              <div className="text-slate-900 font-bold">Trusted Overseas OEM Exporter</div>
              <div className="text-slate-500 font-mono-custom text-[11px]">45+ Active Import Countries</div>
            </div>
          </div>
        </motion.div>

        {/* Live Metric Counter Cards with Parallax Layering */}
        <motion.div
          style={{ y: badgesY }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 pt-6 border-t border-slate-200/80"
        >
          <div className="glass-panel-light glass-panel-light-hover rounded-2xl p-4 sm:p-5">
            <div className="font-mono-custom text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1 flex items-center gap-1.5">
              <span>100%</span>
              <span className="text-blue-600 text-sm font-sans font-bold px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200">GOTS</span>
            </div>
            <div className="text-xs text-slate-600 font-medium">Organic Cotton Yarns</div>
          </div>

          <div className="glass-panel-light glass-panel-light-hover rounded-2xl p-4 sm:p-5">
            <div className="font-mono-custom text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1 flex items-center gap-1">
              <span>15M+</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-xs text-slate-600 font-medium">Garments Exported</div>
          </div>

          <div className="glass-panel-light glass-panel-light-hover rounded-2xl p-4 sm:p-5">
            <div className="font-mono-custom text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
              120–340
            </div>
            <div className="text-xs text-slate-600 font-medium">Custom Fabric GSM</div>
          </div>

          <div className="glass-panel-light glass-panel-light-hover rounded-2xl p-4 sm:p-5">
            <div className="font-mono-custom text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1 flex items-center gap-1.5">
              <span>0%</span>
              <span className="text-emerald-700 text-xs font-sans font-bold px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">ZLD WATER</span>
            </div>
            <div className="text-xs text-slate-600 font-medium">Zero Waste Discharge</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Slide Indicator & Parallax Scroll Anchor */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between text-xs text-slate-500 font-mono-custom">
        <div className="flex items-center gap-2">
          <Factory className="w-4 h-4 text-blue-600" />
          <span className="font-bold text-slate-800">FACILITY FOCUS:</span>
          <span className="text-blue-700 font-semibold">{heroImages[currentSlide].title}</span>
        </div>
        <button
          onClick={onExploreProducts}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-semibold transition-colors cursor-pointer group bg-white/80 px-3 py-1.5 rounded-full border border-slate-200 shadow-sm"
        >
          <span>SCROLL FOR CRAFTSMANSHIP</span>
          <ChevronDown className="w-4 h-4 text-blue-600 group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};
