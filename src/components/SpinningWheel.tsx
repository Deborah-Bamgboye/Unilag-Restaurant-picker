/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { motion, useAnimationControls } from 'motion/react';

interface SpinningWheelProps {
  items: string[];
  onFinished: (winner: string) => void;
}

export interface SpinningWheelRef {
  spin: () => void;
}

const COLORS = ['#016fc8', '#e0b252', '#5ca8b5', '#ff9f43', '#2ed573'];
const UNILAG_BLUE = '#016fc8';

export const SpinningWheel = forwardRef<SpinningWheelRef, SpinningWheelProps>(({ items, onFinished }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controls = useAnimationControls();
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  // Draw the initial wheel
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    const center = size / 2;
    const radius = size / 2;
    const sliceAngle = (2 * Math.PI) / items.length;

    ctx.clearRect(0, 0, size, size);

    items.forEach((item, i) => {
      const startAngle = i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      // Draw slice
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, startAngle, endAngle);
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Add text
      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "white";
      ctx.font = "bold 20px sans-serif";
      // Adjust font size based on text length if needed
      ctx.fillText(item, radius - 30, 8);
      ctx.restore();
    });

    // Center circle decoration
    ctx.beginPath();
    ctx.arc(center, center, 40, 0, 2 * Math.PI);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.strokeStyle = '#eee';
    ctx.lineWidth = 5;
    ctx.stroke();
    
    // Unilag initials in center
    ctx.fillStyle = UNILAG_BLUE;
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("UNILAG", center, center + 6);
  }, [items]);

  useImperativeHandle(ref, () => ({
    spin: () => {
      if (isSpinning) return;
      setIsSpinning(true);

      const extraDegrees = Math.floor(Math.random() * 360);
      const spinRounds = (5 + Math.floor(Math.random() * 5)) * 360; 
      const totalSpin = spinRounds + extraDegrees;
      const newRotation = rotation + totalSpin;

      controls.start({
        rotate: newRotation,
        transition: {
          duration: 5,
          ease: [0.15, 0, 0.15, 1],
        },
      }).then(() => {
        setRotation(newRotation);
        setIsSpinning(false);

        // Calculate winner
        const actualDeg = newRotation % 360;
        // Pointer is at the top (N), which is 270 degrees in our canvas coordinate system (0 is East)
        const pointerAngle = 270;
        const finalAngle = (pointerAngle - actualDeg + 360 * 10) % 360;
        const index = Math.floor(finalAngle / (360 / items.length));
        onFinished(items[index]);
      });
    }
  }));

  return (
    <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
      {/* Pointer */}
      <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 z-20">
         <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-[#ff4757] drop-shadow-md" />
      </div>

      <motion.canvas
        ref={canvasRef}
        width={500}
        height={500}
        animate={controls}
        initial={{ rotate: 0 }}
        style={{ width: '100%', height: '100%' }}
        className="rounded-full shadow-2xl bg-white"
      />
    </div>
  );
});
