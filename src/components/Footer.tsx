import React from 'react';

export default function Footer() {
  return (
    <footer id="contact" className="py-6 mt-12 bg-white/[0.02] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-6">
        
        <div className="flex flex-col items-center gap-1 text-center">
          <h2 className="font-sans font-bold text-lg tracking-tight text-white">PINNACLE</h2>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Connect With Us</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-300">
          <a href="tel:+919883078752" className="flex items-center gap-2 hover:text-[#f97316] transition-colors">
            <span className="text-blue-400">📞</span>
            <span>+91 98830 78752</span>
          </a>
          <a href="mailto:pinnaclescience609@gmail.com" className="flex items-center gap-2 hover:text-[#f97316] transition-colors">
            <span className="text-blue-400">✉️</span>
            <span>pinnaclescience609@gmail.com</span>
          </a>
          <a href="https://facebook.com/pinnaclescience609" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#f97316] transition-colors">
            <span className="text-blue-400">🌐</span>
            <span>facebook.com/pinnaclescience609</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
