"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/Button";

const navLinks = [
  { name: "Services", href: "/#services" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Owl's Notes", href: "/notebook" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-brand-white border-b-[3px] border-brand-black shadow-[0px_4px_0px_0px_#0A0A0A]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 relative w-32 h-12">
            <Image 
              src="/aowl_logo.png" 
              alt="AOWL Logo" 
              fill 
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="font-display font-bold text-lg text-brand-black hover:text-brand-red transition-colors uppercase tracking-wider relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-1 bg-brand-yellow transition-all group-hover:w-full border border-brand-black opacity-0 group-hover:opacity-100" />
              </Link>
            ))}
            <Link href="/contact" tabIndex={-1}>
              <Button variant="primary">Get in touch</Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 border-[3px] border-brand-black bg-brand-yellow shadow-[2px_2px_0px_0px_#0A0A0A] active:shadow-none active:translate-y-[2px] active:translate-x-[2px] transition-all"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-0.5 bg-brand-black mb-1.5" />
              <div className="w-6 h-0.5 bg-brand-black mb-1.5" />
              <div className="w-6 h-0.5 bg-brand-black" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Mega-Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-b-[3px] border-brand-black bg-brand-white overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block font-display font-bold text-xl text-brand-black py-2 border-b-2 border-brand-black/10 uppercase"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link href="/contact" tabIndex={-1}>
                  <Button variant="primary" className="w-full justify-center">Get in touch</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
