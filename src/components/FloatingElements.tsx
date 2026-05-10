import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  scale: number;
  rotate: number;
}

export default function FloatingElements() {
  const [particles, setParticles] = useState<Particle[]>([]);

  const addParticle = (e: MouseEvent | TouchEvent) => {
    let clientX, clientY;
    if (e instanceof MouseEvent) {
      clientX = e.clientX;
      clientY = e.clientY;
    } else {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    }

    const newParticle: Particle = {
      id: Date.now() + Math.random(),
      x: clientX,
      y: clientY,
      scale: Math.random() * 0.5 + 0.5,
      rotate: Math.random() * 360
    };

    setParticles(prev => [...prev.slice(-15), newParticle]);
  };

  useEffect(() => {
    window.addEventListener('mousedown', addParticle);
    window.addEventListener('touchstart', addParticle);
    return () => {
      window.removeEventListener('mousedown', addParticle);
      window.removeEventListener('touchstart', addParticle);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, scale: 0, x: p.x - 10, y: p.y - 10, rotate: p.rotate }}
            animate={{ 
              opacity: 0, 
              scale: p.scale * 2, 
              y: p.y - 150, 
              x: p.x + (Math.random() * 100 - 50),
              rotate: p.rotate + (Math.random() * 90 - 45)
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            onAnimationComplete={() => {
              setParticles(prev => prev.filter(part => part.id !== p.id));
            }}
            className="absolute text-rose-gold/60"
          >
            <Heart size={20} fill="currentColor" />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Persistent subtle floating sakura */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: "-5%" 
          }}
          animate={{
            y: "110%",
            x: (Math.random() * 20 - 10) + (i * 12) + "%",
            rotate: 360
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
            delay: i * 3
          }}
          className="absolute"
        >
           <div className="w-3 h-3 bg-soft-pink rounded-full blur-[2px] opacity-40 shadow-[0_0_8px_rgba(252,228,236,0.8)]" />
        </motion.div>
      ))}
    </div>
  );
}
