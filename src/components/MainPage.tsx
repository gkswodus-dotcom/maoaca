import { motion } from 'motion/react';
import World from './World';
import Characters from './Characters';
import Map from './Map';

export default function MainPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-grid-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black pointer-events-none" />
        <motion.img 
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="https://d7a.uk/16/로고.png" 
          alt="Lumeria Academy" 
          className="w-[300px] md:w-[500px] object-contain z-10 grayscale"
        />
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 flex flex-col items-center gap-2 opacity-50"
        >
          <span className="text-xs tracking-[0.3em] uppercase">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* Content Sections */}
      <div className="max-w-6xl mx-auto px-6 py-24 space-y-40">
        <World />
        <Characters />
        <Map />
      </div>
    </div>
  );
}
