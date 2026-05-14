"use client";

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Envelope from '../components/Envelope';
import ScatteredElements from '../components/ScatteredElements';
import Navigation from '../components/Navigation';

export default function App() {
  const { scrollYProgress } = useScroll();

  // Heading animations
  const headingOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 1]); // Constant 1
  const headingScale = useTransform(scrollYProgress, [0, 0.1], [1, 1]);   // Constant 1

  // Typewriter effect state
  const fullText = "Virynradar\nChongthanadon";
  const [typedText, setTypedText] = useState("");
  const [dots, setDots] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    // Name typing with loop
    let i = 0;
    let isWaiting = false;
    let waitTimeout: ReturnType<typeof setTimeout>;

    const typingInterval = setInterval(() => {
      if (isWaiting) return;

      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        isWaiting = true;
        waitTimeout = setTimeout(() => {
          i = 0;
          setTypedText("");
          isWaiting = false;
        }, 5000); // 5 second pause
      }
    }, 100);

    // Waiting dots
    const dotsInterval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? "" : prev + ".");
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearTimeout(waitTimeout);
      clearInterval(dotsInterval);
    };
  }, []);

  return (
    <main className="relative h-[600vh] bg-[#FFF7EC] selection:bg-pink selection:text-white overflow-x-hidden">
      
      {/* Navigation (Hamburger Menu) */}
      <Navigation />
      
      {/* Background Decorations (Chunky Vertical Lines) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(90deg, #6B3C2E 40px, transparent 40px)`,
            backgroundSize: '120px 100%'
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center sticky top-0 overflow-hidden">
        <motion.div 
          className="text-center z-30 pointer-events-none mb-10"
          style={{ opacity: headingOpacity, scale: headingScale }}
        >
          <h1 className="text-4xl md:text-6xl font-mono font-bold text-chocolate mb-4 tracking-tighter uppercase max-w-2xl px-4 min-h-[120px] md:min-h-[160px] flex items-center justify-center">
            <span>
              {typedText.split('\n').map((line, index, arr) => (
                <span key={index}>
                  {line}
                  {index < arr.length - 1 && <br/>}
                </span>
              ))}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                className="inline-block w-[0.4em] h-[0.9em] bg-chocolate ml-2 align-baseline"
              />
            </span>
          </h1>
          <div className="h-px bg-chocolate/20 w-32 mx-auto mb-4" />
          <p className="font-mono text-chocolate/50 text-sm uppercase tracking-[0.3em]">
            Scroll to deconstruct<span className="inline-block w-4 text-left">{dots}</span>
          </p>
        </motion.div>
        
        <div className="relative">
          <Envelope />
        </div>
      </section>

      {/* Animated Content */}
      <ScatteredElements />

      {/* Footer Info */}
      <div className="fixed bottom-6 left-6 font-mono text-[10px] text-chocolate/30 pointer-events-none uppercase tracking-widest z-50">
        [ System.Status: Active ]
      </div>
    </main>
  );
}
