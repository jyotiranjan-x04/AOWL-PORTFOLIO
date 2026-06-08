import React from "react";
import { OwlCharacter } from "../mascot/OwlCharacter";
import { SpeechBubble } from "../mascot/SpeechBubble";
import { PanelStrip } from "../ui/PanelStrip";
import { ComicCard } from "../ui/ComicCard";
import { Button } from "../ui/Button";

export interface ServiceTemplateProps {
  title: string;
  owlQuote: string;
  description: string;
  problemPanels: { caption: string; imageUrl: string }[];
  deliverables: { name: string; description: string }[];
}

export function ServiceTemplate({ title, owlQuote, description, problemPanels, deliverables }: ServiceTemplateProps) {
  return (
    <div className="w-full">
      {/* 1. Hero */}
      <section className="py-24 bg-brand-white border-b-[3px] border-brand-black relative">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="font-display font-extrabold text-5xl md:text-7xl uppercase text-brand-black mb-6">{title}</h1>
            <p className="font-body text-xl text-brand-black/80 max-w-2xl mb-8">{description}</p>
            <Button variant="primary" size="lg">Get in Touch</Button>
          </div>
          <div className="flex-1 relative flex justify-center items-center mt-12 md:mt-0">
             <SpeechBubble text={owlQuote} direction="left" className="absolute -left-4 md:-left-20 top-0 max-w-[250px] z-10" />
             <OwlCharacter state="owl-pointing" width={300} height={300} />
          </div>
        </div>
      </section>

      {/* 2. The Problem */}
      <section className="py-24 bg-brand-yellow border-b-[3px] border-brand-black">
         <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="font-display font-bold text-4xl uppercase mb-12 text-center text-brand-black">The Problem</h2>
            <div className="max-w-4xl mx-auto">
              <PanelStrip panels={problemPanels} />
            </div>
         </div>
      </section>

      {/* 3. Our Approach */}
      <section className="py-24 bg-brand-white border-b-[3px] border-brand-black">
         <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="font-display font-bold text-4xl uppercase mb-12 text-center text-brand-black">Our Approach</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
               {['Discover', 'Diagnose', 'Design', 'Deploy'].map((step, idx) => (
                 <div key={step} className="border-[3px] border-brand-black p-6 bg-brand-white shadow-[6px_6px_0px_0px_#0A0A0A] relative">
                    <div className="absolute -top-4 -left-4 w-8 h-8 bg-brand-red text-brand-white font-bold flex items-center justify-center rounded-full border-[3px] border-brand-black">{idx + 1}</div>
                    <h3 className="font-display font-bold text-2xl uppercase mb-3 text-brand-black">{step}</h3>
                    <p className="font-body text-brand-gray-dark">[PLACEHOLDER: Description for {step} phase]</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* 4. What You Get */}
      <section className="py-24 bg-brand-gray-light border-b-[3px] border-brand-black">
         <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="font-display font-bold text-4xl uppercase mb-12 text-center text-brand-black">What You Get</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {deliverables.map((item) => (
                 <ComicCard key={item.name} title={item.name} description={item.description} className="h-full" />
               ))}
            </div>
         </div>
      </section>

      {/* 5. CTA */}
      <section className="py-32 bg-brand-black text-brand-white text-center px-4">
         <h2 className="font-display font-extrabold text-5xl md:text-6xl uppercase mb-8 text-brand-yellow">
           Ready to dominate <br className="hidden md:block" /> {title}?
         </h2>
         <Button variant="primary" size="lg" className="px-12 py-6 text-xl">Get in Touch</Button>
      </section>
    </div>
  );
}
