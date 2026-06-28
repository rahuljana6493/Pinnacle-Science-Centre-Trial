import React from 'react';
import { motion } from 'motion/react';

const facilities = [
  { text: 'Interactive Digital Screen', icon: '📺' },
  { text: 'AC Accommodation', icon: '❄️' },
  { text: 'Smart Class Room', icon: '🧠' },
  { text: 'Monthly Mock & Surprise Test', icon: '📝' },
  { text: 'Online PDF of Notes', icon: '📂' },
  { text: 'Experienced Faculty', icon: '👨‍🏫' },
  { text: 'Suggestive Guidance', icon: '🎯' },
  { text: 'Merit Based Analysis', icon: '📊' },
  { text: '24/7 Support', icon: '📞' }
];

export default function Facilities() {
  return (
    <section id="facilities" className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Institution Facilities</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent mx-auto rounded-full" />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {facilities.map((facility, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/[0.03] backdrop-blur-sm border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-[#f97316]/50 transition-all cursor-default"
          >
            <span className="text-2xl drop-shadow-md">
              {facility.icon}
            </span>
            <span className="font-medium text-sm text-slate-300">
              {facility.text}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
