/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Trophy } from 'lucide-react';

interface ResultModalProps {
  winner: string | null;
  onClose: () => void;
}

export function ResultModal({ winner, onClose }: ResultModalProps) {
  return (
    <AnimatePresence>
      {winner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center border-4 border-[#e0b252]/20"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-[#e0b252]/10 p-4 rounded-full">
                <Trophy className="w-12 h-12 text-[#e0b252]" />
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-[#016fc8] mb-2 uppercase tracking-wide font-display">
              Lunch is Decided!
            </h2>
            
            <div className="py-6">
              <span className="text-4xl md:text-5xl font-black text-[#ff4757] drop-shadow-sm">
                {winner}
              </span>
            </div>
            
            <p className="text-gray-500 mb-8 italic">
              "Enjoy your meal, Akokite!"
            </p>
            
            <button
              onClick={onClose}
              className="w-full bg-[#016fc8] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#01569b] transition-colors shadow-lg shadow-blue-500/20 active:scale-95"
            >
              Sweet!
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
