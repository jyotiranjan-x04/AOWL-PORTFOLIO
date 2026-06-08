"use client";

import React from "react";
import Link from "next/link";
import { ComicCard } from "../ui/ComicCard";
import { motion } from "framer-motion";

const services = [
  {
    title: "Branding",
    description: "Your brand should walk into a room and be remembered.",
    icon: "🎯",
    href: "/services/branding",
  },
  {
    title: "Creative Campaigns",
    description: "Campaigns that don't just run. They haunt.",
    icon: "🎬",
    href: "/services/creative-campaigns",
  },
  {
    title: "Social Media",
    description: "Not more posts. Better conversations.",
    icon: "📱",
    href: "/services/social-media",
  },
  {
    title: "Performance Marketing",
    description: "Every rupee should work. Here's how we make it.",
    icon: "📈",
    href: "/services/performance-marketing",
  },
  {
    title: "Content Creation",
    description: "Words and visuals that make people stop scrolling.",
    icon: "🖋️",
    href: "/services/content-creation",
  },
  {
    title: "Website Design",
    description: "Your website is your best salesperson. Is it doing its job?",
    icon: "⚡",
    href: "/services/website-design",
  },
  {
    title: "Startup Growth",
    description: "From zero to noticed. We map the whole journey.",
    icon: "🚀",
    href: "/services/startup-growth",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-brand-white border-b-[3px] border-brand-black relative z-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-display font-extrabold text-5xl md:text-6xl text-brand-black uppercase tracking-wider mb-4">
            What We <span className="text-brand-red">Do</span>
          </h2>
          <p className="font-body text-xl text-brand-black/70 max-w-2xl">
            Every service is a story with a beginning, a problem, and a resolution.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
            >
              <Link href={service.href} className="block h-full">
                <ComicCard
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  className="h-full"
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
