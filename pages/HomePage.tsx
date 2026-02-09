
import React from 'react';
import { motion } from 'framer-motion';
// Added ChevronRight to the lucide-react imports
import { ArrowRight, Wrench, Users, Award, Clock, Truck, Star, ChevronRight } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { PageType } from '../App';

const SERVICES_PREVIEW = [
  { id: '1', title: 'Periodic Maintenance', category: 'maintenance', price: '$99', image: 'https://pictures.dealer.com/s/southstrandcdjrcllc/1372/a865c3241e6302a251b3b5322dacb0ffx.jpg', description: 'Comprehensive inspection, fluid changes, and health checks to keep your engine in peak condition.' },
  { id: '2', title: 'Wheel Alignment', category: 'specialized', price: '$75', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop', description: 'Laser-guided precision alignment for perfect handling and extended tire life.' },
  { id: '3', title: 'Alloy Repair', category: 'specialized', price: '$120', image: 'https://media.istockphoto.com/id/1489227274/photo/close-up-on-a-man-sanding-an-alloy-wheel-at-a-car-part-factory.jpg?s=612x612&w=0&k=20&c=Kg1Pfsy1U2urZqvwoewXUFvnKGAa78T_5sDLrgcu8bM=', description: 'Straightening cracks and fixing bends using hydraulic technology for factory-grade safety.' },
];

const BRANDS = ['Mercedes-Benz', 'BMW', 'Audi', 'Porsche', 'Tesla', 'Lexus', 'Range Rover', 'Jaguar'];

const HomePage: React.FC<{ onNavigate: (path: PageType) => void }> = ({ onNavigate }) => {
  return (
    <div>
      {/* HERO */}
      <section className="relative h-screen flex flex-col justify-center px-6 overflow-hidden">
        {/* Content Container */}
        <div className="max-w-7xl mx-auto w-full relative z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 text-[10px] font-bold tracking-[0.4em] uppercase text-white/70 mb-6">
              <span className="w-12 h-[1px] bg-white/50" />
              Automotive Luxury & Excellence
            </div>
            <h1 className="text-6xl md:text-[120px] font-black leading-[0.85] tracking-tighter mb-8 font-heading">
              PRECISION <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/10">PERFORMANCE</span>
            </h1>
            <p className="max-w-xl text-lg text-white/70 font-light leading-relaxed mb-10 drop-shadow-lg">
              The world's most sophisticated vehicles deserve world-class care. Experience laser-accurate maintenance and boutique repair services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => onNavigate('contact')} className="bg-white text-black px-10 py-5 font-bold uppercase tracking-widest flex items-center gap-3 hover:bg-gray-200 transition-all rounded-full text-sm shadow-2xl shadow-white/10">
                Book Service <ArrowRight size={20} />
              </button>
              <button onClick={() => onNavigate('breakdown')} className="border border-white/20 bg-black/40 backdrop-blur-md px-10 py-5 font-bold uppercase tracking-widest hover:bg-white/10 transition-all rounded-full text-sm">
                Emergency Help
              </button>
            </div>
          </motion.div>
        </div>

        {/* Hero Background Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.45 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2500&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Hero Background"
          />
          {/* Multi-layered gradient for depth and readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent opacity-80" />
          <div className="absolute inset-0 bg-black/20 mix-blend-overlay" />
        </div>
      </section>

      {/* QUICK BOOKING BAR */}
      <section className="relative z-20 -mt-16 px-6">
        <div className="max-w-7xl mx-auto bg-white/5 backdrop-blur-2xl border border-white/10 p-2 rounded-2xl shadow-2xl">
          <form className="grid grid-cols-1 md:grid-cols-5 gap-2" onSubmit={(e) => { e.preventDefault(); onNavigate('contact'); }}>
            <div className="p-4 bg-black/40 border border-white/5 flex flex-col justify-center rounded-xl">
              <label className="text-[8px] font-bold tracking-widest uppercase text-white/40 mb-1">Car Brand</label>
              <select className="bg-transparent text-white font-bold text-sm outline-none uppercase cursor-pointer">
                {BRANDS.map(b => <option key={b} className="bg-black">{b}</option>)}
              </select>
            </div>
            <div className="p-4 bg-black/40 border border-white/5 flex flex-col justify-center rounded-xl">
              <label className="text-[8px] font-bold tracking-widest uppercase text-white/40 mb-1">Service</label>
              <select className="bg-transparent text-white font-bold text-sm outline-none uppercase cursor-pointer">
                <option className="bg-black">Maintenance</option>
                <option className="bg-black">Alignment</option>
                <option className="bg-black">Detaling</option>
              </select>
            </div>
            <div className="p-4 bg-black/40 border border-white/5 flex flex-col justify-center rounded-xl">
              <label className="text-[8px] font-bold tracking-widest uppercase text-white/40 mb-1">Date</label>
              <input type="date" className="bg-transparent text-white font-bold text-sm outline-none [color-scheme:dark]" />
            </div>
            <div className="p-4 bg-black/40 border border-white/5 flex flex-col justify-center rounded-xl">
              <label className="text-[8px] font-bold tracking-widest uppercase text-white/40 mb-1">Mobile</label>
              <input type="tel" placeholder="000 000 0000" className="bg-transparent text-white font-bold text-sm outline-none placeholder:text-white/20" />
            </div>
            <button className="bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-gray-200 transition-all rounded-xl">
              Book Instantly
            </button>
          </form>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <h2 className="text-5xl md:text-8xl font-black font-heading leading-tight">THE <br />GARAGE</h2>
            <button onClick={() => onNavigate('services')} className="text-xs font-bold uppercase tracking-[0.3em] flex items-center gap-2 text-white/50 hover:text-white transition-colors">
              View All Services <ChevronRight size={14}/>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {SERVICES_PREVIEW.map(s => <ServiceCard key={s.id} service={s as any} onClick={() => onNavigate('services')} />)}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-32 bg-white text-black">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-6xl font-black font-heading leading-none mb-8">WHY <br />AUTOCARE?</h2>
            <div className="space-y-8">
              {[
                { icon: Award, title: "Certified Masters", desc: "All technicians are manufacturer-certified with 15+ years experience." },
                { icon: Wrench, title: "OEM Parts Only", desc: "We exclusively use genuine parts and high-grade consumables." },
                { icon: Users, title: "Elite Community", desc: "Trusted by the world's most discerning collectors and drivers." },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center shrink-0 rounded-sm">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest mb-1">{item.title}</h4>
                    <p className="text-black/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src="https://img.freepik.com/free-photo/car-being-taking-care-workshop_23-2149580532.jpg?semt=ais_hybrid&w=740&q=80" className="w-full rounded-sm grayscale" alt="Workshop" />
            <div className="absolute -bottom-10 -left-10 bg-black text-white p-12">
              <div className="text-6xl font-black font-heading mb-2">24k+</div>
              <div className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-50">Cars Serviced</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
