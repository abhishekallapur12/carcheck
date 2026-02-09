
import React from 'react';
import { motion } from 'framer-motion';

const GALLERY_IMAGES = [
  { url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000&auto=format&fit=crop", title: "Engine Diagnostics" },
  { url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop", title: "Wheel Clinic" },
  { url: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?q=80&w=1000&auto=format&fit=crop", title: "Paint Finishing" },
  { url: "https://images.unsplash.com/photo-1599256621730-535171e28e50?q=80&w=1000&auto=format&fit=crop", title: "Ceramic Coating" },
  { url: "https://images.unsplash.com/photo-1486006396193-471a7ac9303e?q=80&w=1000&auto=format&fit=crop", title: "Classic Restoration" },
  { url: "https://images.unsplash.com/photo-1552933529-e359b2477262?q=80&w=1000&auto=format&fit=crop", title: "Interior Detailing" },
];

const GalleryPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <h1 className="text-6xl md:text-9xl font-black font-heading mb-6">THE <br />VISUALS</h1>
          <p className="max-w-xl text-white/40">Step inside the workshop where automotive perfection happens every day.</p>
        </header>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div 
              key={i} 
              className={`relative overflow-hidden group aspect-square ${i === 1 ? 'md:col-span-2 md:aspect-video' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <img 
                src={img.url} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                alt={img.title}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                <h3 className="text-2xl font-black font-heading uppercase">{img.title}</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Workshop 01 / Sector B</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Placeholder */}
        <section className="mt-32">
          <div className="relative aspect-video bg-[#111] border border-white/10 rounded-sm flex items-center justify-center overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1603584173870-7f1efd9f4705?q=80&w=2000&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm" 
              alt="Video Preview"
            />
            <div className="relative z-10 text-center">
              <div className="w-20 h-20 bg-white text-black flex items-center justify-center rounded-full mx-auto mb-6 hover:scale-110 transition-transform cursor-pointer">
                <div className="border-t-[10px] border-t-transparent border-l-[15px] border-l-black border-b-[10px] border-b-transparent ml-1" />
              </div>
              <h2 className="text-2xl font-black font-heading uppercase">Craftsmanship in Motion</h2>
              <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] mt-2">Watch our restoration process</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GalleryPage;
