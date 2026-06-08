"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export type OwlState = 
  | "owl-neutral" 
  | "owl-thinking" 
  | "owl-writing" 
  | "owl-flying" 
  | "owl-pointing" 
  | "owl-surprised" 
  | "owl-smug"
  | "owl-swooping";

interface OwlCharacterProps {
  state?: OwlState;
  className?: string;
  width?: number;
  height?: number;
}

const stateMap: Record<OwlState, string> = {
  "owl-neutral": "/Professor_Owl_with_notepad_202606081915.jpeg",
  "owl-flying": "/Professor_Owl_flying_dynamic_pose_202606081917.jpeg",
  "owl-writing": "/Professor_Owl_writing_in_notebook_202606081925.jpeg",
  "owl-swooping": "/Professor_Owl_swooping_with_oppo…_202606081922.jpeg",
  // Fallbacks for missing assets
  "owl-thinking": "/Professor_Owl_with_notepad_202606081915.jpeg",
  "owl-pointing": "/Professor_Owl_with_notepad_202606081915.jpeg",
  "owl-surprised": "/Professor_Owl_with_notepad_202606081915.jpeg",
  "owl-smug": "/Professor_Owl_with_notepad_202606081915.jpeg",
};

export function OwlCharacter({ state = "owl-neutral", className = "", width = 400, height = 400 }: OwlCharacterProps) {
  const imageSrc = stateMap[state];

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={state}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          <Image 
            src={imageSrc} 
            alt={`Professor Owl in ${state} state`}
            fill
            className="object-contain mix-blend-multiply" 
            priority={state === "owl-neutral" || state === "owl-flying"}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
