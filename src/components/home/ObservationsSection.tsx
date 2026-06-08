"use client";

import React from "react";
import { PinNote } from "../ui/PinNote";
import Image from "next/image";

const observations = [
  "People don't buy products. They buy stories.",
  "Reach without relevance is useless.",
  "Every brand has a hidden advantage. Most never find it.",
  "Your competitors are boring. That's your opportunity.",
  "The best marketing doesn't feel like marketing.",
];

export function ObservationsSection() {
  return (
    <section className="relative py-32 border-b-[3px] border-brand-black overflow-hidden bg-[#e0d3af]">
      {/* Cork Board Background Texture */}
      <Image
        src="/Cork_board_texture_illustration_202606081923.jpeg"
        alt="Cork board background"
        fill
        className="object-cover opacity-80 mix-blend-multiply"
      />

      <div className="relative z-10 container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-20 bg-brand-white/90 p-6 inline-block border-[3px] border-brand-black shadow-[4px_4px_0px_0px_#0A0A0A] transform -rotate-1 md:ml-12">
          <h2 className="font-display font-extrabold text-4xl text-brand-black uppercase">
            The Owl&apos;s Observations
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-10 md:gap-16 items-start">
          {observations.map((note, idx) => (
            <PinNote
              key={idx}
              content={note}
              className={`transform md:hover:scale-105 transition-transform duration-300 ${
                idx % 2 === 0 ? "mt-0 md:mt-12" : ""
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
