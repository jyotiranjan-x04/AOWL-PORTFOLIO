"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Button } from "../ui/Button";
import { SpeechBubble } from "../mascot/SpeechBubble";
import { OwlCharacter } from "../mascot/OwlCharacter";

export function IntroSequence() {
  const [act, setAct] = useState<1 | 2 | 3 | 4 | 5>(1);

  useEffect(() => {
    // Act 1 -> Act 2 after 2.5 seconds
    if (act === 1) {
      const timer = setTimeout(() => setAct(2), 2500);
      return () => clearTimeout(timer);
    }
    // Act 2 -> Act 3 after 1.5 seconds
    if (act === 2) {
      const timer = setTimeout(() => setAct(3), 1500);
      return () => clearTimeout(timer);
    }
    // Act 3 -> Act 4 after 4.0 seconds (gives time for typing and reading)
    if (act === 3) {
      const timer = setTimeout(() => setAct(4), 4000);
      return () => clearTimeout(timer);
    }
    // Act 4 -> Act 5 after 4.0 seconds
    if (act === 4) {
      const timer = setTimeout(() => setAct(5), 4000);
      return () => clearTimeout(timer);
    }
  }, [act]);

  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-brand-white border-b-[3px] border-brand-black">
      {/* Background Cityscape - Grayscale in Act 1, colored later */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-20"
        initial={{ filter: "grayscale(100%)" }}
        animate={{ filter: act >= 2 ? "grayscale(0%)" : "grayscale(100%)" }}
        transition={{ duration: 0.5 }}
      >
        <Image 
          src="/City_skyline_at_night_illustration_202606081921.jpeg"
          alt="City skyline"
          fill
          className="object-cover object-bottom"
          priority
        />
      </motion.div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 h-full flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          
          {/* Act 1: The Problem */}
          {act === 1 && (
            <motion.div 
              key="act1"
              className="flex flex-col items-center"
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            >
              <h1 className="font-display font-bold text-4xl md:text-6xl text-center mb-8 uppercase tracking-wider text-brand-black">
                Marketing got you <br className="md:hidden" /> losing sleep?
              </h1>
              <motion.div
                animate={{ x: [-2, 2, -2, 2, 0], y: [-1, 1, -1, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.3 }}
                className="relative w-[250px] h-[250px] md:w-[350px] md:h-[350px] rounded-full overflow-hidden border-[4px] border-brand-black shadow-[8px_8px_0px_0px_#0A0A0A] filter grayscale bg-brand-white"
              >
                <Image 
                  src="/Stressed_businessman_at_messy_desk_202606081919.jpeg"
                  alt="Stressed businessman"
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </motion.div>
          )}

          {/* Act 2 & 3: The Intervention & Diagnosis */}
          {(act === 2 || act === 3) && (
            <motion.div 
              key="act23"
              className="flex flex-col md:flex-row items-center justify-center gap-8 w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -50 }}
            >
              <motion.div
                initial={{ x: 500, y: -500, rotate: 45, scale: 0.5 }}
                animate={
                  act === 2 
                    ? { x: 0, y: 0, rotate: 0, scale: 1 } // Swooping in
                    : { x: 0, y: 0, rotate: 0, scale: 1 } // Landed
                }
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="relative"
              >
                {/* THWACK burst on entry */}
                {act === 2 && (
                  <motion.div 
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: [0, 1.2, 1], opacity: [1, 1, 0] }}
                    transition={{ duration: 1 }}
                    className="absolute -inset-10 bg-brand-yellow/80 rounded-full z-[-1] flex items-center justify-center pointer-events-none"
                  >
                     <span className="font-display font-bold text-6xl text-brand-red rotate-[-15deg] uppercase ml-10">Thwack!</span>
                  </motion.div>
                )}
                
                <OwlCharacter 
                  state={act === 2 ? "owl-flying" : "owl-neutral"} 
                  width={300} 
                  height={300} 
                  className="md:w-[400px] md:h-[400px]"
                />
              </motion.div>

              {act === 3 && (
                <div className="md:w-1/2 flex justify-center md:justify-start">
                   <SpeechBubble 
                     text="Your strategy lacks logic. And fun."
                     typewriter={true}
                     direction="left"
                     className="max-w-md w-full"
                   />
                </div>
              )}
            </motion.div>
          )}

          {/* Act 4: The MCP Panel */}
          {act === 4 && (
            <motion.div 
              key="act4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="w-full flex flex-col items-center"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
                <motion.div 
                  initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
                  className="bg-brand-white border-[3px] border-brand-black p-8 rounded-xl shadow-[6px_6px_0px_0px_#0A0A0A] flex flex-col items-center text-center relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-2 bg-brand-red" />
                  <h3 className="font-display font-bold text-3xl mb-4 text-brand-red uppercase">Agencies</h3>
                  <p className="font-comic text-xl text-brand-black/80">Overcharge and underdeliver.</p>
                </motion.div>
                
                <motion.div 
                  initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }}
                  className="bg-brand-white border-[3px] border-brand-black p-8 rounded-xl shadow-[6px_6px_0px_0px_#0A0A0A] flex flex-col items-center text-center relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-2 bg-brand-black" />
                  <h3 className="font-display font-bold text-3xl mb-4 text-brand-black uppercase">Freelancers</h3>
                  <p className="font-comic text-xl text-brand-black/80">Ghost you when it gets hard.</p>
                </motion.div>

                <motion.div 
                  initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.4 }}
                  className="bg-brand-yellow border-[3px] border-brand-black p-8 rounded-xl shadow-[6px_6px_0px_0px_#0A0A0A] flex flex-col items-center text-center relative overflow-hidden transform md:scale-105 z-10"
                >
                  <div className="absolute top-0 left-0 w-full h-2 bg-brand-red" />
                  <h3 className="font-display font-bold text-3xl mb-4 text-brand-black uppercase">You Need</h3>
                  <p className="font-comic text-2xl font-bold">A Creative Lab.</p>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Act 5: The Hook */}
          {act === 5 && (
            <motion.div 
              key="act5"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center text-center"
            >
              <h1 className="font-display font-extrabold text-5xl md:text-8xl text-brand-black uppercase tracking-tight leading-none mb-6">
                We See Things <br />
                <span className="text-brand-red block mt-2">You Miss.</span>
              </h1>
              <p className="font-body text-xl md:text-2xl max-w-2xl text-brand-black/80 mb-10">
                Marketing, branding, and growth strategies for businesses tired of boring ideas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" size="lg">Explore the Lab</Button>
                <Button variant="ghost" size="lg" onClick={() => setAct(1)}>Replay Sequence</Button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Manual progression controls for accessibility / testing */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-50">
        {[1, 2, 3, 4, 5].map((step) => (
          <button 
            key={step}
            onClick={() => setAct(step as 1 | 2 | 3 | 4 | 5)}
            suppressHydrationWarning
            className={`w-3 h-3 rounded-full border-[2px] border-brand-black transition-colors ${act === step ? 'bg-brand-red' : 'bg-brand-white'}`}
            aria-label={`Skip to Act ${step}`}
          />
        ))}
      </div>
    </section>
  );
}
