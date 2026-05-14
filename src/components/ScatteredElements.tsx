"use client";

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, GraduationCap, Briefcase, User, Star, Camera, Code } from 'lucide-react';
import Letter from './Letter';

const ScatteredElements = () => {
  const { scrollYProgress } = useScroll();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isFixed, setIsFixed] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Track scroll milestones
  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setIsFixed(latest > 0.1);
    });
  }, [scrollYProgress]);

  // Unified Scaling & Z-Index
  const getScale = (index: number, scrollScale: any) => {
    if (hoveredIndex === index) return 1.1;
    return scrollScale;
  };

  const getZIndex = (index: number, baseZ: number) => {
    return hoveredIndex === index ? 100 : baseZ;
  };

  // Calculate dynamic offsets so elements don't overlap the letter (letter is ~480px wide)
  // We clamp the minimum distance to 420px to ensure zero overlap.
  const leftOffset = Math.min(-(windowWidth / 2) + 140, -400);
  const rightOffset = Math.min((windowWidth / 2) - 180, 380);

  // --- Side Elements ---

  const polaroidStyles = {
    x: useTransform(scrollYProgress, [0.02, 0.1], [0, leftOffset]),
    y: useTransform(scrollYProgress, [0.02, 0.1], [100, -320]),
    rotate: useTransform(scrollYProgress, [0.02, 0.1], [0, -15]),
    opacity: useTransform(scrollYProgress, latest => latest > 0.01 ? 1 : 0), // ABSOLUTE BINARY
    scale: getScale(10, useTransform(scrollYProgress, [0.02, 0.08], [0, 1])),
    zIndex: getZIndex(10, 30),
  };

  const idCardStyles = {
    x: useTransform(scrollYProgress, [0.04, 0.1], [0, leftOffset]),
    y: useTransform(scrollYProgress, [0.04, 0.1], [100, -20]),
    rotate: useTransform(scrollYProgress, [0.04, 0.1], [0, -5]),
    opacity: useTransform(scrollYProgress, latest => latest > 0.03 ? 1 : 0), // ABSOLUTE BINARY
    scale: getScale(11, useTransform(scrollYProgress, [0.04, 0.1], [0, 1])),
    zIndex: getZIndex(11, 30),
  };

  const contactStyles = {
    x: useTransform(scrollYProgress, [0.06, 0.1], [0, leftOffset]),
    y: useTransform(scrollYProgress, [0.06, 0.1], [100, 240]),
    rotate: useTransform(scrollYProgress, [0.06, 0.1], [0, 5]),
    opacity: useTransform(scrollYProgress, latest => latest > 0.05 ? 1 : 0), // ABSOLUTE BINARY
    scale: getScale(12, useTransform(scrollYProgress, [0.06, 0.1], [0, 1])),
    zIndex: getZIndex(12, 30),
  };

  const postcardStyles = {
    x: useTransform(scrollYProgress, [0.11, 0.2], [0, rightOffset]),
    y: useTransform(scrollYProgress, [0.11, 0.2], [100, -150]),
    rotate: useTransform(scrollYProgress, [0.11, 0.2], [0, -3]),
    opacity: useTransform(scrollYProgress, latest => latest > 0.1 ? 1 : 0), // ABSOLUTE BINARY
    scale: getScale(13, useTransform(scrollYProgress, [0.11, 0.2], [0, 1])),
    zIndex: getZIndex(13, 30),
  };

  const mobileScaleFactor = windowWidth < 768 ? 0.85 : 1;
  const letterHoverScale = 1.05 * mobileScaleFactor;

  // --- Letters (End Credit Stream - ABSOLUTE BINARY OPACITY) ---

  const letter1Styles = {
    y: useTransform(scrollYProgress, [0.25, 0.4], [600, -140]),
    opacity: useTransform(scrollYProgress, latest => latest > 0.24 ? 1 : 0),
    rotate: useTransform(scrollYProgress, [0.25, 0.4], [0, 2]),
    scale: hoveredIndex === 1 ? letterHoverScale : mobileScaleFactor,
    zIndex: getZIndex(1, 41),
    pointerEvents: (isFixed ? 'auto' : 'none') as any,
  };

  const letter2Styles = {
    y: useTransform(scrollYProgress, [0.4, 0.55], [600, -80]),
    opacity: useTransform(scrollYProgress, latest => latest > 0.39 ? 1 : 0),
    rotate: useTransform(scrollYProgress, [0.4, 0.55], [0, -2]),
    scale: hoveredIndex === 2 ? letterHoverScale : mobileScaleFactor,
    zIndex: getZIndex(2, 42),
    pointerEvents: (isFixed ? 'auto' : 'none') as any,
  };

  const letter3Styles = {
    y: useTransform(scrollYProgress, [0.55, 0.7], [600, -20]),
    opacity: useTransform(scrollYProgress, latest => latest > 0.54 ? 1 : 0),
    rotate: useTransform(scrollYProgress, [0.55, 0.7], [0, 1]),
    scale: hoveredIndex === 3 ? letterHoverScale : mobileScaleFactor,
    zIndex: getZIndex(3, 43),
    pointerEvents: (isFixed ? 'auto' : 'none') as any,
  };

  const letter4Styles = {
    y: useTransform(scrollYProgress, [0.7, 0.85], [600, 40]),
    opacity: useTransform(scrollYProgress, latest => latest > 0.69 ? 1 : 0),
    rotate: useTransform(scrollYProgress, [0.7, 0.85], [0, -1]),
    scale: hoveredIndex === 4 ? letterHoverScale : mobileScaleFactor,
    zIndex: getZIndex(4, 44),
    pointerEvents: (isFixed ? 'auto' : 'none') as any,
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-40">

      {/* Side Elements */}
      <div className="hidden md:block">
        <motion.div className="absolute pointer-events-auto" style={polaroidStyles} onMouseEnter={() => isFixed && setHoveredIndex(10)} onMouseLeave={() => setHoveredIndex(null)}>
          <div className="polaroid realistic-shadow">
            <div className="w-32 h-32 bg-gray-200 flex items-center justify-center overflow-hidden">
              <Camera size={24} className="text-gray-400" />
            </div>
            <div className="mt-2 text-center font-mono text-[10px] text-gray-600 uppercase tracking-tighter">Moments</div>
          </div>
        </motion.div>

        <motion.div className="absolute pointer-events-auto" style={idCardStyles} onMouseEnter={() => isFixed && setHoveredIndex(11)} onMouseLeave={() => setHoveredIndex(null)}>
          <div className="w-64 h-40 bg-blue/40 realistic-shadow rounded-xl overflow-hidden border border-blue/50 backdrop-blur-sm">
            <div className="bg-blue h-8 flex items-center px-4 justify-between">
              <span className="text-white font-bold text-[10px]">STUDENT ID</span>
              <GraduationCap size={14} className="text-white" />
            </div>
            <div className="p-3 flex">
              <div className="w-16 h-20 bg-white/80 rounded border border-gray-200 mr-3 flex items-center justify-center shadow-inner">
                <Star size={16} className="text-gray-300" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="text-[8px] text-gray-500 uppercase font-bold tracking-tight">University</div>
                <div className="text-[10px] font-bold text-chocolate leading-tight">King Mongkut's Institute of Technology Ladkrabang</div>
                <div className="text-[8px] text-gray-500 uppercase font-bold mt-2 tracking-tight">Degree</div>
                <div className="text-[10px] text-chocolate leading-tight">B.Eng. Electrical Engineering</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div className="absolute pointer-events-auto" style={contactStyles} onMouseEnter={() => isFixed && setHoveredIndex(12)} onMouseLeave={() => setHoveredIndex(null)}>
          <div className="w-64 h-40 bg-pink/50 realistic-shadow p-4 backdrop-blur-md border-t-4 border-pink">
            <h2 className="font-bold text-[10px] mb-3 flex items-center uppercase tracking-widest text-chocolate/80">
              <Mail size={12} className="mr-1" /> CONTACT
            </h2>
            <div className="space-y-1 text-[10px] font-medium">
              <a href="https://linkedin.com/in/virynradarchongth" target="_blank" rel="noopener noreferrer" className="hover:underline block truncate text-chocolate pointer-events-auto">linkedin.com/in/virynradarchongth</a>
              <a href="https://github.com/VirynradarChongth" target="_blank" rel="noopener noreferrer" className="hover:underline block truncate text-chocolate pointer-events-auto">github.com/VirynradarChongth</a>
              <div className="mt-3 flex items-center justify-between border-t border-chocolate/10 pt-2">
                <span className="text-chocolate/60">Tel.</span>
                <a href="mailto:virynradar.cho@gmail.com" className="bg-pink text-white text-[9px] font-medium px-2 py-1 rounded-md hover:bg-pink/80 transition-colors pointer-events-auto shadow-sm">
                  Available upon request
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div className="absolute pointer-events-auto" style={postcardStyles} onMouseEnter={() => isFixed && setHoveredIndex(13)} onMouseLeave={() => setHoveredIndex(null)}>
          <div className="w-80 h-56 bg-[#fcfcfc] realistic-shadow flex p-4 border border-gray-100 relative">
            <div className="w-1/2 border-r border-gray-200 pr-4">
              <h2 className="font-bold text-[10px] uppercase tracking-widest text-pink mb-4 flex items-center">
                <Briefcase size={12} className="mr-1" /> Summary
              </h2>
              <p className="text-[8px] leading-relaxed text-chocolate/70 font-bold uppercase space-y-1">
                • Electrical System Design<br />
                • Embedded Systems<br />
                • Industrial PLC<br />
                • Solar Energy TA<br />
                • Induction Motor R&D
              </p>
            </div>
            <div className="w-1/2 pl-4 relative">
              <a href="mailto:virynradar.cho@gmail.com" className="absolute top-0 right-0 w-10 h-12 border border-pink/30 flex items-center justify-center text-[6px] text-pink/40 text-center leading-tight hover:bg-pink/5 transition-colors cursor-pointer text-pink pointer-events-auto">
                CLICK<br />STAMP
              </a>
              <div className="mt-16 space-y-2 opacity-50">
                <div className="h-px bg-chocolate w-full" />
                <div className="h-px bg-chocolate w-full" />
                <div className="h-px bg-chocolate w-full" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Letters Stream */}
      <motion.div className="absolute pointer-events-auto" style={letter1Styles} onMouseEnter={() => isFixed && setHoveredIndex(1)} onMouseLeave={() => setHoveredIndex(null)}>
        <Letter title="About Me" icon={<User size={20} />} style={{ position: 'relative' }} variant="lined">
          I’m an Electrical Engineering student at the King Mongkut’s Institute of Technology Ladkrabang focusing on Embedded Systems and Power Electronics. I've completed industry training in Model-Based Development and industrial automation.<br /><br />
          Beyond technical skills, I bring strong English communication and hands-on leadership experience as head of data and register department and International Student Ambassador, where I've worked with multicultural teams on innovative engineering projects.
        </Letter>
      </motion.div>

      <motion.div className="absolute pointer-events-auto" style={letter2Styles} onMouseEnter={() => isFixed && setHoveredIndex(2)} onMouseLeave={() => setHoveredIndex(null)}>
        <Letter title="Experience & Projects" icon={<Briefcase size={20} />} style={{ position: 'relative' }} variant="graph">
          <div className="space-y-3 text-chocolate/80">
            <div>
              <div className="flex justify-between items-start border-b border-chocolate/10 pb-0.5 mb-0.5">
                <h3 className="font-bold text-[10px] uppercase">Electrical System Design Project</h3>
                <span className="text-[9px] text-pink font-bold">2025</span>
              </div>
              <p className="text-[9px] leading-tight">Developed the electrical and lighting systems for a 6-story office building, utilizing AutoCAD for technical drafting and DIALux evo for 3D simulations. I created comprehensive load schedules and Single Line Diagrams to ensure reliable power distribution and efficiency.</p>
            </div>
            <div>
              <div className="flex justify-between items-start border-b border-chocolate/10 pb-0.5 mb-0.5">
                <h3 className="font-bold text-[10px] uppercase">Trained on Basic PLC</h3>
                <span className="text-[9px] text-pink font-bold">2025</span>
              </div>
              <p className="text-[9px] leading-tight">Complete training in fundamental PLC programming and practical GX-Works 3 application. Developed skills in creating control programs, simulating automation sequences, and utilizing professional-grade software tools for industrial control system design and implementation.</p>
            </div>
            <div>
              <div className="flex justify-between items-start border-b border-chocolate/10 pb-0.5 mb-0.5">
                <h3 className="font-bold text-[10px] uppercase">Trained on Intro to Embedded Systems</h3>
                <span className="text-[9px] text-pink font-bold">2025</span>
              </div>
              <p className="text-[9px] leading-tight">Working on controlling brushless DC motor using STEO microcontroller. Got hands-on experience implementing real-time speed and torque regulation using PWM signals and Hall Effect sensor feedback in STM32CubeIDE.</p>
            </div>
            <div>
              <div className="flex justify-between items-start border-b border-chocolate/10 pb-0.5 mb-0.5">
                <h3 className="font-bold text-[10px] uppercase">Academic Experience in Power Electronics</h3>
                <span className="text-[9px] text-pink font-bold">2024-2025</span>
              </div>
              <p className="text-[9px] leading-tight">Teaching assistant in Solar Electric Energy workshop for K-Engineering World Tour & Workshop. Providing instructional support and technical assistance to participants learning about photovoltaic systems, solar energy principles, and renewable energy applications.</p>
            </div>
            <div>
              <div className="flex justify-between items-start border-b border-chocolate/10 pb-0.5 mb-0.5">
                <h3 className="font-bold text-[10px] uppercase">Motor Design and Development</h3>
                <span className="text-[9px] text-pink font-bold">2024</span>
              </div>
              <p className="text-[9px] leading-tight">Gained hands-on experience in three-phase induction motor construction, including stator winding design (single-layer, full-pitch), coil installation, insulation, soldering, basic motor operation testing to verify the performance.</p>
            </div>
          </div>
        </Letter>
      </motion.div>

      <motion.div className="absolute pointer-events-auto" style={letter3Styles} onMouseEnter={() => isFixed && setHoveredIndex(3)} onMouseLeave={() => setHoveredIndex(null)}>
        <Letter title="Extracurricular" icon={<Star size={20} />} style={{ position: 'relative' }} variant="lined">
          <div className="space-y-6 text-chocolate/80">
            <div>
              <div className="flex justify-between items-start border-b border-chocolate/10 pb-1 mb-1">
                <h3 className="font-bold text-xs uppercase">Head of data department</h3>
                <span className="text-[10px] text-pink font-bold">2023-2025</span>
              </div>
              <p className="text-[10px] leading-tight">Managed student records for 300 students using advanced Excel functions and administrative coordination, while serving as the main point of contact between students and the Electrical Engineering Department.</p>
            </div>
            <div>
              <div className="flex justify-between items-start border-b border-chocolate/10 pb-1 mb-1">
                <h3 className="font-bold text-xs uppercase">International cultural ambassador</h3>
                <span className="text-[10px] text-pink font-bold">2023-2025</span>
              </div>
              <p className="text-[10px] leading-tight">Guided international exchange students on cultural orientation trip to iconic Bangkok landmarks, providing insights into Thai history, customs, and urban life. Coordinated group activities and city tours, adapting plans to accommodate diverse interests and ensuring engaging cutural experiences.</p>
            </div>
          </div>
        </Letter>
      </motion.div>

      <motion.div className="absolute pointer-events-auto" style={letter4Styles} onMouseEnter={() => isFixed && setHoveredIndex(4)} onMouseLeave={() => setHoveredIndex(null)}>
        <Letter title="Technical Skills" icon={<Code size={20} />} style={{ position: 'relative' }} variant="lined">
          <div className="space-y-6 text-chocolate/80">
            <div className="border-b border-chocolate/10 pb-2">
              <h3 className="font-bold text-pink text-xs uppercase tracking-widest mb-2">Power Electronics & Energy</h3>
              <ul className="text-[11px] leading-5 space-y-1">
                <li>• MATLAB/Simulink, PLECS, Model-Based Development</li>
                <li>• Building Energy Code (BEC), Lighting Design (DiaLux)</li>
              </ul>
            </div>
            <div className="border-b border-chocolate/10 pb-2">
              <h3 className="font-bold text-pink text-xs uppercase tracking-widest mb-2">Prototyping & Digital Fabrication</h3>
              <ul className="text-[11px] leading-5 space-y-1">
                <li>• AutoCAD (2D/3D), PCB Design</li>
                <li>• 3D Printing (Slicing, G-code optimization)</li>
              </ul>
            </div>
            <div className="border-b border-chocolate/10 pb-2">
              <h3 className="font-bold text-pink text-xs uppercase tracking-widest mb-2">Embedded Systems & Automation</h3>
              <ul className="text-[11px] leading-5 space-y-1">
                <li>• Brushless DC Motor Control, STM32/Arduino</li>
                <li>• STM32CubeIDE, C/C++, PLC (Mitsubishi)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-pink text-xs uppercase tracking-widest mb-2">Programming & Tools</h3>
              <ul className="text-[11px] leading-5 space-y-1">
                <li>• Python (Data Analysis, Automation & Scripting)</li>
                <li>• Expert Excel for Data Analysis, Technical Reporting</li>
              </ul>
            </div>
          </div>
        </Letter>
      </motion.div>

    </div>
  );
};

export default ScatteredElements;
