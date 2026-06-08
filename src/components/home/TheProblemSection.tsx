"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export function TheProblemSection() {
  const panels = [
    {
      image: "/Professor_Owl_with_notepad_202606081915.jpeg",
      caption: "[PLACEHOLDER: Pain point 1]"
    },
    {
      image: "/Professor_Owl_with_notepad_202606081915.jpeg",
      caption: "[PLACEHOLDER: Pain point 2]"
    },
    {
      image: "/Professor_Owl_with_notepad_202606081915.jpeg",
      caption: "[PLACEHOLDER: Pain point 3]"
    },
    {
      image: "/Professor_Owl_swooping_with_oppo…_202606081922.jpeg",
      caption: "[PLACEHOLDER: Solution]"
    }
  ];

  return (
    <section className="py-24 bg-brand-yellow border-b-[3px] border-brand-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-center mb-16 uppercase text-brand-black">
          Most Marketing Looks The Same.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border-[4px] border-brand-black bg-brand-white shadow-[8px_8px_0px_0px_#0A0A0A]">
          {panels.map((panel, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className={`flex flex-col relative ${idx !== panels.length - 1 ? 'border-b-[4px] md:border-b-0 md:border-r-[4px] border-brand-black' : ''}`}
            >
              {/* Panel Number */}
              <div className="absolute top-0 left-0 bg-brand-black text-brand-white font-display font-bold px-4 py-2 text-xl z-10">
                {idx + 1}
              </div>
              
              {/* Image Container */}
              <div className="relative w-full aspect-square md:aspect-auto md:h-[300px] lg:h-[400px] bg-brand-white overflow-hidden p-8 flex items-center justify-center">
                <Image 
                  src={panel.image}
                  alt={`Comic panel ${idx + 1}`}
                  fill
                  className="object-contain p-4"
                />
              </div>
              
              {/* Caption */}
              <div className="bg-brand-white border-t-[4px] border-brand-black p-4 text-center">
                <p className="font-comic text-lg md:text-xl text-brand-black">
                  {panel.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="inline-block bg-brand-white border-[3px] border-brand-black px-8 py-4 font-body font-bold text-xl shadow-[4px_4px_0px_0px_#0A0A0A] transform -rotate-1">
            There&apos;s a better way. You just haven&apos;t seen it yet.
          </p>
        </div>
      </div>
    </section>
  );
}
