import { motion } from 'motion/react';
import { Star, Sparkles } from 'lucide-react';

export default function MemorySky() {
  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden py-24 px-6 rounded-t-[3rem] md:rounded-t-[5rem] -mt-10 z-20">
      {/* Night Sky Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated Stars */}
        {[...Array(60)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%", 
              opacity: Math.random() * 0.5 + 0.3
            }}
            animate={{
              opacity: [null, 1, 0.3],
              scale: [null, 1.2, 1]
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="absolute bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            style={{ 
              width: Math.random() * 2 + 1 + "px", 
              height: Math.random() * 2 + 1 + "px" 
            }}
          />
        ))}

        {/* Large Moon Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] aspect-square bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-[10%] w-32 h-32 bg-white/5 rounded-full blur-[40px]" />
      </div>

      <div className="relative z-10 text-center space-y-10 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative">
            <Sparkles size={48} className="text-rose-gold/80 animate-pulse" />
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0, 0.5, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute inset-0 bg-rose-gold rounded-full blur-xl"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="space-y-6"
        >
          <h2 className="font-bengali text-3xl md:text-5xl font-semibold leading-tight text-glow">
            “কিছু পরিচয় সময়ের চেয়ে <br />
            অনভুতিতে বেশি সুন্দর হয় 💫”
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-rose-gold/50 to-transparent mx-auto" />
          <p className="font-serif italic text-rose-gold/60 text-lg md:text-xl tracking-wide">
            You are a constellation of beautiful moments.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="flex justify-center gap-1"
        >
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill="currentColor" className="text-rose-gold/40" />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
