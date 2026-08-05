import React from 'react';
import { COMPANY_DETAILS } from '../data/mockData';
import { MapPin, Phone, Mail, Clock, Globe2, MessageSquare, ExternalLink, ArrowUpRight, Building } from 'lucide-react';

export const InteractiveFacilityMap: React.FC = () => {
  const mapAddressQuery = encodeURIComponent(
    'No. 4 Deivanaiyammal Layout Perichi Palayam East Dharapuram Road Tirupur 641608 Tamil Nadu India'
  );
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapAddressQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="contact" className="py-28 sm:py-36 bg-[#FAFBFD] relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-custom font-semibold mb-4">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>EXPORT DESK & FACTORY HEADQUARTERS</span>
            </div>
            <h2 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight">
              Tirupur Facility Location & Contact
            </h2>
          </div>
          <p className="text-slate-600 max-w-lg text-base sm:text-lg leading-relaxed font-normal">
            Located in the heart of Tirupur, India’s knitwear export capital. Convenient highway access to Tuticorin and Chennai deep-water ocean ports.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact Info Card */}
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 mb-2">
                  {COMPANY_DETAILS.name}
                </h3>
                <p className="text-xs text-slate-500 font-mono-custom font-semibold">
                  {COMPANY_DETAILS.tagline}
                </p>
              </div>

              {/* Address Card */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                <div className="text-xs font-mono-custom font-bold text-blue-700 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span>REGISTERED FACTORY ADDRESS</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                  {COMPANY_DETAILS.address}
                </p>
              </div>

              {/* Phone & Direct Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:04214352331"
                  className="bg-slate-50 p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-white transition-all block"
                >
                  <div className="text-[10px] font-mono-custom font-semibold text-slate-500 mb-1">LANDLINE EXPORT DESK</div>
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                    <span>0421-4352331</span>
                  </div>
                </a>

                <a
                  href="tel:+919894214186"
                  className="bg-slate-50 p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-white transition-all block"
                >
                  <div className="text-[10px] font-mono-custom font-semibold text-slate-500 mb-1">DIRECT EXPORT MOBILE</div>
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                    <span>+91 98942 14186</span>
                  </div>
                </a>
              </div>

              {/* Email */}
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="bg-slate-50 p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-white transition-all flex items-center justify-between block"
              >
                <div>
                  <div className="text-[10px] font-mono-custom font-semibold text-slate-500 mb-1">FORMAL INQUIRY EMAIL</div>
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span>{COMPANY_DETAILS.email}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>

              {/* Hours */}
              <div className="flex items-center gap-2 text-xs text-slate-600 font-mono-custom font-semibold">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>FACTORY HOURS: MON – SAT • 09:00 – 19:30 IST</span>
              </div>
            </div>

            {/* Direct Quick WhatsApp Action */}
            <a
              href="https://wa.me/919894214186?text=Hello%20Arputha%20Garments%20Export%20Team,%20I%20would%20like%20to%20inquire%20about%20a%20knitwear%20export%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Direct WhatsApp Chat (+91 98942 14186)</span>
            </a>
          </div>

          {/* Right: Interactive Google Map Preview */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl shadow-slate-900/5 relative h-96 lg:h-auto min-h-[400px]">
            <iframe
              title="Arputha Garments Facility Map Location"
              src={mapEmbedUrl}
              className="w-full h-full border-0 transition-all duration-500"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-slate-900">
                <Building className="w-4 h-4 text-blue-600" />
                <span className="font-semibold">Perichi Palayam (East), Dharapuram Road, Tirupur</span>
              </div>
              <a
                href={`https://maps.google.com/?q=${mapAddressQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white font-mono-custom text-[11px] font-bold flex items-center gap-1.5 hover:bg-blue-700 transition-colors shadow-sm"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
