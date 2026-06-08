"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface Panel {
  imageUrl: string;
  caption: string;
  altText?: string;
}

interface PanelStripProps {
  panels: Panel[];
  className?: string;
}

export function PanelStrip({ panels, className = "" }: PanelStripProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-[3px] border-brand-black shadow-[8px_8px_0px_0px_#0A0A0A] bg-brand-white ${className}`}>
      {panels.map((panel, index) => (
        <motion.div 
          key={index}
          initial={{ y: 32, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: index * 0.15, duration: 0.5 }}
          className={`flex flex-col border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-brand-black last:border-b-0 last:border-r-0 relative group`}
        >
          {/* Panel Number Badge */}
          <div className="absolute top-0 left-0 bg-brand-black text-brand-white w-8 h-8 flex items-center justify-center font-sans font-bold text-lg z-10 border-r-[3px] border-b-[3px] border-brand-black">
            {index + 1}
          </div>
          
          {/* Illustration Area */}
          <div className="flex-1 min-h-[250px] relative overflow-hidden bg-brand-white">
            <Image 
              src={panel.imageUrl} 
              alt={panel.altText || `Comic panel ${index + 1}`} 
              fill 
              className="object-contain p-4 group-hover:scale-105 transition-transform duration-500" 
            />
          </div>
          
          {/* Caption Band */}
          <div className="border-t-[3px] border-brand-black bg-brand-white px-4 py-3 min-h-[60px] flex items-center justify-center text-center">
            <p className="font-comic text-lg text-brand-black leading-tight">{panel.caption}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
