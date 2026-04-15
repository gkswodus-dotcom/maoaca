import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { characters } from '../data';

export default function Characters() {
  const [selectedChar, setSelectedChar] = useState<any>(null);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const renderCard = (char: any) => (
    <motion.div
      key={char.name}
      whileHover={{ y: -10 }}
      onClick={() => setSelectedChar(char)}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-white/5 rounded-lg">
        <img 
          src={char.image} 
          alt={char.name} 
          className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 border border-white/10 rounded-lg group-hover:border-white/40 transition-colors duration-500" />
      </div>
      <h4 className="text-lg font-bold tracking-wide">{char.name}</h4>
      <p className="text-xs text-white/50 mt-1">{char.role}</p>
    </motion.div>
  );

  return (
    <section className="relative">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-20">
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 tracking-tight">CHARACTERS</h2>
        <div className="w-20 h-[1px] bg-white/30" />
      </motion.div>

      <div className="space-y-24">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h3 className="text-xl font-serif italic text-white/40 mb-8">The Demon Lord</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {characters.demon.map(renderCard)}
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h3 className="text-xl font-serif italic text-white/40 mb-8">Faculty</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {characters.professors.map(renderCard)}
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h3 className="text-xl font-serif italic text-white/40 mb-8">Students</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {characters.students.map(renderCard)}
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedChar && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedChar(null)}
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-[#0a0a0a] border border-white/10 w-full max-w-5xl flex flex-col md:flex-row overflow-hidden rounded-2xl shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-full md:w-2/5 aspect-[3/4] md:aspect-auto md:h-[600px] relative">
                <img src={selectedChar.image} alt={selectedChar.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent md:bg-gradient-to-r" />
              </div>
              
              <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center relative">
                <button onClick={() => setSelectedChar(null)} className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors">
                  ✕
                </button>
                
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-2">{selectedChar.name}</h2>
                <p className="text-white/50 tracking-widest uppercase text-sm mb-8">{selectedChar.role}</p>
                
                <p className="text-white/80 leading-relaxed font-light mb-10 text-lg">
                  {selectedChar.description}
                </p>
                
                <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
                  <div>
                    <h4 className="text-xs text-white/40 uppercase tracking-widest mb-3">Personality</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedChar.traits.map((t: string) => (
                        <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs text-white/40 uppercase tracking-widest mb-3">Profile</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-white/50 inline-block w-24">MBTI</span> {selectedChar.mbti}</p>
                      <p><span className="text-white/50 inline-block w-24">Enneagram</span> {selectedChar.enneagram}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
