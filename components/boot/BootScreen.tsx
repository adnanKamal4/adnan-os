'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BootScreenProps {
  onComplete: () => void;
}

export default function BootScreen({ onComplete }: BootScreenProps) {
  const bootLines = [
    "ADNAN_OS v2.0",
    "Initializing system...",
    "Loading user profile: Adnan Kamal",
    "Mounting project directories...",
    "Importing ML libraries...",
    "Connecting LLM evaluation pipeline...",
    "Loading research modules...",
    "Rendering analytics dashboard...",
    "Launching workspace...",
    "System ready."
  ];

  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (currentLineIndex < bootLines.length) {
      const targetText = bootLines[currentLineIndex];
      let charIndex = 0;
      setCurrentText("");

      // Typewriter effect for the current line
      const typingInterval = setInterval(() => {
        if (charIndex <= targetText.length) {
          setCurrentText(targetText.substring(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typingInterval);
          // Store completed line and move to next
          setVisibleLines(prev => [...prev, targetText]);
          setCurrentLineIndex(prev => prev + 1);
          setCurrentText("");
        }
      }, Math.max(10, 80 - currentLineIndex * 8)); // Speed up as it goes

      return () => clearInterval(typingInterval);
    } else {
      // Completed boot sequence, wait 1.2s then fade out
      const fadeTimeout = setTimeout(() => {
        setIsFinished(true);
      }, 1200);

      return () => clearTimeout(fadeTimeout);
    }
  }, [currentLineIndex]);

  // Handle actual transition callback after fade out animation completes
  const handleAnimationEnd = () => {
    if (isFinished) {
      onComplete();
    }
  };

  return (
    <AnimatePresence onExitComplete={handleAnimationEnd}>
      {!isFinished && (
        <motion.div
          key="boot-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-[#050608] flex items-center justify-center p-6 md:p-12 overflow-hidden"
        >
          <div className="w-full max-w-2xl font-mono text-[#39ff14] text-xs md:text-sm leading-relaxed flex flex-col justify-start h-[300px]">
            {/* System Status Indicators */}
            <div className="border-b border-[#39ff14]/20 pb-4 mb-4 flex justify-between items-center text-[#39ff14]/60 uppercase tracking-widest text-[10px]">
              <span>System Boot Sequence</span>
              <span>Secure Mode: Active</span>
            </div>

            {/* Boot Logs */}
            <div className="flex-1 overflow-y-auto space-y-1">
              {visibleLines.map((line, idx) => (
                <div 
                  key={idx} 
                  className={idx === 0 ? "text-white font-bold text-sm md:text-base mb-2" : ""}
                >
                  {idx > 0 && <span className="text-[#39ff14]/40 mr-2">&gt;&gt;</span>}
                  {line}
                </div>
              ))}
              
              {currentLineIndex < bootLines.length && (
                <div className="flex items-center">
                  {currentLineIndex > 0 && <span className="text-[#39ff14]/40 mr-2">&gt;&gt;</span>}
                  <span>{currentText}</span>
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6 }}
                    className="inline-block w-2 h-4 bg-[#39ff14] ml-1"
                  />
                </div>
              )}
            </div>

            {/* Loading Progress Bar */}
            <div className="mt-6 pt-4 border-t border-[#39ff14]/20 flex items-center gap-4">
              <span className="text-[#39ff14]/40 text-[10px] w-12">LOAD</span>
              <div className="flex-1 h-2 bg-[#11131c] border border-[#39ff14]/20 overflow-hidden relative">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: `${(currentLineIndex / bootLines.length) * 100}%` }}
                  transition={{ ease: "easeOut" }}
                  className="h-full bg-[#39ff14] glow-green"
                />
              </div>
              <span className="text-[#39ff14]/60 text-[10px] w-8 text-right">
                {Math.round((currentLineIndex / bootLines.length) * 100)}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
