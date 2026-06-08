"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface ComicCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
}

export function ComicCard({ title, description, icon, className = "" }: ComicCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className={`relative group bg-brand-white border-[3px] border-brand-black p-8 cursor-pointer overflow-hidden transition-colors hover:border-brand-yellow shadow-[6px_6px_0px_0px_#0A0A0A] ${className}`}
    >
      <div className="absolute top-0 left-0 w-full h-3 bg-brand-black group-hover:bg-brand-yellow transition-colors" />
      <div className="mb-6 text-5xl">{icon}</div>
      <h3 className="font-display font-bold text-2xl mb-3 text-brand-black leading-tight">{title}</h3>
      <p className="font-sans text-brand-gray-dark font-medium">{description}</p>
      
      {/* Hidden Owl that appears on hover */}
      <div className="absolute -bottom-16 -right-16 w-32 h-32 opacity-0 group-hover:opacity-100 group-hover:bottom-[-20px] group-hover:right-[-20px] transition-all duration-300 pointer-events-none">
        <Image 
          src="/Professor_Owl_with_notepad_202606081915.jpeg" 
          alt="Owl Icon" 
          width={150} 
          height={150} 
          className="object-cover rounded-full border-[3px] border-brand-black" 
        />
      </div>
    </motion.div>
  );
}
