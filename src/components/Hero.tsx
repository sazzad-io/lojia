import { motion } from 'motion/react';
import { Sparkles, ChevronDown, Music } from 'lucide-react';
import { useState, useEffect } from 'react';

function TypingText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span>
      {displayedText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-0.5 h-5 bg-rose-gold ml-1 align-middle"
      />
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 pb-12 px-6 overflow-hidden bg-soft-pink">
      {/* Immersive Background Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-rose-bloom/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-rose-bloom/5 rounded-full blur-[100px]" />
      </div>

      {/* Profile Image Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="relative mb-12"
      >
        <div className="relative max-w-[90vw] md:max-w-md lg:max-w-lg rounded-[40px] md:rounded-[60px] border-[12px] border-white overflow-hidden shadow-2xl z-10 bg-white/50">
          <img
            src="/b82a4f96-486d-46e2-9485-de02e4e0fea3.png"
            alt="Lojia"
            className="w-full h-auto block"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* TikTok Link Button Below Photo */}
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 1.8, duration: 0.8 }}
           className="relative z-20 flex justify-center mt-6"
        >
          <motion.a
            href="https://www.tiktok.com/@alone.tanha2?_r=1&_t=ZS-96EvscZJJOW"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-8 py-3 bg-white text-rose-deep rounded-full border-2 border-rose-bloom/20 shadow-xl group whitespace-nowrap"
          >
            <div className="w-8 h-8 flex items-center justify-center bg-rose-bloom rounded-full">
               <Music size={16} className="text-white" />
            </div>
            <span className="text-base font-semibold tracking-wide font-bengali">Visit Lojia on TikTok</span>
            <div className="w-2 h-2 bg-rose-bloom rounded-full animate-ping" />
          </motion.a>
        </motion.div>
        
        {/* Animated Orbits/Glows */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          className="absolute inset-[-20px] rounded-[50px] md:rounded-[70px] border border-dashed border-rose-bloom/30 pointer-events-none"
        />
      </motion.div>

      {/* Hero Text */}
      <div className="text-center space-y-6 relative z-10 max-w-2xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/60 text-rose-deep text-xs uppercase tracking-widest font-bold mb-4"
        >
          <Sparkles size={14} className="text-rose-bloom" />
          আজকের দিনটা শুধুই তোমার জন্য 🌸
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="font-serif text-3xl md:text-5xl text-rose-deep tracking-tighter"
        >
          Happy Birthday <span className="font-bengali font-bold">লজিয়া</span> ✨
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1.5 }}
          className="bg-white/30 backdrop-blur-lg border border-white/60 p-8 rounded-[40px] shadow-sm font-bengali text-lg text-rose-text leading-relaxed space-y-4"
        >
          <p className="font-serif italic text-2xl text-rose-deep opacity-90 leading-tight mb-4">
            কিছু মানুষ খুব অল্প সময়েই মনকে আলাদা একটা শান্তি দেয়... 💫
          </p>
          <p className="text-sm md:text-base opacity-80">
            তোমাকে হয়তো খুব বেশিদিন ধরে চিনি না,
            তবুও তোমার হাসি, তোমার চোখের শান্ত vibe,
            আর তোমার presence অনেক সুন্দর লাগে।
            আজকের দিনটা তোমার জীবনের সবচেয়ে সুন্দর দিনগুলোর একটা হোক।
          </p>
        </motion.div>

        {/* Typing Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="font-serif text-rose-gold/80 italic text-lg"
        >
          <TypingText text="You are truly special 💖" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="flex flex-col items-center pt-8"
        >
          <div className="w-px h-16 bg-gradient-to-b from-rose-gold/50 to-transparent" />
          <p className="mt-4 text-xs tracking-widest text-slate-400 uppercase font-light">
            Scroll to see your journey
          </p>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-2"
          >
            <ChevronDown size={18} className="text-rose-gold/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
