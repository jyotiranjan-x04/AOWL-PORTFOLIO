import React from "react";

import Link from "next/link";
import { OwlCharacter } from "@/components/mascot/OwlCharacter";
import { SpeechBubble } from "@/components/mascot/SpeechBubble";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-brand-white px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Owl illustration */}
        <div className="relative inline-block mb-8">
          <OwlCharacter state="owl-surprised" width={200} height={200} />
          <SpeechBubble
            text="Even I can't find this page."
            direction="bottom"
            className="absolute -top-16 left-1/2 -translate-x-1/2 whitespace-nowrap"
          />
        </div>

        {/* 404 text */}
        <h1 className="font-display font-extrabold text-8xl md:text-[10rem] uppercase text-brand-black leading-none mb-4">
          4<span className="text-brand-yellow">0</span>4
        </h1>

        <h2 className="font-display font-bold text-2xl md:text-3xl uppercase text-brand-black mb-6">
          Page Not Found
        </h2>

        <p className="font-body text-lg text-brand-gray-dark mb-10 max-w-md mx-auto">
          Looks like this page flew the coop. Let&apos;s get you back to
          somewhere useful.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" size="lg">
              Back to Home
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="secondary" size="lg">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
