import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

interface OpeningScreenProps {
  onComplete: () => void;
}

export default function OpeningScreen({ onComplete }: OpeningScreenProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 3000);
    const timer2 = setTimeout(() => setStep(2), 6000);
    const timer3 = setTimeout(() => onComplete(), 9000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.1 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fff8f6] text-center px-6 overflow-hidden"
    >
      {/* Cinematic Warm Glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute w-[150%] aspect-square bg-radial-gradient from-rose-200/40 to-transparent blur-3xl"
      />

      {/* Background Particles (Magic Sparkles) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-rose-400"
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%", 
              scale: Math.random() * 0.3 + 0.1,
              opacity: 0
            }}
            animate={{
              y: [null, "-10%"],
              opacity: [0, 0.8, 0],
              scale: [null, 1.2, 0.5]
            }}
            transition={{
              duration: Math.random() * 4 + 4,
              repeat: Infinity,
              delay: Math.random() * 4
            }}
            style={{ 
              width: "12px", 
              height: "12px",
              filter: "blur(2px)"
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="text1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1.5 }}
            className="space-y-4"
          >
            <h2 className="font-bengali text-2xl md:text-3xl text-rose-gold font-medium leading-relaxed">
              আজকের দিনটা শুধুই একজন বিশেষ মানুষের জন্য 🌸
            </h2>
            <div className="flex justify-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                💖
              </motion.div>
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="text2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.5, type: 'spring' }}
            className="space-y-6"
          >
            <h1 className="font-serif text-4xl md:text-6xl text-rose-gold tracking-tighter">
              Happy Birthday <br />
              <span className="font-bengali text-5xl md:text-7xl font-bold italic">লজিয়া</span> 🎂✨
            </h1>
            <p className="text-slate-400 font-light tracking-widest text-sm uppercase">
              The world is brighter with you
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
