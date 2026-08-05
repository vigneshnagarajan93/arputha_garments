import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCT_CATEGORIES, FEATURED_PRODUCTS } from '../data/mockData';
import { ProductItem } from '../types';
import { Eye, Plus, Check, ShieldAlert, ArrowUpRight, Filter, Layers, Shirt } from 'lucide-react';

interface ProductCategoryGridProps {
  onQuickView: (product: ProductItem) => void;
  onAddToRFQ: (product: ProductItem) => void;
}

export const ProductCategoryGrid: React.FC<ProductCategoryGridProps> = ({ onQuickView, onAddToRFQ }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [addedItemIds, setAddedItemIds] = useState<string[]>([]);

  const categories = [
    { id: 'all', name: 'All Product Lines' },
    { id: 'mens-casualwear', name: "Men's Casualwear" },
    { id: 'womens-basics', name: "Women's Basics" },
    { id: 'kids-innerwear', name: 'Kids & Organic' },
    { id: 'activewear', name: 'Performance Activewear' }
  ];

  const filteredProducts = activeCategory === 'all'
    ? FEATURED_PRODUCTS
    : FEATURED_PRODUCTS.filter((p) => p.categoryId === activeCategory);

  const handleAddClick = (product: ProductItem) => {
    onAddToRFQ(product);
    if (!addedItemIds.includes(product.id)) {
      setAddedItemIds([...addedItemIds, product.id]);
      setTimeout(() => {
        setAddedItemIds((prev) => prev.filter((id) => id !== product.id));
      }, 3000);
    }
  };

  return (
    <section id="products" className="py-28 sm:py-36 bg-[#FAFBFD] relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-custom font-semibold mb-4">
              <Shirt className="w-3.5 h-3.5 text-blue-600" />
              <span>OEM / ODM EXPORT CATALOGUE</span>
            </div>
            <h2 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight">
              Export Garment Categories
            </h2>
          </div>
          <p className="text-slate-600 max-w-lg text-base sm:text-lg leading-relaxed font-normal">
            Curated knitted garment silhouettes engineered for international apparel brands, private labels, and retail conglomerates.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200/80">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const isAdded = addedItemIds.includes(product.id);
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group relative rounded-2xl bg-white border border-slate-200/90 hover:border-blue-400 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-lg shadow-slate-900/5 hover:shadow-2xl hover:shadow-blue-600/10"
                >
                  {/* Card Image Wrapper */}
                  <div className="relative h-72 overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />

                    {/* GSM Pill Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-slate-200 px-3 py-1 rounded-full text-xs font-mono-custom text-blue-700 font-bold shadow-sm">
                      {product.gsm} GSM
                    </div>

                    {/* MOQ Badge */}
                    <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full text-[11px] font-mono-custom text-white font-medium">
                      MOQ: {product.moq}
                    </div>

                    {/* Quick View Floating Action Overlay */}
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                      <button
                        onClick={() => onQuickView(product)}
                        className="px-4 py-2.5 rounded-xl bg-white text-slate-900 text-xs font-bold hover:bg-blue-600 hover:text-white transition-all flex items-center gap-1.5 shadow-xl cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Quick Spec View</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {product.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-md bg-blue-50 border border-blue-200/80 text-[10px] font-mono-custom font-semibold text-blue-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed font-normal">
                        {product.description}
                      </p>

                      <div className="py-3 border-y border-slate-100 mb-4 space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-500 font-mono-custom font-semibold">COMPOSITION:</span>
                          <span className="text-slate-900 font-medium">{product.composition}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500 font-mono-custom font-semibold">LEAD TIME:</span>
                          <span className="text-emerald-700 font-mono-custom font-bold">30 - 45 Days Ex-Tirupur</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="flex items-center gap-3 pt-2">
                      <button
                        onClick={() => onQuickView(product)}
                        className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-blue-600 hover:bg-white transition-colors"
                        title="View Full Spec Sheet"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleAddClick(product)}
                        className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Added to Quote Sheet!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            <span>Add to RFQ Quote</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
