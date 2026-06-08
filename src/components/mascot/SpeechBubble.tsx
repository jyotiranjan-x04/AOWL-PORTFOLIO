"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface SpeechBubbleProps {
  text: string;
  typewriter?: boolean;
  typingSpeedMs?: number;
  className?: string;
  direction?: "left" | "right" | "bottom" | "top";
}

export function SpeechBubble({ 
  text, 
  typewriter = false, 
  typingSpeedMs = 40, 
  className = "",
  direction = "bottom"
}: SpeechBubbleProps) {
  const [displayedText, setDisplayedText] = useState(typewriter ? "" : text);
  const [isTyping, setIsTyping] = useState(typewriter);

  useEffect(() => {
    if (!typewriter) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisplayedText(text);
      return;
    }

    setDisplayedText("");
    setIsTyping(true);
    let i = 0;
    
    const intervalId = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(i));
      i++;
      if (i >= text.length) {
        clearInterval(intervalId);
        setIsTyping(false);
      }
    }, typingSpeedMs);

    return () => clearInterval(intervalId);
  }, [text, typewriter, typingSpeedMs]);

  const getTailPosition = () => {
    switch(direction) {
      case "left": return "top-1/2 -translate-y-1/2 -left-[14px] border-r-[14px] border-t-[10px] border-b-[10px] border-r-brand-black border-y-transparent";
      case "right": return "top-1/2 -translate-y-1/2 -right-[14px] border-l-[14px] border-t-[10px] border-b-[10px] border-l-brand-black border-y-transparent";
      case "top": return "-top-[18px] left-8 border-b-[18px] border-l-[14px] border-r-[14px] border-b-brand-black border-x-transparent";
      case "bottom": default: return "-bottom-[18px] left-8 border-t-[18px] border-l-[14px] border-r-[14px] border-t-brand-black border-x-transparent";
    }
  };

  const getInnerTailPosition = () => {
    switch(direction) {
      case "left": return "top-1/2 -translate-y-1/2 -left-[9px] border-r-[10px] border-t-[7px] border-b-[7px] border-r-brand-white border-y-transparent";
      case "right": return "top-1/2 -translate-y-1/2 -right-[9px] border-l-[10px] border-t-[7px] border-b-[7px] border-l-brand-white border-y-transparent";
      case "top": return "-top-[13px] left-[35px] border-b-[13px] border-l-[10px] border-r-[10px] border-b-brand-white border-x-transparent";
      case "bottom": default: return "-bottom-[13px] left-[35px] border-t-[13px] border-l-[10px] border-r-[10px] border-t-brand-white border-x-transparent";
    }
  };

  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={`relative bg-brand-white border-[3px] border-brand-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_#0A0A0A] ${className}`}
    >
      <p className="font-comic text-xl leading-relaxed text-brand-black min-h-[1.5em]">
        {displayedText}
        {isTyping && <span className="inline-block w-2 h-5 bg-brand-black ml-1 animate-pulse" />}
      </p>
      
      {/* Outer tail outline */}
      <div className={`absolute w-0 h-0 ${getTailPosition()}`} />
      {/* Inner tail fill */}
      <div className={`absolute w-0 h-0 z-10 ${getInnerTailPosition()}`} />
    </motion.div>
  );
}
