import React from 'react';
import { motion } from 'motion/react';

const subjects = [
  {
    name: 'Mathematics',
    icon: '📐',
    desc: 'Advanced Pi Mastery',
    iconBg: 'bg-blue-500/20',
    iconShadow: 'shadow-[0_0_20px_rgba(59,130,246,0.3)]'
  },
  {
    name: 'Physics',
    icon: '⚛️',
    desc: 'Quantum Dynamics',
    iconBg: 'bg-orange-500/20',
    iconShadow: 'shadow-[0_0_20px_rgba(249,115,22,0.3)]'
  },
  {
    name: 'Chemistry',
    icon: '🧪',
    desc: 'Laboratory Flask',
    iconBg: 'bg-green-500/20',
    iconShadow: 'shadow-[0_0_20px_rgba(34,197,94,0.3)]'
  },
  {
    name: 'Biology',
    icon: '🧬',
    desc: 'Double Helix DNA',
    iconBg: 'bg-purple-500/20',
    iconShadow: 'shadow-[0_0_20px_rgba(168,85,247,0.3)]'
  }
];

export default function SubjectTracks() {
  return (
    <section id="subjects" className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Core Science Tracks</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent mx-auto rounded-full" />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {subjects.map((subject, index) => (
          <motion.div
            key={subject.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="bg-[#0a192f] border border-white/10 rounded-3xl p-5 md:p-8 flex flex-col items-center justify-center text-center group hover:border-[#f97316] transition-all cursor-default relative overflow-hidden"
          >
            {/* 3D Icon Container */}
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 text-3xl group-hover:scale-110 transition-transform duration-500 ${subject.iconBg} ${subject.iconShadow}`}>
              <span className="transition-all duration-500 group-hover:rotate-12">
                {subject.icon}
              </span>
            </div>
            
            <h3 className="text-lg font-bold">
              {subject.name}
            </h3>
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter mt-1">
              {subject.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
