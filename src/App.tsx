import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FabricCraftsmanshipShowcase } from './components/FabricCraftsmanshipShowcase';
import { ProductCategoryGrid } from './components/ProductCategoryGrid';
import { ManufacturingProcessTimeline } from './components/ManufacturingProcessTimeline';
import { InfrastructureCompliance } from './components/InfrastructureCompliance';
import { InteractiveFacilityMap } from './components/InteractiveFacilityMap';
import { RFQDrawer } from './components/RFQDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { Footer } from './components/Footer';
import { ProductItem } from './types';

export default function App() {
  const [rfqOpen, setRfqOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<ProductItem | null>(null);

  // Prefilled RFQ values from interactions
  const [prefilledFabric, setPrefilledFabric] = useState<string | undefined>(undefined);
  const [prefilledGsm, setPrefilledGsm] = useState<number | undefined>(undefined);
  const [prefilledCategory, setPrefilledCategory] = useState<string | undefined>(undefined);

  // Initialize Lenis buttery smooth momentum scroll physics
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleOpenRFQ = () => {
    setRfqOpen(true);
  };

  const handleSelectFabricForRFQ = (fabricName: string, gsm: number) => {
    setPrefilledFabric(fabricName);
    setPrefilledGsm(gsm);
    setRfqOpen(true);
  };

  const handleAddProductToRFQ = (product: ProductItem) => {
    setPrefilledFabric(product.composition);
    setPrefilledGsm(product.gsm);
    setRfqOpen(true);
  };

  const handleExploreProducts = () => {
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-slate-800 selection:bg-blue-600 selection:text-white font-sans antialiased">
      {/* Navigation Header */}
      <Header
        onOpenRFQ={handleOpenRFQ}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <HeroSection
          onOpenRFQ={handleOpenRFQ}
          onExploreProducts={handleExploreProducts}
        />

        {/* Scrollytelling Fabric & Craftsmanship Showcase */}
        <FabricCraftsmanshipShowcase
          onSelectFabricForRFQ={handleSelectFabricForRFQ}
        />

        {/* Product Category Grid */}
        <ProductCategoryGrid
          onQuickView={(product) => setSelectedQuickViewProduct(product)}
          onAddToRFQ={handleAddProductToRFQ}
        />

        {/* Manufacturing & QC Timeline */}
        <ManufacturingProcessTimeline />

        {/* Factory Infrastructure & Compliance */}
        <InfrastructureCompliance />

        {/* Facility Map & Contact */}
        <InteractiveFacilityMap />
      </main>

      {/* Footer */}
      <Footer onOpenRFQ={handleOpenRFQ} />

      {/* Interactive Global RFQ Quote Builder Drawer */}
      <RFQDrawer
        isOpen={rfqOpen}
        onClose={() => setRfqOpen(false)}
        prefilledFabric={prefilledFabric}
        prefilledGsm={prefilledGsm}
        prefilledCategory={prefilledCategory}
      />

      {/* Quick View Spec Modal */}
      <QuickViewModal
        product={selectedQuickViewProduct}
        onClose={() => setSelectedQuickViewProduct(null)}
        onAddToRFQ={handleAddProductToRFQ}
      />
    </div>
  );
}
