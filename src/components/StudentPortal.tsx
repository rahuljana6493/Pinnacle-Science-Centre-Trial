import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface StudentPortalProps {
  onOpenModal: (content: string) => void;
}

export default function StudentPortal({ onOpenModal }: StudentPortalProps) {
  const actions = [
    {
      title: 'Admission Going On',
      message: 'The admission portal is currently under maintenance. Please contact Rahul Sir at +91 98830 78752 for admission or to get detailed information',
      style: 'from-orange-500 to-red-600'
    },
    {
      title: 'WBCHSE Science Syllabus',
      message: 'The syllabus will be provided soon. Please contact Rahul Sir at +91 98830 78752 to know about syllabus',
      style: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Daily Quiz',
      message: 'The Quiz will be updated soon. Please contact Rahul Sir at +91 98830 78752 to attend quiz',
      style: 'from-emerald-500 to-teal-600'
    }
  ];

  return (
    <section id="portal" className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Student Portal</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {actions.map((action, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {index === 0 ? (
              <button
                onClick={() => onOpenModal(action.message)}
                className="w-full py-4 bg-[#f97316] text-black font-black text-sm uppercase rounded-xl hover:scale-105 transition-transform shadow-[0_0_20px_rgba(249,115,22,0.3)]"
              >
                {action.title}
              </button>
            ) : (
              <button
                onClick={() => onOpenModal(action.message)}
                className="w-full py-4 border border-white/20 text-white font-bold text-sm uppercase rounded-xl hover:bg-white/5 transition-colors"
              >
                {action.title}
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
