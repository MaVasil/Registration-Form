import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RegistrationForm({ event, onRegisterSuccess }) {
  const [formData, setFormData] = useState({ 
    name: '', email: '', phone: '', rollNo: '', year: '2', branch: '', password: '' 
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    let errs = {};
    // Name Validation: No numbers allowed
    if (!/^[a-zA-Z\s]+$/.test(formData.name)) errs.name = "Characters only. No numbers allowed.";
    // // Email Validation: Must be CBIT domain [cite: 9]
    // if (!formData.email.endsWith('@cbit.ac.in')) errs.email = "Use official @cbit.ac.in email.";
    // Mobile Validation: 10 digits only
    if (!/^\d{10}$/.test(formData.phone)) errs.phone = "Must be exactly 10 digits.";
  
    // Password: Basic length check
    if (formData.password.length < 6) errs.password = "Security key too short (min 6 chars).";
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      // Optional: delay calling parent success to show local animation
      setTimeout(() => onRegisterSuccess(), 2000);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {!isSubmitted ? (
        <motion.div 
          key="form-ui"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          className="w-full max-w-lg bg-[#1A1C3D]/40 border border-[#00F2FF]/30 p-8 rounded-3xl backdrop-blur-xl relative"
        >
          {/* HUD Brackets  */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00F2FF] rounded-tl-3xl opacity-50" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00F2FF] rounded-br-3xl opacity-50" />

          <h2 className="text-2xl font-black text-center mb-8 tracking-widest text-[#E6E9FF]">
            MISSION <span className="text-[#00F2FF]">ENROLLMENT</span>
          </h2>

          <form onSubmit={handleFinalSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="text-[10px] text-[#7D7DBE] uppercase tracking-widest block mb-1">Full Name</label>
              <input required type="text" 
                className="w-full bg-[#080B1F]/60 border border-[#00F2FF]/20 p-2.5 rounded text-white focus:border-[#00F2FF] outline-none transition-all"
                onChange={(e) => setFormData({...formData, name: e.target.value})} />
              {errors.name && <p className="text-red-400 text-[10px] mt-1 italic">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Phone */}
              <div>
                <label className="text-[10px] text-[#7D7DBE] uppercase tracking-widest block mb-1">Mobile No</label>
                <input required type="text" 
                  className="w-full bg-[#080B1F]/60 border border-[#00F2FF]/20 p-2.5 rounded text-white focus:border-[#00F2FF] outline-none"
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              </div>
              {/* Roll No  */}
              <div>
                <label className="text-[10px] text-[#7D7DBE] uppercase tracking-widest block mb-1">Roll No</label>
                <input required type="text" 
                  className="w-full bg-[#080B1F]/60 border border-[#00F2FF]/20 p-2.5 rounded text-white focus:border-[#00F2FF] outline-none"
                  onChange={(e) => setFormData({...formData, rollNo: e.target.value})} />
              </div>
            </div>
            {(errors.phone || errors.rollNo) && <p className="text-red-400 text-[10px]">{errors.phone || errors.rollNo}</p>}

            {/* Email & Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-[#7D7DBE] uppercase tracking-widest block mb-1">Email</label>
                <input required type="email" placeholder="name@gmail.com"
                  className="w-full bg-[#080B1F]/60 border border-[#00F2FF]/20 p-2.5 rounded text-white focus:border-[#00F2FF] outline-none"
                  onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>
              <div>
                <label className="text-[10px] text-[#7D7DBE] uppercase tracking-widest block mb-1">Pass-Key</label>
                <input required type="password" 
                  className="w-full bg-[#080B1F]/60 border border-[#00F2FF]/20 p-2.5 rounded text-white focus:border-[#00F2FF] outline-none"
                  onChange={(e) => setFormData({...formData, password: e.target.value})} />
              </div>
            </div>
            {errors.email && <p className="text-red-400 text-[10px]">{errors.email}</p>}

            {/* Year & Branch */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-[#7D7DBE] uppercase tracking-widest block mb-1">Year</label>
                <select className="w-full bg-[#080B1F]/60 border border-[#00F2FF]/20 p-2.5 rounded text-white focus:border-[#00F2FF] outline-none"
                  onChange={(e) => setFormData({...formData, year: e.target.value})}>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] text-[#7D7DBE] uppercase tracking-widest block mb-1">Branch</label>
                <input required type="text" placeholder="e.g. CSE"
                  className="w-full bg-[#080B1F]/60 border border-[#00F2FF]/20 p-2.5 rounded text-white focus:border-[#00F2FF] outline-none"
                  onChange={(e) => setFormData({...formData, branch: e.target.value})} />
              </div>
            </div>

            <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#00F2FF] to-[#00D2C8] text-[#080B1F] font-black uppercase tracking-[0.2em] rounded-xl hover:shadow-[0_0_25px_rgba(0,242,255,0.5)] transition-all mt-4 active:scale-95">
              AUTHORIZE ENROLLMENT
            </button>
          </form>
        </motion.div>
      ) : (
        /* SUCCESS VIEW */
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center p-12 bg-[#1A1C3D]/60 border-2 border-[#00F2FF] rounded-3xl backdrop-blur-2xl shadow-[0_0_50px_rgba(0,242,255,0.2)]"
        >
          <div className="text-6xl mb-6">🛰️</div>
          <h2 className="text-3xl font-black text-[#00F2FF] mb-2 tracking-tighter">MISSION AUTHORIZED</h2>
          <p className="text-[#E6E9FF] opacity-70 mb-8 uppercase text-xs tracking-[0.3em]">Coordinates sent to field unit</p>
          <a 
            href={event.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-[#25D366] text-white font-black rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform"
          >
            JOIN WHATSAPP GROUP
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}