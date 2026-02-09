
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { Service } from '../types';
import { ArrowUpRight, Gauge } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  return (
    <motion.div
      className="group relative h-[450px] w-full overflow-hidden border border-white/5 bg-[#111] cursor-pointer"
      initial="rest"
      whileHover="hover"
      animate="rest"
      onClick={onClick}
    >
      {/* Image Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img 
          src={service.image} 
          alt={service.title} 
          className="h-full w-full object-cover opacity-40 transition-opacity duration-500 group-hover:opacity-70"
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.1 }
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="bg-white/10 backdrop-blur-md px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase text-white/70 border border-white/10">
            {service.category}
          </div>
          <motion.div
            variants={{
              rest: { opacity: 0, scale: 0.8 },
              hover: { opacity: 1, scale: 1 }
            }}
            className="w-10 h-10 bg-white text-black flex items-center justify-center rounded-sm"
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3 text-white/50">
            <Gauge className="w-4 h-4" />
            <span className="text-xs font-bold tracking-widest uppercase">Starts at {service.price}</span>
          </div>
          <h3 className="text-2xl font-black mb-2 text-white font-heading">
            {service.title}
          </h3>
          <p className="text-sm text-gray-400 line-clamp-2 font-light leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {service.description}
          </p>
          
          <button className="w-full py-3 bg-white/5 border border-white/10 text-white text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-white hover:text-black transition-all">
            Explore Service
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
