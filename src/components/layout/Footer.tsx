"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/Button";

export function Footer() {
  return (
    <footer className="bg-brand-black text-brand-white border-t-[3px] border-brand-black mt-20 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Col */}
          <div className="space-y-6 lg:col-span-1">
            <Link href="/" className="inline-block relative w-32 h-12 bg-brand-white p-2 rounded-md border-2 border-brand-yellow">
              <Image 
                src="/aowl_logo.png" 
                alt="AOWL Logo" 
                fill 
                className="object-contain"
              />
            </Link>
            <p className="font-comic text-brand-white/80 text-lg">
              Ad Or What Labs. Solving creative problems with a comic-book twist.
            </p>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-brand-yellow uppercase tracking-wider">Explore</h4>
            <ul className="space-y-4">
              <li><Link href="/#services" className="font-body hover:text-brand-red transition-colors">Services</Link></li>
              <li><Link href="/work" className="font-body hover:text-brand-red transition-colors">Work</Link></li>
              <li><Link href="/about" className="font-body hover:text-brand-red transition-colors">About Us</Link></li>
              <li><Link href="/notebook" className="font-body hover:text-brand-red transition-colors">Owl&apos;s Notes</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-brand-yellow uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 font-body">
              <li>hello@adorwhat.com</li>
              <li>+91 98765 43210</li>
              <li className="pt-2">
                <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210"}?text=${encodeURIComponent("Hi AOWL! I found your website and I'd like to discuss my brand.")}`} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
                  <Button variant="secondary" className="bg-brand-white text-brand-black hover:bg-brand-yellow">Chat on WhatsApp</Button>
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div className="lg:col-span-1">
            <h4 className="font-display font-bold text-xl mb-6 text-brand-yellow uppercase tracking-wider">The Owl&apos;s Dispatch</h4>
            <p className="font-body text-sm mb-4 text-brand-white/80">Get the latest creative insights dropped in your inbox.</p>
            <form className="flex flex-col gap-3" action="/api/contact" method="POST" onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing to The Owl's Dispatch!"); }}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                required
                suppressHydrationWarning
                className="px-4 py-3 bg-brand-white border-[3px] border-brand-black font-body text-brand-black focus:outline-none focus:border-brand-red rounded-none"
              />
              <Button variant="primary" type="submit" className="w-full justify-center">Subscribe</Button>
            </form>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t-2 border-brand-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-brand-white/60">
            © {new Date().getFullYear()} Ad Or What Labs. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-brand-white/60 hover:text-brand-yellow transition-colors font-display uppercase text-sm">Instagram</Link>
            <Link href="#" className="text-brand-white/60 hover:text-brand-yellow transition-colors font-display uppercase text-sm">LinkedIn</Link>
            <Link href="#" className="text-brand-white/60 hover:text-brand-yellow transition-colors font-display uppercase text-sm">Twitter</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
