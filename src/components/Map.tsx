import { motion } from 'motion/react';
import { mapData } from '../data';

export default function Map() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-20">
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 tracking-tight">ACADEMY MAP</h2>
        <div className="w-20 h-[1px] bg-white/30" />
      </motion.div>

      <div className="space-y-12">
        {mapData.map((floor, index) => (
          <motion.div 
            key={floor.floor}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex flex-col md:flex-row gap-8 md:gap-16 group"
          >
            <div className="w-full md:w-1/4 shrink-0">
              <h3 className="text-3xl font-serif font-bold text-white/80 group-hover:text-white transition-colors">{floor.floor}</h3>
              <div className="h-[1px] w-full bg-white/10 mt-4 md:hidden" />
            </div>
            
            <div className="w-full md:w-3/4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-l-0 md:border-l border-white/10 md:pl-16">
              {floor.locations.map((loc) => (
                <div key={loc.name} className="relative">
                  <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-white/30 rounded-full inline-block" />
                    {loc.name}
                  </h4>
                  <p className="text-sm text-white/50 font-light leading-relaxed pl-3.5">
                    {loc.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
