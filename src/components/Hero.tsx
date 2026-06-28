import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-20 pb-32 flex flex-col items-center justify-center text-center min-h-[80vh]">
      
      {/* Floating Particles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          className="absolute top-20 left-[10%] text-4xl opacity-20 dark:opacity-40"
          animate={{ y: [0, -30, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >📐</motion.div>
        <motion.div 
          className="absolute bottom-40 left-[20%] text-5xl opacity-20 dark:opacity-40"
          animate={{ y: [0, 40, 0], rotate: [0, -20, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >🧬</motion.div>
        <motion.div 
          className="absolute top-40 right-[15%] text-5xl opacity-20 dark:opacity-40"
          animate={{ y: [0, -40, 0], rotate: [0, 15, -15, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >⚛️</motion.div>
        <motion.div 
          className="absolute bottom-20 right-[10%] text-4xl opacity-20 dark:opacity-40"
          animate={{ y: [0, 25, 0], rotate: [0, -10, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >🧪</motion.div>
      </div>

      <div className="relative z-10 space-y-12 w-full max-w-4xl mx-auto">
        
        {/* Core Branding with Rotating Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative inline-flex items-center justify-center"
        >
          <div className="absolute -inset-10 md:-inset-20 rounded-full border border-[#f97316]/20 animate-spin-slow border-dashed opacity-50" />
          
          <h1 className="text-6xl md:text-8xl lg:text-[8rem] font-black leading-none mb-4">
            <span className="inline-block relative">
              PINNACLE
              <div className="absolute -inset-2 border border-[#f97316] rounded-lg rotate-2 opacity-50" />
            </span>
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-3xl md:text-5xl text-slate-400 font-light tracking-[0.2em] mb-4">
            SCIENCE CENTRE
          </h2>
          
          <p className="text-[#f97316] font-medium tracking-[0.4em] uppercase text-xs md:text-sm">
            Dream - Believe - Achieve
          </p>
        </motion.div>

        {/* Moto Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="inline-block bg-gradient-to-br from-[#f97316] to-red-600 p-[1px] rounded-2xl shadow-2xl mx-auto"
        >
          <div className="bg-[#020617] p-4 md:px-8 rounded-2xl flex items-center justify-between gap-6">
            <span className="text-2xl animate-bounce-subtle">🏆</span>
            <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-white">Courage and Consistency Lead To Victory</span>
            <span className="text-2xl animate-bounce-subtle" style={{ animationDelay: '1s' }}>🏆</span>
          </div>
        </motion.div>

        {/* Core Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="pt-8 mx-auto"
        >
          <div className="bg-white/5 p-6 rounded-r-2xl border-l-2 border-[#f97316] w-fit backdrop-blur-sm mx-auto text-left">
            <p className="italic text-base md:text-lg text-slate-300 font-serif leading-relaxed">
              "Education is the manifestation of perfection already in man"
            </p>
            <p className="text-[10px] md:text-xs text-slate-500 mt-2 uppercase font-semibold text-right">
              — Swami Vivekananda
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
