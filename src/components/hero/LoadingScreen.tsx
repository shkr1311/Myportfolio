"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { loadingLines } from "@/data/config";
import { LOADING_CONFIG } from "@/constants";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [progress, setProgress] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 100 / (LOADING_CONFIG.totalDuration / 50); // Updates every 50ms
      });
    }, 50);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    if (currentLine >= loadingLines.length) {
      setTimeout(onComplete, LOADING_CONFIG.fadeOutDuration);
      return;
    }

    const fullText = loadingLines[currentLine];
    let charIndex = 0;
    setIsTyping(true);

    const typeInterval = setInterval(() => {
      setDisplayedText((prev) => prev + fullText[charIndex]);
      charIndex++;

      if (charIndex >= fullText.length) {
        clearInterval(typeInterval);
        setIsTyping(false);
        
        setTimeout(() => {
          setCurrentLine((prev) => prev + 1);
          setDisplayedText(""); // Clear for next line
        }, LOADING_CONFIG.linePause);
      }
    }, LOADING_CONFIG.typingSpeed);

    return () => clearInterval(typeInterval);
  }, [currentLine, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black font-mono text-sm sm:text-base"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: LOADING_CONFIG.fadeOutDuration / 1000, ease: "easeInOut" } }}
    >
      {/* Terminal text area */}
      <div className="flex h-40 w-full max-w-md flex-col justify-end px-6 text-left">
        {/* Previous lines (dimmed) */}
        {loadingLines.slice(0, currentLine).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 0.3, y: 0 }}
            className="text-text-muted mb-2 truncate"
          >
            &gt; {line}
          </motion.div>
        ))}

        {/* Current typing line */}
        {currentLine < loadingLines.length && (
          <div className="text-accent flex items-center mb-2">
            <span className="mr-2">&gt;</span>
            <span>{displayedText}</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              className="ml-1 inline-block h-4 w-2 bg-accent"
            />
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-16 left-1/2 w-64 -translate-x-1/2 md:w-96">
        <div className="flex justify-between text-xs text-text-muted mb-2 font-mono">
          <span>SYSTEM_BOOT</span>
          <span>{Math.floor(progress)}%</span>
        </div>
        <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-accent"
            style={{ width: `${progress}%` }}
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
