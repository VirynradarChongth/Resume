"use client";

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const Envelope = () => {
  const { scrollYProgress } = useScroll();
  const [isHovered, setIsHovered] = useState(false);

  // Hover state motion value
  const hoverValue = useSpring(0, { stiffness: 300, damping: 20 });
  
  useEffect(() => {
    hoverValue.set(isHovered ? -20 : 0);
  }, [isHovered, hoverValue]);

  // Envelope zoom and movement
  const envelopeScale = useTransform(scrollYProgress, [0, 0.1], [1, 1.2]);
  const envelopeY = useTransform(scrollYProgress, [0, 0.1], [0, 50]); // Reduce movement to keep on screen
  const envelopeOpacity = useTransform(scrollYProgress, [0.1, 0.15], [1, 1]); // Stays visible until elements pass

  // Realistic flap rotation: flips up from the base
  const flapRotateScroll = useTransform(scrollYProgress, [0, 0.08], [0, -180]);
  
  // Combine scroll rotation and hover rotation (whichever is more open/negative)
  const combinedFlapRotate = useTransform(
    [flapRotateScroll, hoverValue],
    ([scroll, hover]) => Math.min(scroll as number, hover as number)
  );

  return (
    <div className="relative">
      <motion.div
        className="relative w-80 h-56 mx-auto mt-10 perspective-1000 z-20 cursor-pointer" // Reduced margin to keep on landing page
        style={{ scale: envelopeScale, y: envelopeY }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* 1. Back Panel */}
        <div className="absolute inset-0 bg-pink rounded-lg shadow-inner border border-chocolate/10 overflow-hidden" />

        {/* 2. Paper Peak */}
        <div className="absolute top-2 left-2 right-2 bottom-2 bg-white/40 rounded-sm" />

        {/* 3. Opening Flap - FIXED AXIS */}
        <motion.div
          className="absolute top-0 left-0 w-full h-[112px] origin-top z-30 pointer-events-none"
          style={{ rotateX: combinedFlapRotate, transformStyle: "preserve-3d" }}
        >
          <div
            className="absolute inset-0"
            style={{ transformOrigin: 'top' }}  // ← add this
          >
            {/* Outer Flap */}
            <div
              className="absolute inset-0 bg-pink border-chocolate/20 shadow-lg"
              style={{
                clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
                backfaceVisibility: 'hidden'
              }}
            />

            {/* Inner Flap */}
            <div
              className="absolute inset-0 bg-[#f8b4b2] border-chocolate/10"
              style={{
                clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
                transform: 'rotateX(180deg)',
                backfaceVisibility: 'hidden'
              }}
            />
          </div>
        </motion.div>

        {/* 4. Side & Bottom Folds */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 320 224" fill="none">
            <path d="M0 0 L160 112 L0 224 Z" fill="#E5A2A0" stroke="#6B3C2E" strokeWidth="0.5" strokeOpacity="0.1" />
            <path d="M320 0 L160 112 L320 224 Z" fill="#E5A2A0" stroke="#6B3C2E" strokeWidth="0.5" strokeOpacity="0.1" />
            <path d="M0 224 L160 112 L320 224 Z" fill="#e89c9a" stroke="#6B3C2E" strokeWidth="0.5" strokeOpacity="0.2" />
          </svg>
        </div>

        <div className="absolute bottom-6 w-full text-center z-10">
          <div className="w-6 h-6 bg-white/30 rounded-full mx-auto border border-white/40" />
        </div>
      </motion.div>
    </div>
  );
};

export default Envelope;
