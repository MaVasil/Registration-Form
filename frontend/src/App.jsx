// // 

// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { eventsData } from './data/eventsData';
// import EventHub from './components/EventHub';
// import IntelPanel from './components/IntelPanel';
// import RegistrationForm from './components/RegistrationForm';

// export default function App() {
//   // activeRoute stores the event ID (e.g., 'cipherville') or null for the Hub
//   const [activeRoute, setActiveRoute] = useState(null);

//   return (
//     <div className="min-h-screen bg-[#080B1F] text-[#E6E9FF] font-['Outfit'] relative overflow-hidden">
      
//       {/* GLOBAL COSMIC BACKGROUND [cite: 45, 46, 49] */}
//       <div className="absolute inset-0 bg-gradient-to-b from-[#080B1F] via-[#1A1C3D] to-[#080B1F] pointer-events-none" />
//       <div 
//         className="absolute inset-0 opacity-10 pointer-events-none" 
//         style={{ 
//           backgroundImage: `radial-gradient(#00F2FF 0.8px, transparent 0.8px)`, 
//           backgroundSize: '50px 50px' 
//         }} 
//       />

//       <AnimatePresence mode="wait">
//         {!activeRoute ? (
//           /* VIEW 1: EVENT SELECTION HUB */
//           <motion.div
//             key="hub"
//             initial={{ opacity: 0, filter: "blur(10px)" }}
//             animate={{ opacity: 1, filter: "blur(0px)" }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.5 }}
//           >
//             <EventHub onSelect={setActiveRoute} />
//           </motion.div>
//         ) : (
//           /* VIEW 2: DYNAMIC EVENT PAGE (Routing based on selection) */
//           <motion.div
//             key="mission"
//             initial={{ opacity: 0, x: 100 }}
//             animate={{ opacity: 1, x: 0 }}
//             exit={{ opacity: 0, x: -100 }}
//             transition={{ type: "spring", damping: 25, stiffness: 120 }}
//             className="flex flex-col lg:flex-row min-h-screen relative z-10"
//           >
//             {/* LEFT: MISSION INTEL PANEL */}
//             <div className="lg:w-1/2 p-8 md:p-16 border-r border-[#00F2FF]/10 bg-[#1A1C3D]/20 backdrop-blur-md overflow-y-auto">
//               <IntelPanel 
//                 event={eventsData[activeRoute]} 
//                 onBack={() => setActiveRoute(null)} 
//               />
//             </div>

//             {/* RIGHT: SECURE REGISTRATION FORM */}
//             <div className="lg:w-1/2 p-6 md:p-12 flex items-center justify-center bg-[#080B1F]/40 overflow-y-auto">
//               <RegistrationForm 
//                 event={eventsData[activeRoute]} 
//               />
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { eventsData } from './data/eventsData';
import EventHub from './components/EventHub';
import IntelPanel from './components/IntelPanel';
import RegistrationForm from './components/RegistrationForm'; // Ensure this path is correct

export default function App() {
  const [activeRoute, setActiveRoute] = useState(null);

  // Background Mesh Style [cite: 46, 49]
  const meshStyle = {
    backgroundImage: `radial-gradient(#00F2FF 0.8px, transparent 0.8px)`,
    backgroundSize: '50px 50px',
  };

  return (
    // Midnight Indigo Background [cite: 46]
    <div className="min-h-screen bg-[#080B1F] text-[#E6E9FF] font-['Outfit'] relative">
      
      {/* FIXED BACKGROUND: Prevents glitching during transitions */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#080B1F] via-[#1A1C3D] to-[#080B1F] pointer-events-none" />
      <div className="fixed inset-0 opacity-10 pointer-events-none" style={meshStyle} />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {!activeRoute ? (
            /* VIEW 1: EVENT SELECTION HUB */
            <motion.div
              key="hub"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              transition={{ duration: 0.4 }}
            >
              <EventHub onSelect={setActiveRoute} />
            </motion.div>
          ) : (
            /* VIEW 2: DYNAMIC EVENT PAGE */
            <motion.div
              key="mission"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className="flex flex-col lg:flex-row min-h-screen"
            >
              {/* LEFT: MISSION INTEL PANEL - Details from PDF [cite: 1-44] */}
              <div className="lg:w-1/2 p-8 md:p-16 border-r border-[#00F2FF]/10 bg-[#1A1C3D]/20 backdrop-blur-md overflow-y-auto">
                <IntelPanel 
                  event={eventsData[activeRoute]} 
                  onBack={() => setActiveRoute(null)} 
                />
              </div>

              {/* RIGHT: SECURE REGISTRATION FORM */}
              <div className="lg:w-1/2 p-6 md:p-12 flex items-center justify-center bg-[#080B1F]/40 overflow-y-auto">
                <RegistrationForm 
                  event={eventsData[activeRoute]} 
                  onRegisterSuccess={() => console.log("Success")}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}