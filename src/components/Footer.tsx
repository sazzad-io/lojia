import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <section className="px-6 pb-20 pt-20 relative overflow-hidden bg-gradient-to-t from-rose-bloom/10 to-transparent">
      <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="w-16 h-16 rounded-full border border-rose-bloom flex items-center justify-center text-rose-bloom text-2xl font-serif">L</div>
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.1, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-rose-bloom rounded-full blur-2xl"
            />
          </div>
        </motion.div>

        <div className="space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif italic text-4xl md:text-6xl font-bold text-rose-deep leading-tight"
          >
            Happy Birthday Again, <br />
            <span className="font-bengali text-rose-bloom">লজিয়া</span> 💖
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-bengali text-xl md:text-2xl text-rose-text leading-relaxed max-w-2xl mx-auto"
          >
            <p className="font-serif italic text-rose-deep mb-4">"May your path always be lit by the stars."</p>
            <p>
              তোমার প্রতিটা দিন সুন্দর হোক,
              তোমার হাসি কখনো মলিন না হোক,
              আর তোমার জীবনে সবসময় শান্তি আর happiness থাকুক ✨
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="pt-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-rose-bloom/10"
        >
          <div className="text-left">
            <p className="text-rose-deep font-serif text-lg italic">তোমার প্রতিটা দিন সুন্দর হোক ✨</p>
            <p className="text-rose-text/60 text-[10px] uppercase tracking-[0.2em] mt-1">Made with special feelings for Lojia 🌸</p>
          </div>
          <p className="text-[10px] text-rose-text/40 uppercase tracking-[0.5em] font-medium">
            &copy; 2026 Celebration Portal
          </p>
        </motion.div>
      </div>
    </section>
  );
}
