import { motion, useScroll, useTransform } from 'framer-motion';
import Envelope from './components/Envelope';
import ScatteredElements from './components/ScatteredElements';
import Navigation from './components/Navigation';

function App() {
  const { scrollYProgress } = useScroll();

  // Heading animations
  const headingOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 1]); // Constant 1
  const headingScale = useTransform(scrollYProgress, [0, 0.1], [1, 1]);   // Constant 1

  return (
    <main className="relative min-h-[600vh] bg-[#FFF7EC] selection:bg-pink selection:text-white overflow-x-hidden">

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
          <h1 className="text-4xl md:text-6xl font-mono font-bold text-chocolate mb-4 tracking-tighter uppercase max-w-2xl px-4">
            Virynradar<br />Chongthanadon
          </h1>
          <div className="h-px bg-chocolate/20 w-32 mx-auto mb-4" />
          <p className="font-mono text-chocolate/50 text-sm uppercase tracking-[0.3em]">
            Scroll to deconstruct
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

export default App;
