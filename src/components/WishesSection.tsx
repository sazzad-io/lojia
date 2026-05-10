import { motion } from 'motion/react';
import { Star, Heart, Moon } from 'lucide-react';

export default function WishesSection() {
  const wishes = [
    {
      text: "তোমার জীবনে সবসময় হাসি থাকুক 🌸",
      en: "May your life always be filled with smiles.",
      icon: <Star className="text-yellow-400" size={24} />
    },
    {
      text: "তুমি সবসময় এভাবেই সুন্দর আর happy থেকো ✨",
      en: "Stay beautiful and happy just as you are.",
      icon: <Heart className="text-rose-light" size={24} />
    },
    {
      text: "May your future shine brighter than the stars 🌙",
      en: "স্বপ্নগুলো সত্যি হোক প্রতিটা মোড়ে মোড়ে।",
      icon: <Moon className="text-indigo-400" size={24} />
    }
  ];

  return (
    <section className="py-32 px-6 bg-light-peach/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-bengali text-4xl md:text-5xl text-slate-900 font-bold"
          >
            আমাদের কিছু ভালোবাসার বার্তা 🎉
          </motion.h2>
          <p className="text-rose-gold/60 text-sm tracking-widest uppercase font-medium">
            Heartfelt wishes for a beautiful soul
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {wishes.map((wish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass p-10 rounded-[2.5rem] flex flex-col items-center text-center space-y-6 relative group border-white/40 shadow-xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-rose-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="p-5 bg-white/50 backdrop-blur-md rounded-3xl border border-white relative z-10 shadow-sm">
                {wish.icon}
              </div>

              <div className="space-y-4 relative z-10">
                <p className="font-bengali text-2xl text-slate-800 font-semibold leading-relaxed">
                  {wish.text}
                </p>
                <div className="w-12 h-px bg-rose-gold/20 mx-auto" />
                <p className="text-slate-400 text-sm font-light italic">
                  {wish.en}
                </p>
              </div>

              {/* Floating micro icons on hover */}
              <motion.div
                className="absolute top-4 left-4"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              >
                <Star size={10} className="text-rose-gold/20" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
