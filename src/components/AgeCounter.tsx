import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

export default function AgeCounter() {
  const birthDate = new Date('2013-05-10T00:00:00');
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const now = new Date();
    const difference = now.getTime() - birthDate.getTime();

    const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365));
    const months = Math.floor((difference % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30.4375));
    const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 30.4375)) / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { years, months, days, hours, minutes, seconds };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const counterItems = [
    { label: 'বছর', value: timeLeft.years, subLabel: 'Years' },
    { label: 'মাস', value: timeLeft.months, subLabel: 'Months' },
    { label: 'দিন', value: timeLeft.days, subLabel: 'Days' },
    { label: 'ঘন্টা', value: timeLeft.hours, subLabel: 'Hours' },
    { label: 'মিনিট', value: timeLeft.minutes, subLabel: 'Mins' },
    { label: 'সেকেন্ড', value: timeLeft.seconds, subLabel: 'Secs' },
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-rose-deep text-white p-8 md:p-12 rounded-[40px] shadow-2xl relative overflow-hidden group"
        >
          {/* Subtle Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -mr-32 -mt-32" />
          
          <div className="relative z-10 text-center space-y-10">
            <div className="space-y-2">
              <div className="text-[10px] uppercase tracking-[0.3em] opacity-50 font-bold mb-3">পৃথিবীতে আসার সময়কাল ✨</div>
              <h2 className="font-bengali text-2xl md:text-3xl font-medium tracking-wide opacity-90">
                লজিয়া পৃথিবীতে এসেছে ঠিক এতটা সময় আগে
              </h2>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-6 md:gap-4">
              {counterItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-3xl md:text-4xl font-light tabular-nums leading-none mb-2">
                    {item.value}
                  </span>
                  <div className="flex flex-col text-center">
                    <span className="text-[9px] uppercase opacity-40 font-bold tracking-widest">
                      {item.subLabel}
                    </span>
                    <span className="font-bengali text-[10px] opacity-60">
                      {item.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10 flex flex-wrap justify-center gap-6">
               <p className="text-rose-bloom/60 text-xs tracking-widest uppercase font-medium">
                  Chronicles of a beautiful existence
               </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
