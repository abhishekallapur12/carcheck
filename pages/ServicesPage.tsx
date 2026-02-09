
import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import { PageType } from '../App';

const ALL_SERVICES = [
  { id: '1', title: 'Periodic Maintenance', category: 'maintenance', price: '$99', image: 'https://pictures.dealer.com/s/southstrandcdjrcllc/1372/a865c3241e6302a251b3b5322dacb0ffx.jpg', description: 'Comprehensive oil change, filter replacements, and a 50-point safety health check.' },
  { id: '2', title: 'Wheel Alignment', category: 'specialized', price: '$75', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop', description: 'Laser-guided precision alignment to fix camber, caster, and toe issues for perfect handling.' },
  { id: '3', title: 'Alloy Wheel Repair', category: 'specialized', price: '$120', image: 'https://media.istockphoto.com/id/1489227274/photo/close-up-on-a-man-sanding-an-alloy-wheel-at-a-car-part-factory.jpg?s=612x612&w=0&k=20&c=Kg1Pfsy1U2urZqvwoewXUFvnKGAa78T_5sDLrgcu8bM=', description: 'Straightening bends and fixing cracks in luxury alloy wheels using specialized machinery.' },
  { id: '4', title: 'Dent & Paint', category: 'repairs', price: '$150', image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?q=80&w=1000&auto=format&fit=crop', description: 'Factory-grade color matching and high-precision dent removal for a seamless body finish.' },
  { id: '5', title: 'Ceramic Coating', category: 'detailing', price: '$499', image: 'https://images.unsplash.com/photo-1599256621730-535171e28e50?q=80&w=1000&auto=format&fit=crop', description: 'Advanced nano-coating providing extreme gloss, water repellency, and long-term protection.' },
  { id: '6', title: 'Car AC Service', category: 'maintenance', price: '$80', image: 'https://images.unsplash.com/photo-1615906659123-549c90b6ec89?q=80&w=1000&auto=format&fit=crop', description: 'Full AC diagnostic, gas recharge, and cabin filter cleaning for optimal cooling performance.' },
  { id: '7', title: 'Battery Replacement', category: 'maintenance', price: '$130', image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1000&auto=format&fit=crop', description: 'On-site battery testing and replacement with high-performance AGM or Lithium units.' },
  { id: '8', title: 'Engine Diagnostics', category: 'maintenance', price: '$60', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000&auto=format&fit=crop', description: 'OBDII scanning and deep computer analysis to identify and clear all fault codes.' },
  { id: '9', title: 'Brake Service', category: 'repairs', price: '$110', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop', description: 'Brake pad replacement, rotor skimming, and fluid flushing for maximum stopping power.' },
  { id: '10', title: 'Doorstep Mechanic', category: 'specialized', price: '$50', image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=1000&auto=format&fit=crop', description: 'Convenient minor repairs and oil changes performed directly at your home or office.' },
  { id: '11', title: 'Interior Cleaning', category: 'detailing', price: '$90', image: 'https://images.unsplash.com/photo-1552933529-e359b2477262?q=80&w=1000&auto=format&fit=crop', description: 'Steam sterilization, leather conditioning, and deep upholstery shampoo for a new-car feel.' },
  { id: '12', title: 'Insurance Assistance', category: 'repairs', price: 'Free', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1000&auto=format&fit=crop', description: 'End-to-end management of insurance claims with direct settlement options for hassle-free repairs.' },
];

const ServicesPage: React.FC<{ onNavigate: (path: PageType) => void }> = ({ onNavigate }) => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <h1 className="text-6xl md:text-9xl font-black font-heading leading-tight mb-6">FULL <br />MENU</h1>
          <p className="max-w-2xl text-white/40 text-lg font-light">From preventative maintenance to structural repairs, we offer the most comprehensive automotive service suite in the industry.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {ALL_SERVICES.map(service => (
            <ServiceCard 
              key={service.id} 
              service={service as any} 
              onClick={() => onNavigate('contact')} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
