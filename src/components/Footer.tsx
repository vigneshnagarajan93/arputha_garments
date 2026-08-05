import React, { useState, useEffect } from 'react';
import { COMPANY_DETAILS } from '../data/mockData';
import { Shirt, Phone, Mail, MapPin, Globe, ShieldCheck, ArrowUpRight, Calculator, Clock } from 'lucide-react';

interface FooterProps {
  onOpenRFQ: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenRFQ }) => {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setIstTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-600/30">
                <Shirt className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif font-extrabold text-xl tracking-wider text-white">
                ARPUTHA <span className="text-amber-500">GARMENTS</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm font-normal">
              Premier knitwear manufacturer and readymade garment exporter based in Tirupur, India. Custom OEM/ODM jersey, fleece, interlock, and organic cotton apparel engineered for global buyers.
            </p>

            {/* Live IST Time Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-mono-custom text-slate-300">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>TIRUPUR LOCAL TIME: {istTime} IST</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 text-xs">
            <div className="font-mono-custom text-white font-bold uppercase tracking-wider mb-2">
              CAPABILITIES
            </div>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#fabrics" className="hover:text-blue-400 transition-colors">Fabric Specifications</a></li>
              <li><a href="#products" className="hover:text-blue-400 transition-colors">Product Categories</a></li>
              <li><a href="#manufacturing" className="hover:text-blue-400 transition-colors">Quality Control Lifecycle</a></li>
              <li><a href="#infrastructure" className="hover:text-blue-400 transition-colors">Factory Infrastructure</a></li>
              <li><a href="#compliance" className="hover:text-blue-400 transition-colors">Ethical Compliance</a></li>
            </ul>
          </div>

          {/* Export Destinations */}
          <div className="space-y-3 text-xs">
            <div className="font-mono-custom text-white font-bold uppercase tracking-wider mb-2">
              EXPORT MARKETS
            </div>
            <ul className="space-y-2 text-slate-400 font-medium">
              {COMPANY_DETAILS.exportMarkets.map((market) => (
                <li key={market} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span>{market}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct RFQ Action */}
          <div className="space-y-4 text-xs">
            <div className="font-mono-custom text-white font-bold uppercase tracking-wider mb-2">
              BUYER RFQ DESK
            </div>
            <p className="text-slate-400 leading-relaxed font-normal">
              Have a tech pack or custom fabric specification? Get an instant FOB quote from our Tirupur team.
            </p>
            <button
              onClick={onOpenRFQ}
              className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              <span>Request Export Quote</span>
            </button>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 font-mono-custom gap-4">
          <div>
            © {new Date().getFullYear()} Arputha Garments. All rights reserved. Tirupur, Tamil Nadu, India.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-emerald-400 font-bold">GOTS & OEKO-TEX ALIGNED</span>
            <span>•</span>
            <span className="text-blue-400 font-bold">SEDEX SMETA AUDITED</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
