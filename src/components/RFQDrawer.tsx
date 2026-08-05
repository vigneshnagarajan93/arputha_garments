import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calculator, CheckCircle2, Phone, Mail, MapPin, Send, Download, Copy, Check, Sparkles, Building2, Globe2, Layers, ShieldCheck } from 'lucide-react';
import { COMPANY_DETAILS, PRODUCT_CATEGORIES } from '../data/mockData';
import { RFQFormData } from '../types';

interface RFQDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledFabric?: string;
  prefilledGsm?: number;
  prefilledCategory?: string;
}

export const RFQDrawer: React.FC<RFQDrawerProps> = ({
  isOpen,
  onClose,
  prefilledFabric,
  prefilledGsm,
  prefilledCategory,
}) => {
  const [formData, setFormData] = useState<RFQFormData>({
    category: prefilledCategory || "Men's Casualwear & Streetwear",
    fabricType: prefilledFabric || '100% Combed Single Jersey',
    gsm: prefilledGsm || 200,
    volume: '1,000 – 5,000 units',
    customizations: {
      screenPrint: true,
      puffPrint: false,
      highDensityEmbroidery: false,
      bioWash: true,
      mercerizedFinish: false,
      customLabels: true,
      ecoDyeing: true,
    },
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    country: '',
    notes: '',
    targetDeliveryWeeks: 6,
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleCustomization = (key: keyof typeof formData.customizations) => {
    setFormData((prev) => ({
      ...prev,
      customizations: {
        ...prev.customizations,
        [key]: !prev.customizations[key],
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopySummary = () => {
    const summary = `
==============================================
ARPUTHA ABBIGLIAMENTO — B2B EXPORT RFQ SPEC SHEET
==============================================
Company Name: ${formData.companyName || 'Not specified'}
Contact Person: ${formData.contactName || 'Not specified'}
Email: ${formData.email || 'Not specified'}
Phone/WhatsApp: ${formData.phone || 'Not specified'}
Destination Country: ${formData.country || 'Not specified'}

ORDER SPECIFICATIONS:
- Garment Category: ${formData.category}
- Fabric Spec: ${formData.fabricType} (${formData.gsm} GSM)
- Estimated Order Volume: ${formData.volume}
- Target Lead Time: ${formData.targetDeliveryWeeks} Weeks
- Custom Finishes: ${Object.entries(formData.customizations)
      .filter(([, v]) => v)
      .map(([k]) => k)
      .join(', ')}

Notes/Comments:
${formData.notes || 'None'}
==============================================
`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Drawer Slide Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-2xl bg-white border-l border-slate-200 h-full overflow-y-auto shadow-2xl z-10 flex flex-col justify-between text-slate-800"
        >
          {/* Header */}
          <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md p-6 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-600/30">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-xl text-slate-900">B2B Export Quote Builder</h2>
                <p className="text-xs text-slate-500 font-mono-custom font-semibold">
                  Direct Line to Arputha Garments Tirupur Export Desk
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form / Confirmation Body */}
          <div className="p-6 space-y-8 flex-1">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-50 p-8 rounded-3xl border border-emerald-200 text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600 mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="font-serif font-bold text-2xl text-slate-900 mb-2">
                    Export Quote Request Transmitted!
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed max-w-md mx-auto font-normal">
                    Thank you, <span className="text-slate-900 font-semibold">{formData.contactName || 'Valued Buyer'}</span>. Our Tirupur export team has received your order parameters for <span className="text-blue-600 font-semibold">{formData.category}</span>.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 text-left text-xs font-mono-custom space-y-2 text-slate-700 shadow-sm">
                  <div className="text-emerald-700 font-bold border-b border-slate-100 pb-2">
                    ESTIMATED PRODUCTION SUMMARY
                  </div>
                  <div>• Spec: {formData.fabricType} ({formData.gsm} GSM)</div>
                  <div>• Volume Tier: {formData.volume}</div>
                  <div>• Ex-Factory Shipping Lead Time: {formData.targetDeliveryWeeks} Weeks</div>
                  <div>• Reference ID: AA-EX-{Math.floor(100000 + Math.random() * 900000)}</div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={handleCopySummary}
                    className="flex-1 py-3 px-4 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-600" />}
                    <span>{copied ? 'Copied Spec Sheet!' : 'Copy Summary Sheet'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      onClose();
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-600/20"
                  >
                    <span>Close Window</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Garment & Fabric */}
                <div className="space-y-4">
                  <div className="text-xs font-mono-custom font-bold text-blue-600 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center font-bold text-[10px] text-blue-700">
                      1
                    </span>
                    <span>GARMENT CATEGORY & FABRIC WEIGHT</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono-custom font-semibold text-slate-600 mb-1.5">
                        Product Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-600 focus:bg-white outline-none"
                      >
                        {PRODUCT_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.title}>
                            {cat.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono-custom font-semibold text-slate-600 mb-1.5">
                        Fabric Specification
                      </label>
                      <select
                        value={formData.fabricType}
                        onChange={(e) => setFormData({ ...formData, fabricType: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-600 focus:bg-white outline-none"
                      >
                        <option value="100% Combed Single Jersey">100% Combed Single Jersey</option>
                        <option value="Heavyweight Loopback French Terry">Heavyweight Loopback French Terry</option>
                        <option value="Honeycomb Cotton Piqué">Honeycomb Cotton Piqué</option>
                        <option value="Double Knit Cotton Interlock">Double Knit Cotton Interlock</option>
                        <option value="1x1 / 2x2 Rib Knit">1x1 / 2x2 Rib Knit</option>
                      </select>
                    </div>
                  </div>

                  {/* Interactive GSM Slider */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex justify-between text-xs font-mono-custom">
                      <span className="text-slate-600 font-semibold">TARGET FABRIC GSM:</span>
                      <span className="text-blue-600 font-bold">{formData.gsm} GSM</span>
                    </div>
                    <input
                      type="range"
                      min="120"
                      max="360"
                      step="10"
                      value={formData.gsm}
                      onChange={(e) => setFormData({ ...formData, gsm: Number(e.target.value) })}
                      className="w-full accent-blue-600 bg-slate-200 h-2 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono-custom font-medium">
                      <span>120 GSM (Ultra Light)</span>
                      <span>220 GSM (Standard)</span>
                      <span>360 GSM (Heavyweight)</span>
                    </div>
                  </div>
                </div>

                {/* Step 2: Volume & Custom Finishes */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <div className="text-xs font-mono-custom font-bold text-blue-600 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center font-bold text-[10px] text-blue-700">
                      2
                    </span>
                    <span>ORDER VOLUME & FINISHING TREATMENTS</span>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-custom font-semibold text-slate-600 mb-1.5">
                      Estimated Order Volume
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['500 – 1,000 units', '1,000 – 5,000 units', '10,000+ units'].map((vol) => (
                        <button
                          type="button"
                          key={vol}
                          onClick={() => setFormData({ ...formData, volume: vol })}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${
                            formData.volume === vol
                              ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-white'
                          }`}
                        >
                          {vol}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Finishing Checkbox Grid */}
                  <div>
                    <label className="block text-xs font-mono-custom font-semibold text-slate-600 mb-2">
                      Custom Finishing & Branding Requirements
                    </label>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {[
                        { key: 'bioWash', label: 'Enzyme Bio-Wash' },
                        { key: 'screenPrint', label: 'Waterbase Screen Print' },
                        { key: 'puffPrint', label: '3D Puff Print' },
                        { key: 'highDensityEmbroidery', label: 'HD Embroidery' },
                        { key: 'mercerizedFinish', label: 'Mercerized Finish' },
                        { key: 'customLabels', label: 'Custom Woven Neck Labels' },
                      ].map((item) => {
                        const key = item.key as keyof typeof formData.customizations;
                        const isChecked = formData.customizations[key];
                        return (
                          <button
                            type="button"
                            key={item.key}
                            onClick={() => toggleCustomization(key)}
                            className={`p-2.5 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                              isChecked
                                ? 'bg-blue-50 border-blue-300 text-blue-900 font-medium'
                                : 'bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                          >
                            <span>{item.label}</span>
                            <div
                              className={`w-4 h-4 rounded flex items-center justify-center border ${
                                isChecked ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                              }`}
                            >
                              {isChecked && <Check className="w-3 h-3" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Step 3: Contact & Business Details */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <div className="text-xs font-mono-custom font-bold text-blue-600 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center font-bold text-[10px] text-blue-700">
                      3
                    </span>
                    <span>BUYER & COMPANY INFORMATION</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono-custom font-semibold text-slate-600 mb-1">Company Name *</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Apex Apparel Europe Ltd."
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-600 focus:bg-white outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-custom font-semibold text-slate-600 mb-1">Contact Name *</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Alex Mercer"
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-600 focus:bg-white outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-custom font-semibold text-slate-600 mb-1">Business Email *</label>
                      <input
                        required
                        type="email"
                        placeholder="sourcing@brand.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-600 focus:bg-white outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-custom font-semibold text-slate-600 mb-1">
                        WhatsApp / Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+44 7911 123456"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-600 focus:bg-white outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-custom font-semibold text-slate-600 mb-1">
                      Destination Country *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Germany, USA, UK, UAE"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-600 focus:bg-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-custom font-semibold text-slate-600 mb-1">
                      Additional Tech-Pack / Tech Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Specify fit details (e.g. oversized, drop-shoulder, rib cuff width, pantone color codes)..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:border-blue-600 focus:bg-white outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-xl shadow-blue-600/25 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Formal RFQ to Tirupur Export Desk</span>
                </button>
              </form>
            )}
          </div>

          {/* Direct Factory Contacts Card Footer */}
          <div className="bg-slate-50 p-6 border-t border-slate-200 text-xs text-slate-600 space-y-3">
            <div className="font-mono-custom text-blue-700 font-bold uppercase flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-blue-600" />
              <span>DIRECT EXPORT DESK CONTACT</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-800 font-medium">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-600" />
                <span>{COMPANY_DETAILS.phone} / {COMPANY_DETAILS.mobile}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                <span>{COMPANY_DETAILS.email}</span>
              </div>
            </div>
            <div className="flex items-start gap-2 text-[11px] text-slate-500 pt-1 border-t border-slate-200 font-medium">
              <MapPin className="w-3.5 h-3.5 text-slate-500 flex-shrink-0 mt-0.5" />
              <span>{COMPANY_DETAILS.address}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
