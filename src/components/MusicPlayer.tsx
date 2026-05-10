import { motion, AnimatePresence } from 'motion/react';
import { Music, Play, Pause, Volume2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface MusicPlayerProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function MusicPlayer({ isPlaying, setIsPlaying }: MusicPlayerProps) {
  const [showControls, setShowControls] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Audio play blocked", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4">
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="glass px-4 py-2 rounded-2xl flex items-center gap-3 shadow-lg border-white/40"
          >
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Now Playing</span>
              <span className="text-xs font-medium text-rose-gold truncate w-24">Dreamy Birthday Melody</span>
            </div>
            <Volume2 size={14} className="text-rose-gold/60" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={togglePlay}
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
        className="relative w-14 h-14 rounded-full bg-white shadow-2xl border-4 border-rose-gold/20 flex items-center justify-center group overflow-hidden"
      >
        {/* Rotating Vinyl Effect */}
        <motion.div
          animate={isPlaying ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
          className="absolute inset-0 bg-gradient-to-tr from-rose-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
        />
        
        {isPlaying ? (
          <Pause size={24} className="text-rose-gold relative z-10" />
        ) : (
          <Play size={24} className="flex pl-1 text-rose-gold relative z-10" />
        )}

        <audio
          ref={audioRef}
          loop
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // Placeholder chill track
        />
      </motion.button>
    </div>
  );
}
