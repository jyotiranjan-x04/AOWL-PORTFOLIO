import React from "react";
import Image from "next/image";

interface TestimonialBubbleProps {
  quote: string;
  authorName: string;
  authorCompany: string;
  avatarUrl: string;
  className?: string;
}

export function TestimonialBubble({ quote, authorName, authorCompany, avatarUrl, className = "" }: TestimonialBubbleProps) {
  return (
    <div className={`flex flex-col items-start min-w-[300px] w-full max-w-md ${className}`}>
      {/* Speech Bubble */}
      <div className="relative bg-brand-white border-[3px] border-brand-black p-8 shadow-[6px_6px_0px_0px_#0A0A0A] mb-8 rounded-2xl rounded-bl-none">
        <p className="font-sans text-brand-black text-lg italic leading-relaxed">&quot;{quote}&quot;</p>
        
        {/* Tail piece via SVG to ensure matching border width and styling */}
        <svg className="absolute -bottom-[26px] left-0 w-8 h-8 text-brand-white" viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0 L0 32 L32 0 Z" stroke="#0A0A0A" strokeWidth="6" strokeLinejoin="miter" />
          <path d="M0 0 L0 32 L32 0 Z" fill="currentColor" />
        </svg>
      </div>
      
      {/* Author info */}
      <div className="flex items-center gap-4 pl-4">
        <div className="w-14 h-14 rounded-full overflow-hidden border-[3px] border-brand-black shadow-[2px_2px_0px_0px_#0A0A0A]">
          <Image src={avatarUrl} alt={authorName} width={56} height={56} className="object-cover w-full h-full" />
        </div>
        <div>
          <h4 className="font-display font-bold text-brand-black text-lg">{authorName}</h4>
          <p className="font-sans text-brand-gray-dark text-sm font-semibold uppercase tracking-wider">{authorCompany}</p>
        </div>
      </div>
    </div>
  );
}
