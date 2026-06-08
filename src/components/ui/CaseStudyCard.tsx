"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface CaseStudyCardProps {
  slug: string;
  clientName: string;
  industry: string;
  resultStat: string;
  imageUrl: string;
  className?: string;
}

export function CaseStudyCard({ slug, clientName, industry, resultStat, imageUrl, className = "" }: CaseStudyCardProps) {
  return (
    <Link href={`/work/${slug}`} className={`block group overflow-hidden border-[3px] border-brand-black shadow-[8px_8px_0px_0px_#0A0A0A] relative aspect-[4/5] bg-brand-gray-dark ${className}`}>
      <Image src={imageUrl} alt={clientName} fill className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80" />
      
      <div className="absolute inset-0 bg-brand-black/40 transition-colors duration-300 group-hover:bg-brand-black/70 flex flex-col justify-between p-8">
        
        {/* Top badge */}
        <div className="self-start bg-brand-yellow text-brand-black px-4 py-1 border-[3px] border-brand-black font-sans font-bold text-sm uppercase tracking-wider">
          {industry}
        </div>
        
        {/* Bottom content */}
        <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="font-display font-bold text-4xl text-brand-white mb-2">{clientName}</h3>
          <p className="font-sans text-brand-yellow font-bold text-xl mb-6">{resultStat}</p>
          
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 flex items-center text-brand-white font-sans font-bold uppercase tracking-wider">
            View Case Study 
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
