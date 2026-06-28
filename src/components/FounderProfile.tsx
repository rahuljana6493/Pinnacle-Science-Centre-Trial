import React from 'react';
import { motion } from 'motion/react';

export default function FounderProfile() {
  return (
    <section className="py-12">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto bg-[#0a192f]/50 border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center text-center md:text-left"
      >
        <div className="w-24 h-24 md:w-32 md:h-32 bg-slate-800 rounded-xl flex items-center justify-center text-5xl md:text-6xl shrink-0 border border-white/10">👨‍🏫</div>
        <div className="flex flex-col justify-center gap-1 w-full">
          <p className="text-xs text-[#f97316] font-bold uppercase tracking-widest mb-1">Founder & Mathematics Guider</p>
          <h4 className="text-3xl md:text-4xl font-black mb-2">RAHUL JANA</h4>
          
          <div className="flex flex-col gap-2 text-sm text-slate-300 font-medium">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <span className="shrink-0 text-blue-400">🎓</span>
              <span>B.SC. in Mathematics (Midnapore College)</span>
            </div>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <span className="shrink-0 text-blue-400">📞</span>
              <a href="tel:+919883078752" className="hover:text-white transition-colors">+91 98830 78752</a>
            </div>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <span className="shrink-0 text-blue-400">✉️</span>
              <a href="mailto:janarahul609@gmail.com" className="hover:text-white transition-colors">janarahul609@gmail.com</a>
            </div>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <span className="shrink-0 text-blue-400">🌐</span>
              <a href="https://facebook.com/janarahul6009" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">facebook.com/janarahul6009</a>
            </div>
            <div className="flex items-start gap-3 justify-center md:justify-start mt-2 pt-2 border-t border-white/10">
              <span className="shrink-0 text-blue-400">📍</span>
              <span className="leading-relaxed">
                Telipukur HS School, Sultanpur, Hat Sultanpur, Paschim Medinipur, 721149
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
