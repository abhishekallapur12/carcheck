
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <h1 className="text-6xl md:text-9xl font-black font-heading mb-6">GET IN <br />TOUCH</h1>
          <p className="max-w-xl text-white/40 uppercase tracking-widest text-xs">Ready to book or have a question? Our team is standing by.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Form */}
          <section>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2 ml-1">Full Name</label>
                  <input required type="text" className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-white/20 transition-all text-sm" placeholder="John Doe" />
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2 ml-1">Phone Number</label>
                  <input required type="tel" className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-white/20 transition-all text-sm" placeholder="+1 (000) 000-0000" />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2 ml-1">Car Model</label>
                <input type="text" className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-white/20 transition-all text-sm" placeholder="e.g. Porsche 911 GT3" />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2 ml-1">Service Required</label>
                <select className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-white/20 transition-all text-sm appearance-none cursor-pointer">
                  <option className="bg-black">Select Service</option>
                  <option className="bg-black">Periodic Maintenance</option>
                  <option className="bg-black">Wheel Alignment</option>
                  <option className="bg-black">Detailing</option>
                  <option className="bg-black">Repairs</option>
                </select>
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2 ml-1">Message</label>
                <textarea className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-white/20 transition-all text-sm h-32" placeholder="Tell us what you need..."></textarea>
              </div>
              <button type="submit" className="w-full bg-white text-black py-5 font-black uppercase tracking-[0.3em] hover:bg-gray-200 transition-all rounded-sm text-sm">
                Submit Request
              </button>
            </form>

            <AnimatePresence>
              {submitted && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 p-4 bg-green-500/10 border border-green-500/20 text-green-500 flex items-center gap-3 rounded-sm"
                >
                  <CheckCircle2 size={20} />
                  <span className="text-xs font-bold uppercase tracking-widest">Booking confirmed! We'll call you shortly.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Info Side */}
          <section className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 border border-white/5 bg-white/5 rounded-sm">
                <Clock className="text-white/40 mb-4" size={24} />
                <h4 className="font-bold uppercase tracking-widest text-xs mb-4">Working Hours</h4>
                <div className="space-y-2 text-sm text-white/60">
                  <div className="flex justify-between"><span>Mon - Fri</span><span>9AM - 8PM</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span>10AM - 6PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>Closed</span></div>
                </div>
              </div>
              <div className="p-8 border border-white/5 bg-white/5 rounded-sm">
                <MapPin className="text-white/40 mb-4" size={24} />
                <h4 className="font-bold uppercase tracking-widest text-xs mb-4">Workshop Location</h4>
                <p className="text-sm text-white/60 leading-relaxed">1222 Garage Way, West Side, New York, NY 10001</p>
              </div>
            </div>

            <div className="space-y-4">
              <a href="tel:18005550199" className="flex items-center gap-4 p-6 border border-white/5 bg-white/5 rounded-sm group hover:border-white/20 transition-all">
                <div className="w-10 h-10 bg-white text-black flex items-center justify-center rounded-sm shrink-0"><Phone size={20}/></div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Call Us</div>
                  <div className="font-bold text-lg">+1 (212) 555-0123</div>
                </div>
              </a>
              <a href="https://wa.me/12125550123" className="flex items-center gap-4 p-6 border border-white/5 bg-white/5 rounded-sm group hover:border-white/20 transition-all">
                <div className="w-10 h-10 bg-[#25D366] text-white flex items-center justify-center rounded-sm shrink-0"><MessageCircle size={20}/></div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">WhatsApp</div>
                  <div className="font-bold text-lg">Quick Chat Support</div>
                </div>
              </a>
              <a href="mailto:service@autocare.com" className="flex items-center gap-4 p-6 border border-white/5 bg-white/5 rounded-sm group hover:border-white/20 transition-all">
                <div className="w-10 h-10 bg-white/10 text-white flex items-center justify-center rounded-sm shrink-0"><Mail size={20}/></div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Email</div>
                  <div className="font-bold text-lg">service@autocare.com</div>
                </div>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
