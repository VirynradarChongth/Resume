"use client";

import { motion, MotionStyle } from 'framer-motion';
import { ReactNode } from 'react';

interface LetterProps {
  title: string;
  children: ReactNode;
  icon: ReactNode;
  style: MotionStyle;
  variant?: 'lined' | 'blueprint' | 'graph';
}

const Letter = ({ title, children, icon, style, variant = 'lined' }: LetterProps) => {
  const paperClass = {
    lined: 'lined-paper',
    blueprint: 'blueprint-paper',
    graph: 'graph-paper'
  }[variant];

  return (
    <motion.div
      className="absolute pointer-events-auto"
      style={style}
    >
      <div
        className={`w-[480px] min-h-[600px] realistic-shadow p-10 ${paperClass}`}
      >
        <h2 className="font-bold border-b-2 border-chocolate/10 mb-6 flex items-center text-lg uppercase tracking-tight">
          <span className={`mr-2 ${variant === 'blueprint' ? 'text-blue-300' : 'text-pink'}`}>{icon}</span> {title}
        </h2>
        <div className="text-sm leading-8 font-medium">
          {children}
        </div>
      </div>
    </motion.div>
  );
};

export default Letter;
