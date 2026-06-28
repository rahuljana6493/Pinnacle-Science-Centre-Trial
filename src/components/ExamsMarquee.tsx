import React from 'react';
import { motion } from 'motion/react';
import { Target, Award, Sparkles } from 'lucide-react';

export default function ExamsMarquee() {
  const exams = ['WBCHSE', 'WBJEE', 'JEE MAIN', 'JEE ADVANCED', 'NEET', 'NURSING'];

  return (
    <section id="exams" className="w-full py-12 relative overflow-hidden flex flex-col gap-8">
      
      {/* Target Exams Marquee */}
      <div className="relative w-full border border-white/5 bg-white/[0.02] rounded-2xl py-6 overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#020617] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#020617] to-transparent z-10" />
        
        <div className="marquee-container flex items-center">
          <div className="marquee-content flex gap-4 px-4 items-center">
            {[...exams, ...exams, ...exams].map((exam, i) => {
              const colors = [
                'bg-blue-500/10 text-blue-400 border-blue-500/20',
                'bg-red-500/10 text-red-400 border-red-500/20',
                'bg-orange-500/10 text-orange-400 border-orange-500/20',
                'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
                'bg-green-500/10 text-green-400 border-green-500/20',
                'bg-pink-500/10 text-pink-400 border-pink-500/20'
              ];
              return (
                <div key={i} className="flex items-center">
                  <span className={`px-4 py-2 rounded-full text-sm font-bold border ${colors[i % colors.length]}`}>
                    {exam === 'WBCHSE' ? '👉 ' : ''}{exam}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fast Facts Badges */}
      <div className="flex flex-wrap justify-center gap-4 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] backdrop-blur-sm border border-white/5"
        >
          <span className="text-lg animate-pulse">🔥</span>
          <span className="font-medium text-sm text-slate-300">100% Success Rate</span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] backdrop-blur-sm border border-white/5"
        >
          <span className="text-lg">💡</span>
          <span className="font-medium text-sm text-slate-300">Quality Teaching</span>
        </motion.div>
      </div>

    </section>
  );
}
