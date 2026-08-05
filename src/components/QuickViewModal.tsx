import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductItem } from '../types';
import { X, Check, Plus, Shield, Layers, Clock, Sparkles, Shirt } from 'lucide-react';

interface QuickViewModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToRFQ: (product: ProductItem) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose, onAddToRFQ }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto text-slate-800"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:text-slate-900 shadow-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Product Image */}
            <div className="relative h-72 md:h-full bg-slate-100 min-h-[320px]">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono-custom text-blue-700 font-bold shadow-sm">
                {product.gsm} GSM • {product.composition}
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="text-xs font-mono-custom font-bold text-blue-600 uppercase mb-1">
                  GARMENT SPECIFICATION SHEET
                </div>
                <h3 className="font-serif font-bold text-2xl text-slate-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 font-normal">
                  {product.description}
                </p>

                {/* Tech Table */}
                <div className="space-y-2 py-3 border-y border-slate-200 text-xs font-mono-custom text-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-semibold">GSM WEIGHT:</span>
                    <span className="text-slate-900 font-bold">{product.gsm} GSM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-semibold">COMPOSITION:</span>
                    <span className="text-slate-900">{product.composition}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-semibold">MIN. ORDER QTY (MOQ):</span>
                    <span className="text-blue-700 font-bold">{product.moq}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-semibold">EXPORT LEAD TIME:</span>
                    <span className="text-emerald-700 font-bold">30 - 45 Days</span>
                  </div>
                </div>

                {/* Color Swatches */}
                <div className="mt-4">
                  <span className="text-[11px] font-mono-custom font-semibold text-slate-500 block mb-2">
                    AVAILABLE DYE COLOR PANTONES
                  </span>
                  <div className="flex items-center gap-2">
                    {product.colors.map((color, i) => (
                      <span
                        key={i}
                        className="w-6 h-6 rounded-full border border-slate-300 shadow-sm"
                        style={{ backgroundColor: color }}
                        title={`Color Pantone ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <button
                  onClick={() => {
                    onAddToRFQ(product);
                    onClose();
                  }}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Include Product in Quote</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
