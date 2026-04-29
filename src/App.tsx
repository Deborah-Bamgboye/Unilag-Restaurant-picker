/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { SpinningWheel, SpinningWheelRef } from './components/SpinningWheel';
import { ResultModal } from './components/ResultModal';
import { Utensils, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const FOOD_SPOTS = [
  "Jaja", 
  "New Hall Amala", 
  "Korede Spaghetti", 
  "Faculty of Arts", 
  "Cook Indomie"
];

export default function App() {
  const wheelRef = useRef<SpinningWheelRef>(null);
  const [winner, setWinner] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleSpin = () => {
    setIsSpinning(true);
    wheelRef.current?.spin();
  };

  const handleFinished = (result: string) => {
    setWinner(result);
    setIsSpinning(false);
  };

  const closeModal = () => {
    setWinner(null);
  };

  return (
    <div className="min-h-screen bg-[#f4f7f9] flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#016fc8]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#e0b252]/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <Utensils className="w-8 h-8 text-[#016fc8]" />
          <h1 className="text-4xl md:text-5xl font-black text-[#016fc8] uppercase tracking-tighter italic font-display">
            Akokite <span className="text-[#e0b252]">Food Finder</span>
          </h1>
        </div>
        <p className="text-gray-500 font-medium mb-12 flex items-center justify-center gap-2">
          <Zap className="w-4 h-4" /> The ultimate Unilag lunch decider
        </p>
      </motion.div>

      <div className="relative group">
        <SpinningWheel 
          ref={wheelRef}
          items={FOOD_SPOTS}
          onFinished={handleFinished}
        />
        
        {/* Glow effect behind wheel */}
        <div className="absolute inset-0 bg-blue-500/10 blur-[60px] rounded-full pointer-events-none -z-10 group-hover:bg-blue-500/20 transition-all duration-700" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 z-10"
      >
        <button
          onClick={handleSpin}
          disabled={isSpinning}
          className={`
            px-16 py-5 text-2xl font-black rounded-full shadow-xl transition-all duration-300
            ${isSpinning 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed scale-95' 
              : 'bg-[#016fc8] text-white hover:bg-[#01569b] hover:scale-105 active:scale-95 shadow-[#016fc8]/30 hover:shadow-[#016fc8]/40'
            }
          `}
        >
          {isSpinning ? 'SPINNING...' : 'SPIN THE WHEEL'}
        </button>
      </motion.div>

      <div className="mt-12 text-gray-400 text-sm font-medium uppercase tracking-widest flex items-center gap-4">
        <span className="w-8 h-[1px] bg-gray-200" />
        University of Lagos
        <span className="w-8 h-[1px] bg-gray-200" />
      </div>

      <ResultModal winner={winner} onClose={closeModal} />
    </div>
  );
}
