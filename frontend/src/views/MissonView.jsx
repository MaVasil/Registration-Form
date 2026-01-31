import React, { useState } from 'react';
import { motion } from 'framer-motion';


export default function MissionView({ event, onBack }) {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      {/* LEFT SIDE: Mission Intel */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-[#1A1C3D]/20 backdrop-blur-md border-r border-[#00F2FF]/10"
      >
        <button onClick={onBack} className="text-[#00F2FF] mb-10 hover:tracking-widest transition-all w-fit">
          ← ABORT & RETURN TO HUB
        </button>

        <h1 className="text-6xl font-black mb-4 tracking-tighter" style={{ color: event.color }}>
          {event.title}
        </h1>
        <p className="text-xl text-[#E6E9FF] opacity-80 italic mb-8 border-l-2 border-[#00F2FF] pl-4">
          "{event.intel}"
        </p>

        <div className="space-y-6">
          <h3 className="text-[#7D7DBE] uppercase tracking-[0.3em] text-xs font-bold">Objectives</h3>
          <ul className="space-y-4">
            {event.objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[#E6E9FF]/70">
                <span className="text-[#00F2FF]">◈</span> {obj}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* RIGHT SIDE: The Form */}
      <div className="lg:w-1/2 p-6 md:p-12 flex items-center justify-center bg-[#080B1F]/60">
        <RegistrationForm event={event} onRegisterSuccess={() => setIsSuccess(true)} />
      </div>
    </div>
  );
}