"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface PinNoteProps {
  content: string;
  className?: string;
}

export function PinNote({ content, className = "" }: PinNoteProps) {
  // Random rotation between -2 and +3
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    setRotation(Math.floor(Math.random() * 6) - 2);
  }, []);

  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ rotate: rotation }}
      className={`relative bg-brand-yellow border-[3px] border-brand-black p-8 shadow-[6px_6px_0px_0px_rgba(10,10,10,1)] w-72 min-h-[220px] flex items-center justify-center text-center ${className}`}
    >
      {/* Pin graphic */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-brand-red rounded-full border-[3px] border-brand-black shadow-sm z-10">
        <div className="absolute top-1 left-1 w-2.5 h-2.5 bg-white/60 rounded-full" />
      </div>
      
      <p className="font-comic text-2xl text-brand-black leading-relaxed">{content}</p>
    </motion.div>
  );
}
