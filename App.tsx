
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, ChevronRight, Instagram, Twitter, Facebook, MapPin, Clock, ArrowRight
} from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import CustomCursor from './components/CustomCursor';
import AIChat from './components/AIChat';

// Pages
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import WheelRepairPage from './pages/WheelRepairPage';
import BreakdownPage from './pages/BreakdownPage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export type PageType = 'home' | 'services' | 'wheel-repair' | 'breakdown' | 'gallery' | 'about' | 'contact';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<PageType>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    window.scrollTo(0, 0); // Reset scroll on page change logic
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPath]);

  const navigate = (path: PageType) => {
    setCurrentPath(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPath) {
      case 'home': return <HomePage onNavigate={navigate} />;
      case 'services': return <ServicesPage onNavigate={navigate} />;
      case 'wheel-repair': return <WheelRepairPage />;
      case 'breakdown': return <BreakdownPage />;
      case 'gallery': return <GalleryPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage onNavigate={navigate} />;
    }
  };

  const navLinks: { label: string; path: PageType }[] = [
    { label: 'Home', path: 'home' },
    { label: 'Services', path: 'services' },
    { label: 'Alignment & Alloy', path: 'wheel-repair' },
    { label: 'Breakdown', path: 'breakdown' },
    { label: 'Gallery', path: 'gallery' },
    { label: 'About', path: 'about' },
    { label: 'Contact', path: 'contact' },
  ];

  return (
    <div className="relative min-h-screen text-white selection:bg-white selection:text-black font-body">
      <CustomCursor />
      <FluidBackground />
      <AIChat />

      {/* Navigation - Floating Pill Wrapper */}
      <nav className={`fixed left-0 right-0 z-50 transition-all duration-500 flex justify-center ${scrolled ? 'top-6 px-4 md:px-8' : 'top-0 px-0'}`}>
        <div 
          className={`transition-all duration-500 flex items-center justify-between w-full border-white/10 ${
            scrolled 
              ? 'max-w-7xl bg-black/90 backdrop-blur-2xl border py-2.5 px-6 md:px-10 rounded-full shadow-2xl shadow-black/80' 
              : 'max-w-[1600px] bg-transparent border-b-0 py-8 px-8'
          }`}
        >
          
          {/* Brand Logo - Left */}
          <div className="flex items-center gap-3 group cursor-pointer shrink-0" onClick={() => navigate('home')}>
            <div className={`bg-white text-black flex items-center justify-center font-black rounded-sm group-hover:rotate-12 transition-all shadow-lg shadow-white/5 ${scrolled ? 'w-8 h-8 text-base' : 'w-10 h-10 text-xl'}`}>AC</div>
            <span className={`font-heading font-black tracking-tighter uppercase hidden sm:inline-block transition-all ${scrolled ? 'text-lg' : 'text-2xl'}`}>
              AUTOCARE<span className="text-white/30 ml-0.5">PREMIUM</span>
            </span>
          </div>

          {/* Nav Links - Centered */}
          <div className="hidden lg:flex items-center justify-center gap-8 xl:gap-12 flex-1 px-10">
            {navLinks.map((link) => (
              <button 
                key={link.path} 
                onClick={() => navigate(link.path)}
                className={`text-[9px] font-bold tracking-[0.25em] uppercase transition-all hover:text-white relative py-1 ${
                  currentPath === link.path 
                    ? 'text-white' 
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                {link.label}
                {currentPath === link.path && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[1px] bg-white/60"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Action Button - Right */}
          <div className="flex items-center gap-4 shrink-0">
            <button 
              onClick={() => navigate('contact')}
              className={`hidden sm:block bg-white text-black font-black uppercase transition-all rounded-full shadow-xl shadow-white/5 active:scale-95 hover:bg-gray-200 ${
                scrolled ? 'px-6 py-2.5 text-[9px] tracking-[0.2em]' : 'px-8 py-3.5 text-[10px] tracking-[0.25em]'
              }`}
            >
              Book Service
            </button>
            
            <button className={`lg:hidden text-white p-2 transition-all ${scrolled ? 'scale-90' : 'scale-100'}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[51] bg-black flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            {navLinks.map((link) => (
              <button 
                key={link.path} 
                onClick={() => navigate(link.path)} 
                className={`text-3xl font-heading font-black uppercase ${currentPath === link.path ? 'text-white' : 'text-white/30'}`}
              >
                {link.label}
              </button>
            ))}
            <button onClick={() => navigate('contact')} className="mt-8 bg-white text-black px-12 py-5 font-bold uppercase tracking-widest rounded-full">Book Service</button>
            <button onClick={() => setMobileMenuOpen(false)} className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"><X size={32}/></button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="py-20 px-6 border-t border-white/10 bg-black relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-black rounded-sm">AC</div>
              <span className="font-heading font-black tracking-tighter text-xl uppercase">AUTOCARE</span>
            </div>
            <p className="text-white/40 max-w-sm mb-8 leading-relaxed text-sm">
              The premier destination for luxury multi-brand automotive service. Specializing in high-performance maintenance, specialized alloy repair, and precision alignment.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Instagram size={20}/></a>
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Twitter size={20}/></a>
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Facebook size={20}/></a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-[10px] mb-6 uppercase tracking-[0.3em] text-white/60">Connect</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li className="flex items-center gap-3"><MapPin size={16} /> 1222 Garage Way, NY</li>
              <li className="flex items-center gap-3"><Phone size={16} /> +1 (212) 555-0123</li>
              <li className="flex items-center gap-3"><Clock size={16} /> Mon - Sat: 9AM - 8PM</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-[10px] mb-6 uppercase tracking-[0.3em] text-white/60">Newsletter</h4>
            <p className="text-white/40 text-xs mb-4">Join our VIP maintenance list.</p>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 px-4 py-3 text-xs w-full focus:outline-none focus:border-white/20 rounded-l-sm" />
              <button className="bg-white text-black px-4 flex items-center justify-center rounded-r-sm hover:bg-gray-200 transition-all"><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 mt-20">
          <div>© 2025 AutoCare Premium Garage. Excellence in Motion.</div>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
