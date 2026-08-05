import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FABRIC_SPECS } from '../data/mockData';
import { FabricSpec } from '../types';
import { Layers, CheckCircle2, Sliders, Shield, Sparkles, RefreshCw, ZoomIn, Info, ArrowRight } from 'lucide-react';

interface FabricCraftsmanshipProps {
  onSelectFabricForRFQ: (fabricName: string, gsm: number) => void;
}

export const FabricCraftsmanshipShowcase: React.FC<FabricCraftsmanshipProps> = ({ onSelectFabricForRFQ }) => {
  const [selectedFabric, setSelectedFabric] = useState<FabricSpec>(FABRIC_SPECS[0]);
  const [interactiveGsm, setInteractiveGsm] = useState<number>(200);
  const [activeFinish, setActiveFinish] = useState<string>(FABRIC_SPECS[0].finishOptions[0]);
  const [activeTab, setActiveTab] = useState<'specs' | 'finishes' | 'certifications'>('specs');

  return (
    <section id="fabrics" className="py-28 sm:py-36 bg-[#FAFBFD] relative overflow-hidden border-t border-slate-200/80">
      {/* Background radial glow */}
      <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-custom font-semibold mb-4">
              <Layers className="w-3.5 h-3.5 text-blue-600" />
              <span>TEXTILE ARCHITECTURE & CRAFTSMANSHIP</span>
            </div>
            <h2 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight">
              Precision Fabric Specifications
            </h2>
          </div>
          <p className="text-slate-600 max-w-lg text-base sm:text-lg leading-relaxed font-normal">
            From 120 GSM gossamer jersey to 360 GSM heavy loopback French terry. We engineer custom knit fabrics with strict dimensional stability and zero-AZO dyeing.
          </p>
        </div>

        {/* 3 Core Pillar Spec Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="glass-panel-light glass-panel-light-hover p-6 rounded-2xl border-slate-200/90 group">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">01. Knit Structure Mastery</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Single Jersey, Rib (1x1, 2x2), Honeycomb Piqué, Double Interlock, Terry, French Terry, and Mercerized Cotton woven on 24-32 GG Fukuhara machinery.
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-mono-custom font-semibold text-slate-700">
              <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200">Single Jersey</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200">French Terry</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200">Interlock</span>
            </div>
          </div>

          <div className="glass-panel-light glass-panel-light-hover p-6 rounded-2xl border-slate-200/90 group">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-5 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">02. Eco Dyeing & Bio-Wash</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              OEKO-TEX Class 1 reactive dyes with 100% Zero Liquid Discharge (ZLD) water recycling. Enzyme bio-washing yields cloud-soft handfeel without pilling.
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-mono-custom font-semibold text-slate-700">
              <span className="px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800">OEKO-TEX 100</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200">Bio-Polished</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200">ZLD Process</span>
            </div>
          </div>

          <div className="glass-panel-light glass-panel-light-hover p-6 rounded-2xl border-slate-200/90 group">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 mb-5 group-hover:bg-amber-600 group-hover:text-white transition-all shadow-sm">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">03. Custom GSM Range</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Full control from ultra-light 120 GSM tissue tees to heavy 360 GSM streetwear hoodies with high-density embroidery, puff prints, and custom labeling.
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-mono-custom font-semibold text-slate-700">
              <span className="px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800">120 - 360 GSM</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200">Puff Print</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200">HD Embroidery</span>
            </div>
          </div>
        </div>

        {/* Interactive Spec Sheet Laboratory */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xl shadow-slate-900/5">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between pb-8 border-b border-slate-200 gap-6">
            <div>
              <span className="text-xs font-mono-custom font-bold text-blue-600 tracking-wider uppercase">
                INTERACTIVE FABRIC SPEC LAB
              </span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 mt-1">
                Select Knit Type to Inspect Technical Properties
              </h3>
            </div>

            {/* Fabric Selector Buttons */}
            <div className="flex flex-wrap gap-2">
              {FABRIC_SPECS.map((fabric) => (
                <button
                  key={fabric.id}
                  onClick={() => {
                    setSelectedFabric(fabric);
                    setActiveFinish(fabric.finishOptions[0]);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selectedFabric.id === fabric.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                      : 'bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  {fabric.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Fabric Spec Inspector Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-stretch">
            {/* Left: Texture & Visual Preview */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-64 sm:h-80 group shadow-sm">
                <img
                  src={selectedFabric.textureUrl}
                  alt={selectedFabric.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-mono-custom font-bold text-slate-900 shadow-sm">
                  {selectedFabric.gauge}
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-xs font-mono-custom text-blue-300 font-bold uppercase mb-1">
                    {selectedFabric.category}
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-white">
                    {selectedFabric.name}
                  </h4>
                </div>
              </div>

              {/* GSM Interactive Slider */}
              <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center justify-between text-xs font-mono-custom mb-2">
                  <span className="text-slate-600 font-semibold">CUSTOM GSM SIMULATOR</span>
                  <span className="text-blue-600 font-bold text-sm bg-blue-50 px-2 py-0.5 rounded border border-blue-200">{interactiveGsm} GSM</span>
                </div>
                <input
                  type="range"
                  min="120"
                  max="360"
                  step="10"
                  value={interactiveGsm}
                  onChange={(e) => setInteractiveGsm(Number(e.target.value))}
                  className="w-full accent-blue-600 bg-slate-200 h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono-custom text-slate-500 mt-2 font-medium">
                  <span>120 GSM (Light Tees)</span>
                  <span>220 GSM (Standard)</span>
                  <span>360 GSM (Heavy Hoodie)</span>
                </div>
              </div>
            </div>

            {/* Right: Technical Spec Sheet Details */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Spec Navigation Tabs */}
                <div className="flex items-center gap-2 border-b border-slate-200 pb-3 mb-6">
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === 'specs'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Technical Specifications
                  </button>
                  <button
                    onClick={() => setActiveTab('finishes')}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === 'finishes'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Finishing Options ({selectedFabric.finishOptions.length})
                  </button>
                </div>

                {activeTab === 'specs' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-2 gap-4 text-sm"
                  >
                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                      <span className="text-xs font-mono-custom text-slate-500 font-semibold block mb-1">COMPOSITION</span>
                      <span className="font-semibold text-slate-900">{selectedFabric.composition}</span>
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                      <span className="text-xs font-mono-custom text-slate-500 font-semibold block mb-1">WEIGHT RANGE</span>
                      <span className="font-semibold text-slate-900">{selectedFabric.weightGsm}</span>
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                      <span className="text-xs font-mono-custom text-slate-500 font-semibold block mb-1">KNIT STRUCTURE</span>
                      <span className="font-semibold text-slate-900">{selectedFabric.knitType}</span>
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                      <span className="text-xs font-mono-custom text-slate-500 font-semibold block mb-1">STRETCH & RECOVERY</span>
                      <span className="font-bold text-blue-600">{selectedFabric.stretch}</span>
                    </div>

                    <div className="col-span-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                      <span className="text-xs font-mono-custom text-slate-500 font-semibold block mb-2">KEY FABRIC ADVANTAGES</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedFabric.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-800 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'finishes' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-3"
                  >
                    <p className="text-xs text-slate-600 mb-3 font-medium">
                      Select a wet or dry finishing treatment to apply to this fabric specification:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedFabric.finishOptions.map((finish) => (
                        <button
                          key={finish}
                          onClick={() => setActiveFinish(finish)}
                          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                            activeFinish === finish
                              ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-sm'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div className="font-semibold text-xs mb-1 flex items-center justify-between">
                            <span>{finish}</span>
                            {activeFinish === finish && <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />}
                          </div>
                          <span className="text-[11px] text-slate-500 block">
                            Tirupur Eco-dyes & Bio-wash standard
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Action Button for RFQ */}
              <div className="pt-6 border-t border-slate-200 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-600 font-medium">
                  Selected Spec: <span className="text-slate-900 font-mono-custom font-bold">{selectedFabric.name} ({interactiveGsm} GSM)</span>
                </div>
                <button
                  onClick={() => onSelectFabricForRFQ(selectedFabric.name, interactiveGsm)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
                >
                  <span>Include Spec in RFQ Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
