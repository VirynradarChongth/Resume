"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Menu, X, Mail, GraduationCap, Briefcase, Camera, Star } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  // Show menu only after some scroll on mobile
  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      if (latest > 0.15) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    });
  }, [scrollYProgress]);

  const menuItems = [
    {
      id: 'student-id',
      title: 'Student ID',
      icon: <GraduationCap size={18} />,
      content: (
        <div className="bg-blue/10 p-4 rounded-lg border border-blue/20">
          <div className="flex items-center mb-3">
            <div className="w-12 h-16 bg-white/50 rounded flex items-center justify-center mr-3">
              <Star size={20} className="text-gray-300" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-blue uppercase">King Mongkut's Institute of Technology Ladkrabang</div>
              <div className="text-[11px] font-bold text-chocolate leading-tight">Bachelor of Electrical Engineering</div>
            </div>
          </div>
          <div className="text-[9px] text-chocolate/60 italic uppercase tracking-wider">Head of Data Department</div>
        </div>
      )
    },
    {
      id: 'contact',
      title: 'Contact',
      icon: <Mail size={18} />,
      content: (
        <div className="bg-pink/10 p-4 rounded-lg border border-pink/20 space-y-2">
          <p className="text-[11px] font-bold text-chocolate truncate">linkedin.com/in/virynradarchongth</p>
          <p className="text-[11px] font-bold text-chocolate truncate">github.com/VirynradarChongth</p>
          <div className="pt-2 border-t border-pink/10 flex justify-between items-center">
            <span className="text-[10px] space-y-1 text-pink">Tel.</span>
            <a href="mailto:virynradar.cho@gmail.com" className="text-[9px] font-medium text-white bg-pink hover:bg-pink/80 px-2 py-1 rounded-md transition-colors pointer-events-auto shadow-sm">
              Available upon request
            </a>
          </div>
        </div>
      )
    },
    {
      id: 'summary',
      title: 'Summary',
      icon: <Briefcase size={18} />,
      content: (
        <div className="bg-chocolate/5 p-4 rounded-lg border border-chocolate/10">
          <ul className="text-[10px] space-y-1 text-chocolate/80">
            <li>• Electrical System Design</li>
            <li>• Embedded Systems </li>
            <li>• Industrial PLC </li>
            <li>• Solar Energy Teaching Assistant</li>
          </ul>
        </div>
      )
    },
    {
      id: 'moments',
      title: 'Moments',
      icon: <Camera size={18} />,
      content: (
        <div className="bg-gray-100 p-4 rounded-lg border border-gray-200">
          <div className="aspect-square bg-white flex items-center justify-center mb-2">
            <Camera size={24} className="text-gray-300" />
          </div>
          <div className="text-center text-[9px] text-gray-400 uppercase tracking-widest font-bold">Innovation in Action</div>
        </div>
      )
    }
  ];

  return (
    <>
      {/* Hamburger Button (Mobile Only, visible after scroll) */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed top-6 right-6 z-[100] pointer-events-auto md:hidden"
          >
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 bg-white rounded-full realistic-shadow text-chocolate hover:scale-110 active:scale-95 transition-all duration-300 border border-chocolate/5"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-out Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-chocolate/10 backdrop-blur-sm z-[80] pointer-events-auto md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full bg-white z-[90] realistic-shadow p-8 flex flex-col pointer-events-auto md:hidden"
            >
              <div className="mt-12 mb-8">
                <h2 className="text-2xl font-bold text-chocolate uppercase tracking-tighter border-b-2 border-chocolate/10 pb-2">Information</h2>
              </div>

              <div className="flex-1 overflow-y-auto space-y-8 pr-2 custom-scrollbar">
                {menuItems.map((item) => (
                  <div key={item.id} className="space-y-3">
                    <div className="flex items-center text-pink font-bold text-sm tracking-widest uppercase">
                      <span className="mr-2">{item.icon}</span> {item.title}
                    </div>
                    {item.content}
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-chocolate/5 text-[9px] text-chocolate/40 uppercase tracking-widest text-center">
                © 2026 VirynradarChongth
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
