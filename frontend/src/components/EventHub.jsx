import React from 'react';
import { motion } from 'framer-motion';
import { eventsData } from '../data/eventsData';

export default function EventHub({ onSelect }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl font-black mb-16 tracking-[0.2em] text-center drop-shadow-[0_0_15px_rgba(0,242,255,0.4)]"
      >
        VMEDHA MISSION CONTROL
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {Object.entries(eventsData).map(([id, event], index) => (
          <motion.button
            key={id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(id)}
            className="group relative p-10 bg-[#1A1C3D]/40 border-2 border-[#00F2FF]/30 rounded-2xl overflow-hidden"
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-[#00F2FF]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <h2 className="text-2xl font-bold tracking-widest relative z-10">{event.title}</h2>
            <p className="mt-4 text-xs text-[#7D7DBE] tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
              INITIALIZE PROTOCOL →
            </p>

            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00F2FF]/50" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00F2FF]/50" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}