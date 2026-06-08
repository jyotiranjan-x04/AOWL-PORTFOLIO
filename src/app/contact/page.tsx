import React from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { OwlCharacter } from "@/components/mascot/OwlCharacter";
import { SpeechBubble } from "@/components/mascot/SpeechBubble";

export const metadata = {
  title: "Contact AOWL | Let's Build Something Worth Noticing",
  description: "Get in touch with AOWL — send us a message or reach out on WhatsApp.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-brand-gray-light">
      <section className="py-20 bg-brand-black text-brand-white">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <p className="font-body text-sm uppercase tracking-[0.3em] text-brand-yellow mb-4 font-semibold">Contact</p>
            <h1 className="font-display font-extrabold text-5xl md:text-7xl uppercase leading-[0.95] mb-6">
              Let&apos;s Build Something <span className="text-brand-yellow">Worth Noticing.</span>
            </h1>
            <p className="font-body text-xl text-brand-white/70 max-w-lg">
              Whether you have a full brief or just a hunch — we&apos;re ready to listen.
            </p>
          </div>
          <div className="flex-1 flex justify-center items-center relative">
            <OwlCharacter state="owl-pointing" width={240} height={240} />
            <SpeechBubble text="I've been expecting you." direction="left" className="absolute -left-4 top-2 max-w-[200px]" />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2"><ContactForm /></div>
            <div className="space-y-8">
              <SidebarCard icon="💬" title="WhatsApp" desc="Quick question? Chat with us directly." linkText="Open WhatsApp →" href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi AOWL! I found your website and I'd like to discuss my brand.")}`} />

              <SidebarCard icon="📧" title="Email Us" desc="Old school? We respect that." linkText="hello@aowl.in →" href="mailto:hello@aowl.in" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SidebarCard({ icon, title, desc, linkText, href }: { icon: string; title: string; desc: string; linkText: string; href: string }) {
  return (
    <div className="bg-brand-white border-[3px] border-brand-black p-8 shadow-[6px_6px_0px_0px_#0A0A0A]">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-display font-bold text-xl uppercase mb-2">{title}</h3>
      <p className="font-body text-brand-gray-dark mb-4">{desc}</p>
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block font-display font-bold uppercase text-sm text-brand-red hover:text-brand-black transition-colors">{linkText}</a>
    </div>
  );
}
