import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import ExamsMarquee from './components/ExamsMarquee';
import SubjectTracks from './components/SubjectTracks';
import Facilities from './components/Facilities';
import StudentPortal from './components/StudentPortal';
import FounderProfile from './components/FounderProfile';
import Branches from './components/Branches';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import Modal from './components/Modal';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [modalContent, setModalContent] = useState<string | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans overflow-x-hidden relative transition-colors duration-500 selection:bg-[#f97316]/30">
      {/* Background Gradient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/30 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#f97316]/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-32">
        <Hero />
        <ExamsMarquee />
        <SubjectTracks />
        <Facilities />
        <StudentPortal onOpenModal={setModalContent} />
        <FounderProfile />
        <Branches />
      </main>

      <Footer />
      <AIChat />

      <AnimatePresence>
        {modalContent && (
          <Modal content={modalContent} onClose={() => setModalContent(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
