
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Truck, ShieldAlert, MapPin, Zap } from 'lucide-react';

const BreakdownPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* EMERGENCY HERO */}
        <section className="relative h-[600px] flex items-center overflow-hidden mb-24 rounded-sm border border-red-500/20">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=2000&auto=format&fit=crop" 
              className="w-full h-full object-cover opacity-30 grayscale" 
              alt="Roadside Assistance"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
          </div>
          <div className="relative z-10 p-12 max-w-2xl">
            <div className="flex items-center gap-2 text-red-500 font-black text-xs uppercase tracking-[0.4em] mb-6">
              <Zap size={14} className="animate-pulse" /> Emergency 24/7
            </div>
            <h1 className="text-6xl md:text-8xl font-black font-heading mb-8 leading-none">STRANDED? <br />WE'RE COMING.</h1>
            <p className="text-white/60 mb-10 text-lg">Fastest response times for multi-brand luxury vehicles. Towing, flat-tire, battery jump, and lockout services.</p>
            <a href="tel:18005550199" className="inline-flex items-center gap-4 bg-red-600 hover:bg-red-700 text-white px-10 py-5 font-black uppercase tracking-widest transition-all rounded-sm">
              <Phone size={24} /> 1-800-AUTOCARE
            </a>
          </div>
        </section>

        {/* TRACKING MAP MOCKUP */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="relative aspect-square bg-[#111] border border-white/10 rounded-sm overflow-hidden p-4">
            {/* Map Placeholder */}
            <div className="absolute inset-0 opacity-20 grayscale">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Map Grid" />
            </div>
            {/* Animated Tracking Element */}
            <motion.div 
              className="absolute z-20 flex flex-col items-center"
              initial={{ x: "20%", y: "80%" }}
              animate={{ x: ["20%", "70%", "60%"], y: ["80%", "40%", "30%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            >
              <div className="bg-red-600 text-white p-2 rounded-full shadow-lg shadow-red-500/50 mb-1">
                <Truck size={20} />
              </div>
              <div className="bg-black/80 backdrop-blur-md px-3 py-1 text-[8px] font-bold uppercase tracking-widest rounded-full border border-white/20">
                Rescue-01
              </div>
            </motion.div>
            {/* Destination Point */}
            <div className="absolute top-[25%] left-[55%] z-10 flex flex-col items-center">
              <div className="w-4 h-4 bg-white rounded-full animate-ping opacity-75 absolute" />
              <div className="w-4 h-4 bg-white rounded-full relative" />
              <div className="text-[10px] font-bold uppercase mt-2">You are here</div>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-black font-heading mb-8">LIVE TRACKING <br />APP MOCKUP</h2>
            <p className="text-white/40 mb-10 leading-relaxed">Know exactly where your rescue team is. Our proprietary dispatch system shares live GPS tracking of the tow truck directly to your smartphone via SMS link.</p>
            <div className="space-y-6">
              {[
                { icon: Truck, title: "Precision Dispatch", desc: "Closest available technician is automatically routed." },
                { icon: ShieldAlert, title: "Secure Assistance", desc: "All technicians are vetted and background-checked." },
                { icon: MapPin, title: "Wide Coverage", desc: "Serving all major highways and city hubs 24/7." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-6 border border-white/5 bg-white/5 rounded-sm">
                  <div className="text-red-500"><item.icon size={24}/></div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-white/40">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BreakdownPage;
