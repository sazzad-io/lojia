/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Play, Pause, Heart, Sparkles, Star, Calendar, Clock, MapPin, MessageCircle, ChevronDown } from 'lucide-react';

// Components
import OpeningScreen from './components/OpeningScreen';
import Hero from './components/Hero';
import AgeCounter from './components/AgeCounter';
import BeautySection from './components/BeautySection';
import WishesSection from './components/WishesSection';
import MemorySky from './components/MemorySky';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';

import confetti from 'canvas-confetti';

export default function App() {
  const [opening, setOpening] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const handleOpeningComplete = () => {
    setOpening(false);
    
    // Magic Confetti Spree from both sides
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ['#f43f5e', '#fb7185', '#fda4af', '#ffffff']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ['#f43f5e', '#fb7185', '#fda4af', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  useEffect(() => {
    // Prevent scrolling while opening animation is active
    if (opening) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [opening]);

  return (
    <div className="relative min-h-screen bg-light-peach selection:bg-rose-gold/20">
      <AnimatePresence>
        {opening && (
          <OpeningScreen key="opening" onComplete={handleOpeningComplete} />
        )}
      </AnimatePresence>

      {!opening && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <FloatingElements />
          
          <main className="relative z-10">
            <Hero />
            <AgeCounter />
            <BeautySection />
            <WishesSection />
            <MemorySky />
            <Footer />
          </main>

          <MusicPlayer isPlaying={musicPlaying} setIsPlaying={setMusicPlaying} />
        </motion.div>
      )}
    </div>
  );
}
