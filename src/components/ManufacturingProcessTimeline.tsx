import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MANUFACTURING_STEPS } from '../data/mockData';
import { Cpu, ShieldCheck, Clock, CheckCircle2, ChevronRight, ChevronLeft, ArrowRight, BarChart3, Factory } from 'lucide-react';

export const ManufacturingProcessTimeline: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = MANUFACTURING_STEPS[activeStepIndex];

  return (
    <section id="manufacturing" className="py-28 sm:py-36 bg-[#FAFBFD] relative overflow-hidden border-t border-slate-200/80">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-vibrant-glow opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-custom font-semibold mb-4">
              <Factory className="w-3.5 h-3.5 text-blue-600" />
              <span>END-TO-END B2B ORDER LIFECYCLE</span>
            </div>
            <h2 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight">
              Manufacturing & Quality Control
            </h2>
          </div>
          <p className="text-slate-600 max-w-lg text-base sm:text-lg leading-relaxed font-normal">
            From raw combed yarn to palletized ocean freight. Explore our 5-stage automated production process in Tirupur.
          </p>
        </div>

        {/* Step Indicator Bar */}
        <div className="mb-12">
          <div className="grid grid-cols-5 gap-2.5 relative">
            {/* Connecting Progress Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0 hidden sm:block" />
            
            {MANUFACTURING_STEPS.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              const isPassed = idx < activeStepIndex;
              return (
                <button
                  key={step.stepNumber}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`relative z-10 flex flex-col items-center p-3 rounded-2xl transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30 scale-105'
                      : isPassed
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'bg-white text-slate-500 border border-slate-200 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <span className="font-mono-custom text-xs font-bold mb-1">STAGE 0{step.stepNumber}</span>
                  <span className="text-[11px] font-semibold text-center hidden md:block line-clamp-1">
                    {step.title.split('&')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Showcase */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xl shadow-slate-900/5 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.stepNumber}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left: Stage Image & Machinery Specs */}
              <div className="lg:col-span-6 space-y-6">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-72 sm:h-96 group shadow-sm">
                  <img
                    src={currentStep.image}
                    alt={currentStep.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />

                  {/* Stage Badge Overlay */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-mono-custom text-blue-700 font-bold flex items-center gap-2 shadow-sm">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    <span>Est. Time: {currentStep.duration}</span>
                  </div>
                </div>

                {/* Key Metric Stats Grid */}
                <div className="grid grid-cols-3 gap-3">
                  {currentStep.keyStats.map((stat, i) => (
                    <div key={i} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">
                      <div className="font-mono-custom text-lg font-bold text-slate-900 mb-0.5">{stat.value}</div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Stage Content Description */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <div>
                  <div className="text-xs font-mono-custom font-bold text-blue-600 tracking-widest uppercase mb-2">
                    STEP 0{currentStep.stepNumber} OF 05 • {currentStep.subtitle}
                  </div>
                  <h3 className="font-serif font-bold text-2xl sm:text-4xl text-slate-900 mb-4 leading-tight">
                    {currentStep.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                    {currentStep.description}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <div className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                      <Cpu className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-mono-custom font-semibold text-slate-500 block">MACHINERY & AUTOMATION</span>
                        <span className="text-xs font-semibold text-slate-900">{currentStep.machineType}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 bg-emerald-50/60 p-3.5 rounded-xl border border-emerald-200/80">
                      <ShieldCheck className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-mono-custom font-semibold text-emerald-800 block">QUALITY CONTROL AUDIT</span>
                        <span className="text-xs font-semibold text-slate-900">{currentStep.qualityCheck}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step Controls */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                  <button
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                      activeStepIndex === 0
                        ? 'opacity-40 cursor-not-allowed border-slate-200 text-slate-400'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Stage</span>
                  </button>

                  <button
                    disabled={activeStepIndex === MANUFACTURING_STEPS.length - 1}
                    onClick={() => setActiveStepIndex((prev) => Math.min(MANUFACTURING_STEPS.length - 1, prev + 1))}
                    className={`px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 bg-blue-600 text-white shadow-lg shadow-blue-600/20 ${
                      activeStepIndex === MANUFACTURING_STEPS.length - 1
                        ? 'opacity-40 cursor-not-allowed'
                        : 'hover:bg-blue-700 cursor-pointer'
                    }`}
                  >
                    <span>Next Production Stage</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
