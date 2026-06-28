import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Menu, X, Infinity as Pi } from 'lucide-react'; // Using Infinity as a proxy for Pi icon if needed, but we can also use a custom SVG for Pi

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export default function Header({ isDarkMode, toggleTheme }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-[#020617]/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-slate-400 flex items-center justify-center relative overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-600 to-slate-200 opacity-20"></div>
            <span className="text-xs font-bold text-slate-300">π</span>
            <div className="absolute bottom-1 w-4 h-2 border-t border-slate-400"></div>
          </div>
          <span className="hidden sm:block text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            PINNACLE SCIENCE CENTRE
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-6 text-[11px] font-semibold tracking-widest uppercase text-slate-400 mr-4">
            {['Home', 'Exams', 'Subjects', 'Facilities', 'Portal'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#f97316] transition-colors">
                {item}
              </a>
            ))}
          </div>

          <button 
            onClick={toggleTheme}
            className="w-10 h-5 bg-slate-800 rounded-full relative p-0.5 border border-white/10 flex items-center shrink-0"
            aria-label="Toggle theme"
          >
            <motion.div 
              className="w-4 h-4 bg-[#f97316] rounded-full shadow-[0_0_8px_#f97316]"
              animate={{ x: isDarkMode ? 20 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-white/50 md:hidden"
          >
            <div className="w-5 h-0.5 bg-current mb-1"></div>
            <div className="w-5 h-0.5 bg-current"></div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[#0a192f]/95 backdrop-blur-md border-t border-white/5 md:hidden"
          >
            <nav className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-4">
              {['Home', 'Exams', 'Subjects', 'Facilities', 'Portal', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm font-semibold tracking-widest uppercase text-slate-300 hover:text-[#f97316] transition-colors px-4 py-2"
                >
                  {item}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
