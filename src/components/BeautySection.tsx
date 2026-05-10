import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function BeautySection() {
  const points = [
    "তার চোখে একটা শান্ত মায়া আছে",
    "তার হাসিতে soft innocent vibe আছে",
    "তার মুখে natural elegance আছে",
    "তার look খুব aesthetic এবং calming",
    "তার presence খুব warm এবং beautiful লাগে"
  ];

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-8 h-[1px] bg-rose-bloom/40" />
            <span className="text-[10px] tracking-[0.3em] text-rose-deep font-bold uppercase">
              Aesthetic Presence
            </span>
            <div className="w-8 h-[1px] bg-rose-bloom/40" />
          </motion.div>
          <h2 className="font-serif italic text-4xl md:text-5xl text-rose-deep leading-tight">
            তার সৌন্দর্যের কিছু কথা... 🌷
          </h2>
        </div>

        <div className="bg-white/40 backdrop-blur-md border border-white p-8 md:p-12 rounded-[40px] shadow-sm relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-rose-bloom/5 rounded-full blur-3xl" />
          
          <ul className="space-y-8 relative z-10">
            {points.map((point, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4"
              >
                <span className="text-rose-bloom text-xl mt-1">🌷</span>
                <div>
                  <p className="font-bengali text-xl md:text-2xl text-rose-text italic leading-relaxed">
                    {point}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <p className="font-serif italic text-xl text-rose-deep/60 opacity-80 decoration-rose-bloom/20 underline underline-offset-8">
            "Your smile is a canvas of quiet joy."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
