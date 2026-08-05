import React from 'react';
import { COMPLIANCE_BADGES, COMPANY_DETAILS } from '../data/mockData';
import { Award, ShieldCheck, Leaf, CheckCircle2, Factory, Zap, Droplets, Check, Globe } from 'lucide-react';

export const InfrastructureCompliance: React.FC = () => {
  return (
    <section id="infrastructure" className="py-28 sm:py-36 bg-[#FAFBFD] relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-custom font-semibold mb-4">
              <Award className="w-3.5 h-3.5 text-blue-600" />
              <span>GLOBAL AUDIT STANDARDS & FACILITY INFRASTRUCTURE</span>
            </div>
            <h2 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight">
              Factory & Compliance
            </h2>
          </div>
          <p className="text-slate-600 max-w-lg text-base sm:text-lg leading-relaxed font-normal">
            Fully audited by top European and American retail brands. Our manufacturing complex in Tirupur meets strict ethical, environmental, and social safety criteria.
          </p>
        </div>

        {/* Infrastructure Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-lg shadow-slate-900/5 hover:shadow-xl transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <Factory className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-slate-900">Advanced Knitting Hub</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-normal">
              45+ Fukuhara and Terrot high-speed circular knitting machines producing up to 18,000 kilograms of uniform knitted fabric daily.
            </p>
            <div className="pt-2 text-xs font-mono-custom font-bold text-emerald-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 100% Tension Monitored Yarns
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-lg shadow-slate-900/5 hover:shadow-xl transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Droplets className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-slate-900">Zero Liquid Discharge (ZLD)</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-normal">
              Pioneering eco-sustainability in Tirupur. 100% of dyehouse water is purified, desalinated, and recycled back into production with zero environmental runoff.
            </p>
            <div className="pt-2 text-xs font-mono-custom font-bold text-emerald-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Zero AZO Toxins & Heavy Metals
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-lg shadow-slate-900/5 hover:shadow-xl transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-slate-900">Precision Assembly & QC</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-normal">
              12 modular Juki assembly lines with computerized Gerber CAD spreaders, flatlock seamers, and 100% metal detector needle scanning.
            </p>
            <div className="pt-2 text-xs font-mono-custom font-bold text-emerald-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> AQL 2.5 Strict Quality Benchmark
            </div>
          </div>
        </div>

        {/* Compliance Badges Showcase */}
        <div id="compliance" className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-mono-custom font-bold text-blue-600 tracking-wider uppercase">
              ETHICAL & ENVIRONMENTAL ACCREDITATION
            </span>
            <h3 className="font-serif font-bold text-3xl sm:text-4xl text-slate-900">
              Global Quality & Audit Badges
            </h3>
            <p className="text-slate-600 text-sm font-normal">
              Certified compliant with international labor, safety, and fiber sustainability frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPLIANCE_BADGES.map((badge) => (
              <div
                key={badge.id}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:border-blue-400 hover:bg-white transition-all flex flex-col justify-between hover:shadow-md"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 mb-4">
                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                  </div>
                  <h4 className="font-serif font-bold text-xl text-slate-900 mb-1">{badge.name}</h4>
                  <div className="text-[11px] font-mono-custom font-semibold text-slate-500 mb-3">{badge.organization}</div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 font-normal">{badge.description}</p>
                </div>
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono-custom font-bold text-emerald-700">
                  <span>AUDITED COMPLIANT</span>
                  <span>VALID TO {badge.validUntil}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
