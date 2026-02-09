
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, CheckCircle2, Sliders } from 'lucide-react';

const WheelRepairPage: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <h1 className="text-6xl md:text-8xl font-black font-heading mb-6">THE ALIGNMENT <br />CLINIC</h1>
          <p className="max-w-xl mx-auto text-white/40">Restoring geometry and structural integrity to your high-performance wheels.</p>
        </header>

        {/* Comparison Slider */}
        <section className="mb-32">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-black font-heading uppercase tracking-widest">Alloy Restoration</h2>
            <p className="text-sm text-white/40 mt-2 uppercase tracking-widest">Drag to see before vs after</p>
          </div>
          <div className="relative aspect-video max-w-5xl mx-auto overflow-hidden border border-white/10 rounded-sm cursor-col-resize">
            {/* After Image */}
            <img 
              src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2000&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover" 
              alt="After repair"
            />
            {/* Before Image Overlay */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden" 
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2000&auto=format&fit=crop" 
                className="w-full h-full object-cover grayscale brightness-50" 
                alt="Before repair"
              />
            </div>
            {/* Slider Line */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white z-10" 
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white text-black flex items-center justify-center rounded-full shadow-xl">
                <Sliders size={16} />
              </div>
            </div>
            {/* Invisible Input */}
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={sliderPos} 
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-col-resize"
            />
          </div>
        </section>

        {/* Explanation Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-32">
          {[
            { title: "Camber", desc: "The vertical tilt of the wheel. Too much 'negative' camber wears the inner tread fast." },
            { title: "Caster", desc: "The angle of the steering axis. Crucial for high-speed stability and wheel return." },
            { title: "Toe", desc: "The angle at which tires turn in or out. Major factor in tire longevity and turn-in response." },
          ].map((item, i) => (
            <div key={i} className="p-8 border border-white/5 bg-white/5 backdrop-blur-sm">
              <div className="text-4xl font-black font-heading mb-4 text-white/20">0{i+1}</div>
              <h3 className="text-xl font-bold uppercase mb-4 flex items-center gap-3">
                {item.title} <Info size={16} className="text-white/40" />
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Machine Showcase */}
        <section className="bg-white text-black p-12 md:p-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-black font-heading leading-tight mb-8">LASER-GUIDED <br />ACCURACY</h2>
            <p className="text-black/60 mb-8 font-medium">We use the industry-leading HawkEye Elite® alignment systems. With four high-resolution cameras, we capture measurements in under 90 seconds with micron-level precision.</p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 font-bold uppercase tracking-widest text-xs"><CheckCircle2 className="text-green-600" size={16}/> Real-time structural monitoring</li>
              <li className="flex items-center gap-3 font-bold uppercase tracking-widest text-xs"><CheckCircle2 className="text-green-600" size={16}/> Digital printout reports</li>
              <li className="flex items-center gap-3 font-bold uppercase tracking-widest text-xs"><CheckCircle2 className="text-green-600" size={16}/> OEM Spec database access</li>
            </ul>
          </div>
          <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop" className="rounded-sm grayscale shadow-2xl" alt="Alignment Machine" />
        </section>
      </div>
    </div>
  );
};

export default WheelRepairPage;
