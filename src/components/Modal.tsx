import React from 'react';
import { motion } from 'motion/react';
import { X, AlertCircle } from 'lucide-react';

interface ModalProps {
  content: string;
  onClose: () => void;
}

export default function Modal({ content, onClose }: ModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg glass-panel bg-[var(--bg-primary)] rounded-3xl p-6 md:p-8 shadow-2xl border border-[var(--glass-border)]"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[var(--glass-border)] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center space-y-6 pt-4">
          <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
            <AlertCircle className="w-8 h-8" />
          </div>
          
          <h3 className="text-xl md:text-2xl font-bold tracking-tight">Notice</h3>
          
          <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
            {content}
          </p>
          
          <button 
            onClick={onClose}
            className="w-full mt-4 py-4 rounded-xl font-bold bg-gradient-to-r from-[var(--text-primary)] to-[var(--text-secondary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity"
          >
            Acknowledge
          </button>
        </div>
      </motion.div>
    </div>
  );
}
