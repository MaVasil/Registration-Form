import React from 'react';
import { motion } from 'framer-motion';

export default function IntelPanel({ event, onBack }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full overflow-y-auto custom-scrollbar"
    >
      {/* Back Navigation */}
      <button 
        onClick={onBack}
        className="group flex items-center gap-2 text-[#00F2FF] text-xs font-bold tracking-[0.3em] mb-12 hover:text-[#7D7DBE] transition-colors"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span> 
        ABORT MISSION
      </button>

      {/* Header Section */}
      <div className="mb-10">
        <h1 className="text-6xl font-black tracking-tighter mb-4 leading-none" style={{ color: event.color }}>
          {event.title}
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-[#00F2FF] to-transparent mb-6" />
        <p className="text-xl text-[#E6E9FF] font-medium italic opacity-90 border-l-2 border-[#00F2FF]/40 pl-4 leading-relaxed">
          "{event.intel}"
        </p>
      </div>

      {/* Mission Objectives Breakdown */}
      <div className="space-y-8 mb-12">
        <div>
          <h3 className="text-[#7D7DBE] uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Field Objectives</h3>
          <ul className="space-y-5">
            {event.overview.map((item, index) => (
              <motion.li 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                key={index} 
                className="flex gap-4 text-sm text-[#E6E9FF]/80 leading-relaxed"
              >
                <span className="text-[#00F2FF] mt-1 shrink-0">◈</span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Dynamic Highlight Section (SQL, Ethics, or DSA) */}
        <div className="p-6 bg-[#1A1C3D]/40 border border-[#00F2FF]/10 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 text-[8px] tracking-widest text-[#00F2FF]/30 uppercase">System_Intel_V1.0</div>
          <h4 className="text-xs font-bold text-[#00F2FF] mb-3 tracking-widest uppercase">Protocol Details</h4>
          <div className="grid grid-cols-1 gap-3">
            {(event.components || event.scoring || event.metrics || []).map((tag, i) => (
              <div key={i} className="flex items-center gap-3 bg-[#080B1F]/60 p-3 rounded-lg border border-[#00F2FF]/5 hover:border-[#00F2FF]/30 transition-all">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00F2FF]" />
                <span className="text-[11px] uppercase tracking-wider text-[#7D7DBE]">{tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-auto pt-8 border-t border-[#1A1C3D] flex items-center justify-between opacity-50">
        <div className="text-[10px] tracking-widest uppercase">Status: <span className="text-green-400">Online</span></div>
        <div className="text-[10px] tracking-widest uppercase italic font-bold text-[#00F2FF]">VMEDHA 2026</div>
      </div>
    </motion.div>
  );
}
