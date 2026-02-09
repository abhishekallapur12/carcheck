
import React from 'react';
import { ShieldCheck, Award, Zap, Heart } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <h1 className="text-6xl md:text-8xl font-black font-heading mb-8 leading-none">HERITAGE <br />& HYBIRD.</h1>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">Founded in 2005, AutoCare Premium was born from a simple obsession: treating performance vehicles with the reverence they deserve.</p>
            <p className="text-white/40 mb-10">Our garage combines old-school mechanical intuition with the world's most advanced digital diagnostic suites.</p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-black font-heading mb-2">20+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">Years Expertise</div>
              </div>
              <div>
                <div className="text-4xl font-black font-heading mb-2">100%</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">OEM Standards</div>
              </div>
            </div>
          </div>
          <img src="https://img.freepik.com/free-photo/car-being-taking-care-workshop_23-2149580532.jpg?semt=ais_hybrid&w=740&q=80" className="rounded-sm grayscale border border-white/10" alt="About Workshop" />
        </section>

        <section className="bg-white text-black p-12 md:p-24 mb-32">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-black font-heading mb-6">OUR MISSION</h2>
            <p className="text-black/60 font-medium">To eliminate the compromise between high-tech efficiency and boutique personalization in the automotive service industry.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: ShieldCheck, title: "Integrity", desc: "No hidden costs, no unnecessary upsells." },
              { icon: Award, title: "Precision", desc: "Micron-level accuracy in all alignment tasks." },
              { icon: Zap, title: "Agility", desc: "Fast turnarounds for daily performance drivers." },
              { icon: Heart, title: "Passion", desc: "We love your car as much as you do." },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-black text-white flex items-center justify-center mx-auto mb-6 rounded-sm"><item.icon size={24}/></div>
                <h4 className="font-bold uppercase tracking-widest mb-2">{item.title}</h4>
                <p className="text-xs text-black/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
